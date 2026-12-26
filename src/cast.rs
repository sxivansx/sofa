//! The Cast button inside other phone apps.
//!
//! YouTube finds TVs with DIAL and then talks to its own TV page, so Sofa only has
//! to be found and open that page. Gallery and video apps on many Android phones use
//! DLNA, where the phone hands over an address and Sofa plays it. Both announce
//! themselves with SSDP. Like on any smart TV, everyone on the Wi-Fi can use them.
use crate::config::{self, App, Nav};
use crate::hub::Hub;
use axum::body::Body;
use axum::extract::{ConnectInfo, Path, State};
use axum::http::{HeaderMap, HeaderValue, Method, StatusCode, header};
use axum::response::{IntoResponse, Response};
use axum::{Router, routing::any};
use std::net::{IpAddr, Ipv4Addr, SocketAddr, SocketAddrV4, UdpSocket};
use std::sync::Arc;
use std::sync::atomic::{AtomicUsize, Ordering};
use std::time::Duration;
use tokio::io::{AsyncReadExt, AsyncWriteExt};

const GROUP: Ipv4Addr = Ipv4Addr::new(239, 255, 255, 250);
const DIAL: &str = "urn:dial-multiscreen-org:service:dial:1";
const RENDERER: &str = "urn:schemas-upnp-org:device:MediaRenderer:1";
const SERVER: &str = "Sofa/0.1 UPnP/1.0";
const PLAYS: &[&str] = &[
    "video/mp4",
    "video/webm",
    "video/x-matroska",
    "video/quicktime",
    "audio/mpeg",
    "audio/mp4",
    "audio/aac",
    "audio/flac",
    "audio/ogg",
    "audio/wav",
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
];

pub fn routes() -> Router<Arc<Hub>> {
    Router::new()
        .route("/apps/{app}", any(dial))
        .route("/apps/{app}/run", any(dial))
        .route("/upnp/{file}", any(describe))
        .route("/upnp/control/{service}", any(control))
        .route("/upnp/event/{service}", any(event))
}

/// A web page must not be able to start things on the TV. Apps send no origin, or
/// one that isn't a website.
fn from_website(h: &HeaderMap) -> bool {
    h.get(header::ORIGIN).is_some_and(|o| {
        let o = o.to_str().unwrap_or("http");
        (o.starts_with("http") || o == "null") && o != "https://www.youtube.com"
    })
}

fn xml(body: String) -> Response {
    ([(header::CONTENT_TYPE, "text/xml; charset=\"utf-8\"")], body).into_response()
}

fn escape(s: &str) -> String {
    s.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;").replace('"', "&quot;")
}

fn unescape(s: &str) -> String {
    let s = s.replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", "\"").replace("&apos;", "'");
    s.replace("&#39;", "'").replace("&amp;", "&")
}

/// The text inside the first `<name>`, whatever its prefix and attributes. The
/// messages are small and flat, so this needs no XML library.
fn tag<'a>(s: &'a str, name: &str) -> Option<&'a str> {
    let mut rest = s;
    loop {
        let open = rest.find('<')?;
        rest = &rest[open + 1..];
        let end = rest.find('>')?;
        let head = &rest[..end];
        let full = head.split([' ', '\t', '\r', '\n', '/']).next()?;
        if !head.starts_with('/') && full.rsplit(':').next() == Some(name) {
            if head.ends_with('/') {
                return Some("");
            }
            let body = &rest[end + 1..];
            return body.find(&format!("</{full}")).map(|i| body[..i].trim());
        }
        rest = &rest[end + 1..];
    }
}

// ---------- YouTube ----------

/// What the YouTube app sends becomes the TV page's query, so allow only that.
fn youtube_url(body: &str) -> Option<String> {
    let ok = |b: u8| b.is_ascii_alphanumeric() || b"=&%._~+-:,!*".contains(&b);
    (body.len() <= 2048 && body.bytes().all(ok)).then(|| match body {
        "" => "https://www.youtube.com/tv".into(),
        q => format!("https://www.youtube.com/tv?{q}"),
    })
}

async fn dial(
    State(hub): State<Arc<Hub>>,
    method: Method,
    Path(app): Path<String>,
    headers: HeaderMap,
    body: String,
) -> Response {
    if !hub.config().cast || app != "YouTube" {
        return StatusCode::NOT_FOUND.into_response();
    }
    if from_website(&headers) {
        return StatusCode::FORBIDDEN.into_response();
    }
    let running = hub.on_youtube();
    match method {
        Method::GET => {
            let (state, link) = if running { ("running", "<link rel=\"run\" href=\"run\"/>") } else { ("stopped", "") };
            xml(format!(
                "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\r\n<service xmlns=\"urn:dial-multiscreen-org:schemas:dial\" dialVer=\"1.7\">\
                 <name>YouTube</name><options allowStop=\"true\"/><state>{state}</state>{link}</service>"
            ))
        }
        Method::POST => {
            let Some(url) = youtube_url(body.trim()) else { return StatusCode::BAD_REQUEST.into_response() };
            hub.open(App {
                id: "youtube".into(),
                name: "YouTube".into(),
                url,
                color: String::new(),
                nav: Nav::Keys,
                tv: true,
            })
            .await;
            let host = headers.get(header::HOST).and_then(|h| h.to_str().ok()).unwrap_or_default();
            let status = if running { StatusCode::OK } else { StatusCode::CREATED };
            (status, [(header::LOCATION, format!("http://{host}/apps/YouTube/run"))]).into_response()
        }
        Method::DELETE => {
            if running {
                hub.go_home().await;
            }
            StatusCode::OK.into_response()
        }
        _ => StatusCode::METHOD_NOT_ALLOWED.into_response(),
    }
}

// ---------- DLNA ----------

struct Service {
    path: &'static str,
    name: &'static str,
    /// Name, what goes in, what comes out.
    actions: &'static [(&'static str, &'static [&'static str], &'static [&'static str])],
}

const ID: &str = "InstanceID";
const SERVICES: &[Service] = &[
    Service {
        path: "avt",
        name: "AVTransport",
        actions: &[
            ("SetAVTransportURI", &[ID, "CurrentURI", "CurrentURIMetaData"], &[]),
            ("Play", &[ID, "Speed"], &[]),
            ("Pause", &[ID], &[]),
            ("Stop", &[ID], &[]),
            ("Seek", &[ID, "Unit", "Target"], &[]),
            ("Next", &[ID], &[]),
            ("Previous", &[ID], &[]),
            ("GetTransportInfo", &[ID], &["CurrentTransportState", "CurrentTransportStatus", "CurrentSpeed"]),
            (
                "GetPositionInfo",
                &[ID],
                &["Track", "TrackDuration", "TrackMetaData", "TrackURI", "RelTime", "AbsTime", "RelCount", "AbsCount"],
            ),
            (
                "GetMediaInfo",
                &[ID],
                &[
                    "NrTracks",
                    "MediaDuration",
                    "CurrentURI",
                    "CurrentURIMetaData",
                    "NextURI",
                    "NextURIMetaData",
                    "PlayMedium",
                    "RecordMedium",
                    "WriteStatus",
                ],
            ),
            ("GetTransportSettings", &[ID], &["PlayMode", "RecQualityMode"]),
            ("GetDeviceCapabilities", &[ID], &["PlayMedia", "RecMedia", "RecQualityModes"]),
            ("GetCurrentTransportActions", &[ID], &["Actions"]),
        ],
    },
    Service {
        path: "rc",
        name: "RenderingControl",
        actions: &[
            ("ListPresets", &[ID], &["CurrentPresetNameList"]),
            ("SelectPreset", &[ID, "PresetName"], &[]),
            ("GetVolume", &[ID, "Channel"], &["CurrentVolume"]),
            ("SetVolume", &[ID, "Channel", "DesiredVolume"], &[]),
            ("GetMute", &[ID, "Channel"], &["CurrentMute"]),
            ("SetMute", &[ID, "Channel", "DesiredMute"], &[]),
        ],
    },
    Service {
        path: "cm",
        name: "ConnectionManager",
        actions: &[
            ("GetProtocolInfo", &[], &["Source", "Sink"]),
            ("GetCurrentConnectionIDs", &[], &["ConnectionIDs"]),
            (
                "GetCurrentConnectionInfo",
                &["ConnectionID"],
                &[
                    "RcsID",
                    "AVTransportID",
                    "ProtocolInfo",
                    "PeerConnectionManager",
                    "PeerConnectionID",
                    "Direction",
                    "Status",
                ],
            ),
        ],
    },
];

/// Phones check these names, so an argument has to point at the usual variable.
fn variable(arg: &str) -> String {
    match arg {
        "CurrentTransportState" => "TransportState".into(),
        "CurrentTransportStatus" => "TransportStatus".into(),
        "CurrentURI" => "AVTransportURI".into(),
        "CurrentURIMetaData" => "AVTransportURIMetaData".into(),
        "CurrentVolume" | "DesiredVolume" => "Volume".into(),
        "CurrentMute" | "DesiredMute" => "Mute".into(),
        "Source" => "SourceProtocolInfo".into(),
        "Sink" => "SinkProtocolInfo".into(),
        "ConnectionIDs" => "CurrentConnectionIDs".into(),
        other => format!("A_ARG_TYPE_{other}"),
    }
}

fn scpd(s: &Service) -> String {
    let mut vars = std::collections::BTreeSet::new();
    let mut actions = String::new();
    for (name, takes, gives) in s.actions {
        actions += &format!("<action><name>{name}</name><argumentList>");
        for (args, dir) in [(takes, "in"), (gives, "out")] {
            for a in *args {
                let v = variable(a);
                actions += &format!(
                    "<argument><name>{a}</name><direction>{dir}</direction><relatedStateVariable>{v}</relatedStateVariable></argument>"
                );
                vars.insert(v);
            }
        }
        actions += "</argumentList></action>";
    }
    let mut table = String::new();
    if s.path != "cm" {
        table += "<stateVariable sendEvents=\"yes\"><name>LastChange</name><dataType>string</dataType></stateVariable>";
    }
    for v in vars {
        let events = if s.path == "cm" && !v.starts_with("A_ARG") { "yes" } else { "no" };
        let kind = match v.as_str() {
            "Volume" => {
                "<dataType>ui2</dataType><allowedValueRange><minimum>0</minimum><maximum>100</maximum><step>1</step></allowedValueRange>"
            }
            "Mute" => "<dataType>boolean</dataType>",
            "A_ARG_TYPE_InstanceID" => "<dataType>ui4</dataType>",
            _ => "<dataType>string</dataType>",
        };
        table += &format!("<stateVariable sendEvents=\"{events}\"><name>{v}</name>{kind}</stateVariable>");
    }
    format!(
        "<?xml version=\"1.0\"?><scpd xmlns=\"urn:schemas-upnp-org:service-1-0\"><specVersion><major>1</major><minor>0</minor></specVersion>\
         <actionList>{actions}</actionList><serviceStateTable>{table}</serviceStateTable></scpd>"
    )
}

/// Two devices, because the YouTube app and DLNA apps look for different things.
fn uuids(hub: &Hub) -> (String, String) {
    let t = hub.config().device_id;
    let part = |a, b| t.get(a..b).unwrap_or("0000").to_string();
    let rest = format!("{}-4{}-8{}-{}", part(8, 12), part(13, 16), part(17, 20), part(20, 32));
    (format!("1{}-{rest}", part(1, 8)), format!("2{}-{rest}", part(1, 8)))
}

async fn describe(State(hub): State<Arc<Hub>>, Path(file): Path<String>, headers: HeaderMap) -> Response {
    if !hub.config().cast {
        return StatusCode::NOT_FOUND.into_response();
    }
    let (dial_id, dlna_id) = uuids(&hub);
    let device = |kind: &str, id: &str, services: &str| {
        format!(
            "<?xml version=\"1.0\"?><root xmlns=\"urn:schemas-upnp-org:device-1-0\"><specVersion><major>1</major><minor>0</minor></specVersion>\
             <device><deviceType>{kind}</deviceType><friendlyName>Sofa</friendlyName><manufacturer>Sofa</manufacturer>\
             <modelName>Sofa</modelName><UDN>uuid:{id}</UDN><serviceList>{services}</serviceList></device></root>"
        )
    };
    match file.as_str() {
        "dial.xml" => {
            let host = headers.get(header::HOST).and_then(|h| h.to_str().ok()).unwrap_or_default();
            let service = format!(
                "<service><serviceType>{DIAL}</serviceType><serviceId>urn:dial-multiscreen-org:serviceId:dial</serviceId>\
                 <SCPDURL>/upnp/cm.xml</SCPDURL><controlURL>/upnp/none</controlURL><eventSubURL>/upnp/none</eventSubURL></service>"
            );
            let mut r = xml(device("urn:dial-multiscreen-org:device:dial:1", &dial_id, &service));
            if let Ok(v) = HeaderValue::from_str(&format!("http://{host}/apps")) {
                r.headers_mut().insert("application-url", v);
            }
            r
        }
        "renderer.xml" => {
            let services: String = SERVICES
                .iter()
                .map(|Service { path, name, .. }| {
                    format!(
                        "<service><serviceType>urn:schemas-upnp-org:service:{name}:1</serviceType><serviceId>urn:upnp-org:serviceId:{name}</serviceId>\
                         <SCPDURL>/upnp/{path}.xml</SCPDURL><controlURL>/upnp/control/{path}</controlURL><eventSubURL>/upnp/event/{path}</eventSubURL></service>"
                    )
                })
                .collect();
            xml(device(RENDERER, &dlna_id, &services))
        }
        f => match SERVICES.iter().find(|s| f.strip_suffix(".xml") == Some(s.path)) {
            Some(s) => xml(scpd(s)),
            None => StatusCode::NOT_FOUND.into_response(),
        },
    }
}

fn time(s: f64) -> String {
    let s = s.max(0.0) as u64;
    format!("{}:{:02}:{:02}", s / 3600, s / 60 % 60, s % 60)
}

fn parse_time(s: &str) -> Option<f64> {
    let mut total = 0.0;
    for part in s.trim().split(':') {
        total = total * 60.0 + part.parse::<f64>().ok().filter(|n| n.is_finite() && *n >= 0.0)?;
    }
    Some(total)
}

/// Photo, video or music, from what the app said and failing that the address.
fn kind(meta: &str, url: &str) -> &'static str {
    let path = url.split(['?', '#']).next().unwrap_or_default().to_lowercase();
    let ends = |x: &[&str]| x.iter().any(|e| path.ends_with(e));
    if meta.contains("object.item.imageItem")
        || meta.contains(":image/")
        || ends(&[".jpg", ".jpeg", ".png", ".webp", ".gif"])
    {
        "photo"
    } else if meta.contains("object.item.audioItem")
        || meta.contains(":audio/")
        || ends(&[".mp3", ".m4a", ".flac", ".ogg", ".wav"])
    {
        "audio"
    } else {
        "video"
    }
}

async fn control(State(hub): State<Arc<Hub>>, Path(path): Path<String>, headers: HeaderMap, body: String) -> Response {
    let service = SERVICES.iter().find(|s| s.path == path);
    let (Some(service), true) = (service, hub.config().cast) else { return StatusCode::NOT_FOUND.into_response() };
    // Browsers can't add this header to another site without asking first.
    let action = headers.get("soapaction").and_then(|h| h.to_str().ok()).unwrap_or_default().trim_matches('"');
    let action = action.rsplit('#').next().unwrap_or_default();
    if from_website(&headers) {
        return StatusCode::FORBIDDEN.into_response();
    }
    let fault = |code: u32, text: &str| {
        let body = format!(
            "<?xml version=\"1.0\"?><s:Envelope xmlns:s=\"http://schemas.xmlsoap.org/soap/envelope/\" s:encodingStyle=\"http://schemas.xmlsoap.org/soap/encoding/\">\
             <s:Body><s:Fault><faultcode>s:Client</faultcode><faultstring>UPnPError</faultstring><detail>\
             <UPnPError xmlns=\"urn:schemas-upnp-org:control-1-0\"><errorCode>{code}</errorCode><errorDescription>{text}</errorDescription></UPnPError>\
             </detail></s:Fault></s:Body></s:Envelope>"
        );
        let mut r = xml(body);
        *r.status_mut() = StatusCode::INTERNAL_SERVER_ERROR;
        r
    };
    let Some((name, _, gives)) = service.actions.iter().find(|a| a.0 == action) else {
        return fault(401, "Invalid Action");
    };
    let arg = |n: &str| unescape(tag(&body, n).unwrap_or_default());
    let (state, cast, (at, length)) = hub.cast_status();
    let mut out: Vec<String> = vec![];
    match *name {
        "SetAVTransportURI" => {
            let url = arg("CurrentURI");
            // Apps send this empty to let go of the TV.
            if url.is_empty() {
                hub.cast_stop().await;
            } else {
                let Some(url) = config::web_url(&url) else { return fault(716, "Resource not found") };
                let meta = arg("CurrentURIMetaData");
                let title = unescape(tag(&meta, "title").unwrap_or_default());
                hub.cast_set(url.clone(), &title, kind(&meta, &url)).await;
            }
        }
        "Play" => {
            if !hub.cast_play().await {
                return fault(701, "Transition not available");
            }
        }
        "Pause" => hub.player("pause", 0.0),
        "Stop" => hub.cast_stop().await,
        "Seek" => match (arg("Unit").as_str(), parse_time(&arg("Target"))) {
            ("REL_TIME" | "ABS_TIME", Some(t)) => hub.player("seek", t),
            ("TRACK_NR", _) => {}
            _ => return fault(710, "Seek mode not supported"),
        },
        "Next" | "Previous" => return fault(701, "Transition not available"),
        "GetTransportInfo" => out = vec![state.into(), "OK".into(), "1".into()],
        "GetPositionInfo" => {
            let n = "2147483647".to_string();
            let track = if cast.is_some() { "1" } else { "0" };
            let url = cast.map(|c| c.url).unwrap_or_default();
            out = vec![track.into(), time(length), String::new(), url, time(at), time(at), n.clone(), n];
        }
        "GetMediaInfo" => {
            let tracks = if cast.is_some() { "1" } else { "0" };
            let url = cast.map(|c| c.url).unwrap_or_default();
            let none = "NOT_IMPLEMENTED".to_string();
            out = vec![
                tracks.into(),
                time(length),
                url,
                String::new(),
                String::new(),
                String::new(),
                "NETWORK".into(),
                none.clone(),
                none,
            ];
        }
        "GetTransportSettings" => out = vec!["NORMAL".into(), "NOT_IMPLEMENTED".into()],
        "GetDeviceCapabilities" => out = vec!["NETWORK".into(), "NOT_IMPLEMENTED".into(), "NOT_IMPLEMENTED".into()],
        "GetCurrentTransportActions" => {
            out = vec![if cast.is_some() { "Play,Pause,Stop,Seek" } else { "" }.into()];
        }
        "ListPresets" => out = vec!["FactoryDefaults".into()],
        "GetVolume" => out = vec![hub.cast_volume().0.to_string()],
        "GetMute" => out = vec![u8::from(hub.cast_volume().1).to_string()],
        "SetVolume" => match arg("DesiredVolume").parse::<u8>() {
            Ok(v) if v <= 100 => hub.set_cast_volume(Some(v), None),
            _ => return fault(601, "Argument Value Out of Range"),
        },
        "SetMute" => hub.set_cast_volume(None, Some(matches!(arg("DesiredMute").as_str(), "1" | "true" | "yes"))),
        "GetProtocolInfo" => out = vec![String::new(), sink()],
        "GetCurrentConnectionIDs" => out = vec!["0".into()],
        "GetCurrentConnectionInfo" => {
            out = ["0", "0", "", "", "-1", "Input", "OK"].map(String::from).to_vec();
        }
        _ => {}
    }
    let fields: String = gives.iter().zip(&out).map(|(k, v)| format!("<{k}>{}</{k}>", escape(v))).collect();
    xml(format!(
        "<?xml version=\"1.0\" encoding=\"utf-8\"?><s:Envelope xmlns:s=\"http://schemas.xmlsoap.org/soap/envelope/\" s:encodingStyle=\"http://schemas.xmlsoap.org/soap/encoding/\">\
         <s:Body><u:{name}Response xmlns:u=\"urn:schemas-upnp-org:service:{}:1\">{fields}</u:{name}Response></s:Body></s:Envelope>",
        service.name
    ))
}

fn sink() -> String {
    PLAYS.iter().map(|m| format!("http-get:*:{m}:*")).collect::<Vec<_>>().join(",")
}

/// What a subscribed app is told: state for the transport, volume for the rest.
fn properties(hub: &Hub, path: &str) -> String {
    let last = |ns: &str, inner: String| {
        let e = format!(
            "<Event xmlns=\"urn:schemas-upnp-org:metadata-1-0/{ns}/\"><InstanceID val=\"0\">{inner}</InstanceID></Event>"
        );
        format!("<e:property><LastChange>{}</LastChange></e:property>", escape(&e))
    };
    let inner = match path {
        "avt" => {
            let (state, cast, (_, length)) = hub.cast_status();
            let url = escape(&cast.map(|c| c.url).unwrap_or_default());
            last(
                "AVT",
                format!(
                    "<TransportState val=\"{state}\"/><TransportStatus val=\"OK\"/><AVTransportURI val=\"{url}\"/>\
                     <CurrentTrackDuration val=\"{}\"/>",
                    time(length)
                ),
            )
        }
        "rc" => {
            let (v, mute) = hub.cast_volume();
            last(
                "RCS",
                format!(
                    "<Volume channel=\"Master\" val=\"{v}\"/><Mute channel=\"Master\" val=\"{}\"/>",
                    u8::from(mute)
                ),
            )
        }
        _ => format!(
            "<e:property><SourceProtocolInfo></SourceProtocolInfo></e:property><e:property><SinkProtocolInfo>{}</SinkProtocolInfo></e:property>\
             <e:property><CurrentConnectionIDs>0</CurrentConnectionIDs></e:property>",
            sink()
        ),
    };
    format!("<?xml version=\"1.0\"?><e:propertyset xmlns:e=\"urn:schemas-upnp-org:event-1-0\">{inner}</e:propertyset>")
}

/// Host, port and path of a callback, only if it is the phone that is asking.
fn callback(h: &str, from: IpAddr) -> Option<(SocketAddr, String)> {
    let url = h.trim().strip_prefix('<')?.split('>').next()?.strip_prefix("http://")?;
    let (host, path) = url.split_once('/').unwrap_or((url, ""));
    let addr: SocketAddr = host.parse().or_else(|_| format!("{host}:80").parse()).ok()?;
    let clean = path.bytes().all(|b| b.is_ascii_graphic());
    (addr.ip() == from && clean).then(|| (addr, format!("/{path}")))
}

static LISTENERS: AtomicUsize = AtomicUsize::new(0);

async fn event(
    State(hub): State<Arc<Hub>>,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    method: Method,
    Path(path): Path<String>,
    headers: HeaderMap,
) -> Response {
    if !hub.config().cast || !SERVICES.iter().any(|s| s.path == path) {
        return StatusCode::NOT_FOUND.into_response();
    }
    let get = |n: &str| headers.get(n).and_then(|h| h.to_str().ok()).map(str::to_string);
    let accept = |sid: String| {
        let mut r = Response::new(Body::empty());
        for (k, v) in [("sid", sid.as_str()), ("timeout", "Second-1800"), ("server", SERVER)] {
            if let Ok(v) = HeaderValue::from_str(v) {
                r.headers_mut().insert(k, v);
            }
        }
        r
    };
    match method.as_str() {
        // Each listener stops by itself when the app stops answering, so there is
        // nothing to keep track of here.
        "UNSUBSCRIBE" => StatusCode::OK.into_response(),
        "SUBSCRIBE" => {
            if let Some(sid) = get("sid") {
                return accept(sid);
            }
            let Some((to, at)) = get("callback").and_then(|c| callback(&c, from.ip())) else {
                return StatusCode::PRECONDITION_FAILED.into_response();
            };
            if LISTENERS.fetch_add(1, Ordering::Relaxed) >= 32 {
                LISTENERS.fetch_sub(1, Ordering::Relaxed);
                return StatusCode::SERVICE_UNAVAILABLE.into_response();
            }
            let (id, _) = uuids(&hub);
            let sid = format!("uuid:{}{}", &id[..24], &config::token()[..12]);
            tokio::spawn({
                let sid = sid.clone();
                async move {
                    tell(hub, to, at, sid, path).await;
                    LISTENERS.fetch_sub(1, Ordering::Relaxed);
                }
            });
            accept(sid)
        }
        _ => StatusCode::METHOD_NOT_ALLOWED.into_response(),
    }
}

async fn tell(hub: Arc<Hub>, to: SocketAddr, at: String, sid: String, path: String) {
    use tokio::sync::broadcast::error::RecvError;
    let mut events = hub.events.subscribe();
    let (mut seq, mut said) = (0u32, String::new());
    loop {
        let now = properties(&hub, &path);
        if now != said {
            let msg = format!(
                "NOTIFY {at} HTTP/1.1\r\nHOST: {to}\r\nCONTENT-TYPE: text/xml; charset=\"utf-8\"\r\nNT: upnp:event\r\nNTS: upnp:propchange\r\n\
                 SID: {sid}\r\nSEQ: {seq}\r\nCONTENT-LENGTH: {}\r\nCONNECTION: close\r\n\r\n{now}",
                now.len()
            );
            let sent = tokio::time::timeout(Duration::from_secs(5), async {
                let mut s = tokio::net::TcpStream::connect(to).await?;
                s.write_all(msg.as_bytes()).await?;
                let mut reply = [0; 64];
                let n = s.read(&mut reply).await?;
                Ok::<_, std::io::Error>(String::from_utf8_lossy(&reply[..n]).contains(" 200"))
            });
            // Gone, or no longer interested.
            if !matches!(sent.await, Ok(Ok(true))) {
                return;
            }
            said = now;
            seq += 1;
            tokio::time::sleep(Duration::from_millis(200)).await;
        }
        if matches!(events.recv().await, Err(RecvError::Closed)) {
            return;
        }
    }
}

// ---------- being found ----------

/// Everything Sofa answers to: what was asked for, whose it is, and where to read more.
fn offers(hub: &Hub) -> Vec<(String, String, &'static str)> {
    let (dial, dlna) = uuids(hub);
    let mut v = vec![];
    for (id, file, kinds) in [
        (dial, "dial.xml", vec!["upnp:rootdevice", "urn:dial-multiscreen-org:device:dial:1", DIAL]),
        (
            dlna,
            "renderer.xml",
            vec![
                "upnp:rootdevice",
                RENDERER,
                "urn:schemas-upnp-org:service:AVTransport:1",
                "urn:schemas-upnp-org:service:RenderingControl:1",
                "urn:schemas-upnp-org:service:ConnectionManager:1",
            ],
        ),
    ] {
        v.push((format!("uuid:{id}"), format!("uuid:{id}"), file));
        v.extend(kinds.into_iter().map(|k| (k.to_string(), format!("uuid:{id}::{k}"), file)));
    }
    v
}

/// The replies to one search. Anything that isn't a search gets none.
fn answers(packet: &str, offers: &[(String, String, &'static str)], base: &str) -> Vec<String> {
    let mut lines = packet.lines();
    if !lines.next().is_some_and(|l| l.starts_with("M-SEARCH * ")) || !packet.contains("ssdp:discover") {
        return vec![];
    }
    let st = lines.filter_map(|l| l.split_once(':')).find(|(k, _)| k.trim().eq_ignore_ascii_case("st"));
    let Some(st) = st.map(|(_, v)| v.trim()) else { return vec![] };
    offers
        .iter()
        .filter(|o| st == "ssdp:all" || st == o.0)
        .map(|(kind, usn, file)| {
            format!(
                "HTTP/1.1 200 OK\r\nCACHE-CONTROL: max-age=1800\r\nEXT:\r\nLOCATION: {base}/upnp/{file}\r\nSERVER: {SERVER}\r\n\
                 ST: {kind}\r\nUSN: {usn}\r\nBOOTID.UPNP.ORG: 1\r\nCONFIGID.UPNP.ORG: 1\r\n\r\n"
            )
        })
        .collect()
}

/// This computer's address as `to` sees it, which matters with Wi-Fi and cable at once.
fn address_for(to: SocketAddr) -> Option<IpAddr> {
    let s = UdpSocket::bind("0.0.0.0:0").ok()?;
    s.connect(to).ok()?;
    s.local_addr().ok().map(|a| a.ip())
}

fn listen() -> std::io::Result<tokio::net::UdpSocket> {
    use socket2::{Domain, Protocol, Socket, Type};
    let s = Socket::new(Domain::IPV4, Type::DGRAM, Some(Protocol::UDP))?;
    // Other programs on the computer listen here too.
    s.set_reuse_address(true)?;
    #[cfg(unix)]
    s.set_reuse_port(true)?;
    s.set_nonblocking(true)?;
    s.bind(&SocketAddrV4::new(Ipv4Addr::UNSPECIFIED, 1900).into())?;
    let s: UdpSocket = s.into();
    s.join_multicast_v4(&GROUP, &Ipv4Addr::UNSPECIFIED)?;
    s.set_multicast_ttl_v4(2)?;
    tokio::net::UdpSocket::from_std(s)
}

pub async fn announce(hub: Arc<Hub>) {
    let port = hub.config().port;
    loop {
        // The network may not be up yet when the computer has just started.
        match listen() {
            Ok(s) => {
                if let Err(e) = answer(&hub, s, port).await {
                    eprintln!("casting: {e}");
                }
            }
            Err(e) => eprintln!("casting: can't listen for phones: {e}"),
        }
        tokio::time::sleep(Duration::from_secs(15)).await;
    }
}

async fn answer(hub: &Hub, s: tokio::net::UdpSocket, port: u16) -> std::io::Result<()> {
    let offers = offers(hub);
    let group = SocketAddr::from((GROUP, 1900));
    let mut hello = tokio::time::interval(Duration::from_secs(300));
    let mut buf = [0; 2048];
    loop {
        tokio::select! {
            _ = hello.tick() => {
                let Some(ip) = address_for(group) else { continue };
                for (kind, usn, file) in &offers {
                    let m = format!(
                        "NOTIFY * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nCACHE-CONTROL: max-age=1800\r\nLOCATION: http://{ip}:{port}/upnp/{file}\r\n\
                         SERVER: {SERVER}\r\nNT: {kind}\r\nNTS: ssdp:alive\r\nUSN: {usn}\r\n\r\n"
                    );
                    s.send_to(m.as_bytes(), group).await?;
                }
            }
            r = s.recv_from(&mut buf) => {
                // Windows reports an earlier reply that nobody took as an error here.
                let Ok((n, from)) = r else { continue };
                let Ok(text) = std::str::from_utf8(&buf[..n]) else { continue };
                let Some(ip) = address_for(from) else { continue };
                for a in answers(text, &offers, &format!("http://{ip}:{port}")) {
                    let _ = s.send_to(a.as_bytes(), from).await;
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn answers_only_what_it_is() {
        let offers = vec![
            (DIAL.to_string(), format!("uuid:a::{DIAL}"), "dial.xml"),
            (RENDERER.to_string(), format!("uuid:b::{RENDERER}"), "renderer.xml"),
        ];
        let ask = |st: &str| {
            format!(
                "M-SEARCH * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nMAN: \"ssdp:discover\"\r\nMX: 1\r\nst: {st}\r\n\r\n"
            )
        };
        let a = answers(&ask(DIAL), &offers, "http://10.0.0.2:4040");
        assert_eq!(a.len(), 1);
        assert!(a[0].contains("LOCATION: http://10.0.0.2:4040/upnp/dial.xml\r\n") && a[0].ends_with("\r\n\r\n"));
        assert_eq!(answers(&ask("ssdp:all"), &offers, "").len(), 2);
        assert!(answers(&ask("urn:something:else"), &offers, "").is_empty());
        assert!(answers("NOTIFY * HTTP/1.1\r\nst: ssdp:all\r\n", &offers, "").is_empty());
        assert!(answers("", &offers, "").is_empty());
    }

    #[test]
    fn reads_soap() {
        let s = "<?xml version=\"1.0\"?><s:Envelope><s:Body><u:Set xmlns:u=\"x\"><InstanceID>0</InstanceID>\
                 <CurrentURI dt=\"string\">http://a/b?c=1&amp;d=2</CurrentURI><Empty/><Meta>&lt;dc:title&gt;Tom &amp;amp; Jerry&lt;/dc:title&gt;</Meta></u:Set>";
        assert_eq!(unescape(tag(s, "CurrentURI").unwrap()), "http://a/b?c=1&d=2");
        assert_eq!(tag(s, "Empty"), Some(""));
        assert_eq!(tag(s, "Nope"), None);
        let meta = unescape(tag(s, "Meta").unwrap());
        assert_eq!(unescape(tag(&meta, "title").unwrap()), "Tom & Jerry");
        for broken in ["<", "<CurrentURI", "<CurrentURI>", "", "a>b<"] {
            assert_eq!(tag(broken, "CurrentURI"), None, "{broken}");
        }
    }

    #[test]
    fn times_and_kinds() {
        assert_eq!(time(3725.9), "1:02:05");
        assert_eq!(parse_time("1:02:05"), Some(3725.0));
        assert_eq!(parse_time("00:00:07.500"), Some(7.5));
        for bad in ["", "a", "1:-2", "inf", "NaN"] {
            assert_eq!(parse_time(bad), None, "{bad}");
        }
        assert_eq!(kind("", "http://p/IMG.JPG?x=1"), "photo");
        assert_eq!(kind("object.item.audioItem.musicTrack", "http://p/1"), "audio");
        assert_eq!(kind("", "http://p/1"), "video");
    }

    #[test]
    fn youtube_gets_only_a_query() {
        assert_eq!(
            youtube_url("pairingCode=ab-1&theme=cl").unwrap(),
            "https://www.youtube.com/tv?pairingCode=ab-1&theme=cl"
        );
        assert_eq!(youtube_url("").unwrap(), "https://www.youtube.com/tv");
        for bad in ["a#b", "a b", "\"", "a/../b", "a\r\nb", &"a".repeat(3000)] {
            assert_eq!(youtube_url(bad), None);
        }
    }

    #[test]
    fn events_go_only_to_the_asker() {
        let me: IpAddr = "10.0.0.5".parse().unwrap();
        assert_eq!(callback("<http://10.0.0.5:99/x>", me), Some(("10.0.0.5:99".parse().unwrap(), "/x".into())));
        assert!(callback("<http://10.0.0.5/>", me).is_some());
        for bad in ["<http://10.0.0.6:99/x>", "http://10.0.0.5/", "<https://10.0.0.5/>", "<http://10.0.0.5/a b>", ""] {
            assert_eq!(callback(bad, me), None, "{bad}");
        }
    }
}
