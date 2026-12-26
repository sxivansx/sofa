//! Serves the TV page and the phone remote, and carries messages between them.
use crate::hub::{Hub, Msg, Role};
use crate::phone;
use axum::extract::ws::{Message, WebSocket, WebSocketUpgrade};
use axum::extract::{ConnectInfo, Path, Query, Request, State};
use axum::http::{HeaderMap, HeaderValue, StatusCode, header};
use axum::response::{IntoResponse, Response};
use axum::{
    Router,
    body::Body,
    extract::DefaultBodyLimit,
    routing::{get, post},
};
use bytes::Bytes;
use serde_json::{Value, json};
use std::collections::HashMap;
use std::net::SocketAddr;
use std::sync::Arc;
use std::sync::atomic::{AtomicU64, Ordering};
use std::time::Duration;
use tower::ServiceExt;
use tower_http::services::ServeFile;

type App = State<Arc<Hub>>;

macro_rules! files {
    ($($path:literal => $file:literal, $kind:literal;)*) => {
        fn file(path: &str) -> Option<(&'static [u8], &'static str)> {
            match path { $($path => Some((include_bytes!(concat!("../ui/", $file)), $kind)),)* _ => None }
        }
    };
}
files! {
    "/" => "remote/index.html", "text/html; charset=utf-8";
    "/remote.css" => "remote/remote.css", "text/css; charset=utf-8";
    "/pad.js" => "remote/pad.js", "text/javascript; charset=utf-8";
    "/remote.js" => "remote/remote.js", "text/javascript; charset=utf-8";
    "/icon.png" => "remote/icon.png", "image/png";
    "/manifest.json" => "remote/manifest.json", "application/manifest+json";
    "/icon.svg" => "remote/icon.svg", "image/svg+xml";
    "/tv" => "tv/index.html", "text/html; charset=utf-8";
    "/tv.css" => "tv/tv.css", "text/css; charset=utf-8";
    "/tv.js" => "tv/tv.js", "text/javascript; charset=utf-8";
    "/fonts/sans.woff2" => "fonts/sans.woff2", "font/woff2";
    "/games.js" => "games.js", "text/javascript; charset=utf-8";
    "/games/three.js" => "games/three.js", "text/javascript; charset=utf-8";
    "/games/hairpin.js" => "games/hairpin.js", "text/javascript; charset=utf-8";
    "/games/hairpin.css" => "games/hairpin.css", "text/css; charset=utf-8";
    "/games/hairpin.jpg" => "games/hairpin.jpg", "image/jpeg";
    "/icons.js" => "icons.js", "text/javascript; charset=utf-8";
    "/brands.js" => "brands.js", "text/javascript; charset=utf-8";
    "/img/earth.jpg" => "img/earth.jpg", "image/jpeg";
    "/brands/apple-tv.svg" => "brands/apple-tv.svg", "image/svg+xml";
    "/brands/crunchyroll.svg" => "brands/crunchyroll.svg", "image/svg+xml";
    "/brands/mubi.svg" => "brands/mubi.svg", "image/svg+xml";
    "/brands/netflix.svg" => "brands/netflix.svg", "image/svg+xml";
    "/brands/plex.svg" => "brands/plex.svg", "image/svg+xml";
    "/brands/prime.svg" => "brands/prime.svg", "image/svg+xml";
    "/brands/spotify.svg" => "brands/spotify.svg", "image/svg+xml";
    "/brands/twitch.svg" => "brands/twitch.svg", "image/svg+xml";
    "/brands/youtube-music.svg" => "brands/youtube-music.svg", "image/svg+xml";
    "/brands/youtube-white.svg" => "brands/youtube-white.svg", "image/svg+xml";
    "/brands/youtube.svg" => "brands/youtube.svg", "image/svg+xml";
}

const CSP: &str = "default-src 'self'; script-src 'self' https://www.youtube.com; frame-src https://www.youtube.com; \
    img-src 'self' https://i.ytimg.com https://static.tvmaze.com data: blob:; style-src 'self' 'unsafe-inline'; connect-src 'self' ws:; frame-ancestors 'none'; base-uri 'none'";

/// The TV also shows what phones cast, which comes straight from the phone.
const TV_CSP: &str = "default-src 'self'; script-src 'self' https://www.youtube.com; frame-src https://www.youtube.com; \
    img-src 'self' data: blob: http: https:; media-src 'self' http: https:; style-src 'self' 'unsafe-inline'; connect-src 'self' ws:; \
    frame-ancestors 'none'; base-uri 'none'";

pub fn router(hub: Arc<Hub>) -> Router {
    Router::new()
        .route("/ws", get(socket))
        .route("/media/{id}", get(video))
        .route("/photo/{n}", get(photo))
        .route("/show/{id}", get(show_picture))
        .route("/shows", get(shows))
        .route("/installed/{id}", get(game_picture))
        .route("/programs", get(programs))
        .route("/free/{id}", get(free_picture))
        .route("/find", get(find))
        .route("/pair", post(pair))
        // How the app knows a TV when it tries every address on the Wi-Fi.
        .route("/hello", get(|| async { "sofa-tv" }))
        .route("/suggest", get(suggest))
        .route("/subs/{id}", get(subtitles))
        .route("/screen", get(screen))
        .route("/channels", get(channels))
        .route("/phone/{id}", get(phone_file))
        .route("/piece/{request}", post(piece).layer(DefaultBodyLimit::max(phone::PIECE as usize)))
        .merge(crate::cast::routes())
        .fallback(page)
        .with_state(hub)
}

async fn page(ConnectInfo(from): ConnectInfo<SocketAddr>, req: Request) -> Response {
    let path = req.uri().path();
    if path.starts_with("/tv") && !from.ip().is_loopback() {
        return StatusCode::NOT_FOUND.into_response();
    }
    let Some((body, kind)) = file(path) else { return StatusCode::NOT_FOUND.into_response() };
    (
        [
            (header::CONTENT_TYPE, kind),
            (header::CACHE_CONTROL, "no-cache"),
            (header::X_CONTENT_TYPE_OPTIONS, "nosniff"),
            (header::CONTENT_SECURITY_POLICY, if path == "/tv" { TV_CSP } else { CSP }),
            // YouTube's player refuses to start without knowing the page it is on.
            (header::REFERRER_POLICY, "strict-origin-when-cross-origin"),
        ],
        body,
    )
        .into_response()
}

/// Files go to the TV page only: this computer, holding this run's token.
fn is_tv(hub: &Hub, from: SocketAddr, q: &HashMap<String, String>) -> bool {
    from.ip().is_loopback() && q.get("k").is_some_and(|k| *k == hub.tv_token)
}

async fn video(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Path(id): Path<String>,
    Query(q): Query<HashMap<String, String>>,
    req: Request,
) -> Response {
    match hub.video_path(&id).filter(|_| is_tv(&hub, from, &q)) {
        Some(p) => ServeFile::new(p).oneshot(req).await.into_response(),
        None => StatusCode::NOT_FOUND.into_response(),
    }
}

async fn photo(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Path(n): Path<usize>,
    Query(q): Query<HashMap<String, String>>,
    req: Request,
) -> Response {
    match hub.photo_path(n).filter(|_| is_tv(&hub, from, &q)) {
        Some(p) => ServeFile::new(p).oneshot(req).await.into_response(),
        None => StatusCode::NOT_FOUND.into_response(),
    }
}

async fn shows(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Query(q): Query<HashMap<String, String>>,
    headers: HeaderMap,
) -> Response {
    if !may_look(&hub, from, &q, &headers) {
        return StatusCode::NOT_FOUND.into_response();
    }
    axum::Json(json!(*hub.shows())).into_response()
}

async fn show_picture(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Path(id): Path<u64>,
    Query(q): Query<HashMap<String, String>>,
    headers: HeaderMap,
    req: Request,
) -> Response {
    if !may_look(&hub, from, &q, &headers) {
        return StatusCode::NOT_FOUND.into_response();
    }
    ServeFile::new(crate::shows::picture(id)).oneshot(req).await.into_response()
}

/// A picture of an installed game. `?tile` is the smaller one, with its name on it.
async fn game_picture(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Path(id): Path<String>,
    Query(q): Query<HashMap<String, String>>,
    headers: HeaderMap,
    req: Request,
) -> Response {
    if !may_look(&hub, from, &q, &headers) {
        return StatusCode::NOT_FOUND.into_response();
    }
    match hub.game(&id).and_then(|g| crate::installed::picture(&g, q.contains_key("tile"))) {
        Some(p) => ServeFile::new(p).oneshot(req).await.into_response(),
        None => StatusCode::NOT_FOUND.into_response(),
    }
}

/// A picture of a game that can be downloaded.
async fn free_picture(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Path(id): Path<String>,
    Query(q): Query<HashMap<String, String>>,
    headers: HeaderMap,
    req: Request,
) -> Response {
    match crate::store::find(&id).filter(|_| may_look(&hub, from, &q, &headers)) {
        Some(f) => ServeFile::new(f.picture()).oneshot(req).await.into_response(),
        None => StatusCode::NOT_FOUND.into_response(),
    }
}

/// What else is installed, for the owner to add to the games.
async fn programs(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Query(q): Query<HashMap<String, String>>,
    headers: HeaderMap,
) -> Response {
    if !may_look(&hub, from, &q, &headers) {
        return StatusCode::NOT_FOUND.into_response();
    }
    axum::Json(json!(hub.programs())).into_response()
}

async fn subtitles(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Path(id): Path<String>,
    Query(q): Query<HashMap<String, String>>,
) -> Response {
    let file = hub.video_path(&id).filter(|_| is_tv(&hub, from, &q)).and_then(|v| crate::media::subtitles(&v));
    let Some(file) = file else { return StatusCode::NOT_FOUND.into_response() };
    match tokio::fs::read(file).await {
        Ok(raw) => ([(header::CONTENT_TYPE, "text/vtt; charset=utf-8")], crate::media::webvtt(&raw)).into_response(),
        Err(_) => StatusCode::NOT_FOUND.into_response(),
    }
}

/// The phone app pairing itself. An empty body asks for a code on the TV, and the
/// digits get the owner's code back. Websites can't send the header.
async fn pair(State(hub): App, headers: HeaderMap, body: String) -> Response {
    if headers.get("x-sofa").is_none_or(|h| h != "app") {
        return StatusCode::FORBIDDEN.into_response();
    }
    if body.is_empty() {
        return if hub.start_pairing() { StatusCode::NO_CONTENT } else { StatusCode::TOO_MANY_REQUESTS }
            .into_response();
    }
    match hub.finish_pairing(body.trim()) {
        Some(token) => token.into_response(),
        None => StatusCode::FORBIDDEN.into_response(),
    }
}

/// What a phone typed, if it may search. Guests may, to fill the queue.
fn asked(hub: &Hub, q: &HashMap<String, String>, headers: &HeaderMap) -> Option<String> {
    let code = headers.get("x-sofa").and_then(|h| h.to_str().ok()).unwrap_or_default();
    hub.role(code)?;
    let q: String = q.get("q")?.trim().chars().take(100).collect();
    (!q.is_empty()).then_some(q)
}

async fn find(State(hub): App, Query(q): Query<HashMap<String, String>>, headers: HeaderMap) -> Response {
    let Some(q) = asked(&hub, &q, &headers) else { return StatusCode::FORBIDDEN.into_response() };
    let r = tokio::task::spawn_blocking(move || crate::search::find(&q)).await;
    axum::Json(r.unwrap_or_default()).into_response()
}

async fn suggest(State(hub): App, Query(q): Query<HashMap<String, String>>, headers: HeaderMap) -> Response {
    let Some(q) = asked(&hub, &q, &headers) else { return StatusCode::FORBIDDEN.into_response() };
    let r = tokio::task::spawn_blocking(move || crate::search::suggest(&q)).await;
    axum::Json(r.unwrap_or_default()).into_response()
}

/// The TV page, or the owner's phone.
fn may_look(hub: &Hub, from: SocketAddr, q: &HashMap<String, String>, headers: &HeaderMap) -> bool {
    let code = headers.get("x-sofa").and_then(|h| h.to_str().ok()).unwrap_or_default();
    hub.role(code) == Some(Role::Host) || is_tv(hub, from, q)
}

/// The channel list is long, so pages fetch it once and not with every change.
async fn channels(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Query(q): Query<HashMap<String, String>>,
    headers: HeaderMap,
) -> Response {
    if may_look(&hub, from, &q, &headers) {
        axum::Json(json!(*hub.channels())).into_response()
    } else {
        StatusCode::FORBIDDEN.into_response()
    }
}

/// What the TV is showing, for the owner's phone.
async fn screen(State(hub): App, headers: HeaderMap) -> Response {
    let code = headers.get("x-sofa").and_then(|h| h.to_str().ok()).unwrap_or_default();
    if hub.role(code) != Some(Role::Host) {
        return StatusCode::FORBIDDEN.into_response();
    }
    match hub.screenshot().await {
        Some(jpeg) => {
            ([(header::CONTENT_TYPE, "image/jpeg"), (header::CACHE_CONTROL, "no-store")], jpeg).into_response()
        }
        None => StatusCode::SERVICE_UNAVAILABLE.into_response(),
    }
}

/// A file on a phone, for the TV page.
async fn phone_file(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    Path(id): Path<String>,
    Query(q): Query<HashMap<String, String>>,
    headers: HeaderMap,
) -> Response {
    let Some(f) = hub.phones.get(&id).filter(|_| is_tv(&hub, from, &q)) else {
        return StatusCode::NOT_FOUND.into_response();
    };
    let size = f.size;
    let range = headers.get(header::RANGE).and_then(|h| h.to_str().ok());
    let (status, (start, end)) = match range {
        None => (StatusCode::OK, (0, size)),
        Some(r) => match phone::parse_range(r, size) {
            Some(r) => (StatusCode::PARTIAL_CONTENT, r),
            None => {
                return (StatusCode::RANGE_NOT_SATISFIABLE, [(header::CONTENT_RANGE, format!("bytes */{size}"))])
                    .into_response();
            }
        },
    };
    let mut r = Response::builder()
        .status(status)
        .header(header::CONTENT_TYPE, f.mime)
        .header(header::CONTENT_LENGTH, end - start)
        .header(header::ACCEPT_RANGES, "bytes")
        .header(header::CACHE_CONTROL, "no-store")
        .header(header::X_CONTENT_TYPE_OPTIONS, "nosniff");
    if range.is_some() {
        r = r.header(header::CONTENT_RANGE, format!("bytes {start}-{}/{size}", end - 1));
    }
    let body = Body::from_stream(hub.phones.clone().read(f, start, end));
    r.body(body).unwrap_or_else(|_| StatusCode::INTERNAL_SERVER_ERROR.into_response())
}

/// A phone sends one piece it was asked for. The code is in a header, which other
/// websites can't add, and the request number is random and used once.
async fn piece(State(hub): App, Path(request): Path<String>, headers: HeaderMap, data: Bytes) -> StatusCode {
    let code = headers.get("x-sofa").and_then(|h| h.to_str().ok()).unwrap_or_default();
    if hub.role(code) != Some(Role::Host) {
        return StatusCode::FORBIDDEN;
    }
    if hub.phones.deliver(&request, data) { StatusCode::NO_CONTENT } else { StatusCode::GONE }
}

async fn socket(
    State(hub): App,
    ConnectInfo(from): ConnectInfo<SocketAddr>,
    headers: HeaderMap,
    up: WebSocketUpgrade,
) -> Response {
    // Another website open on the phone must not be able to reach the TV.
    let host = headers.get(header::HOST).and_then(|h| h.to_str().ok()).unwrap_or_default();
    let same = |o: &HeaderValue| o.to_str().is_ok_and(|o| o == format!("http://{host}"));
    if headers.get(header::ORIGIN).is_some_and(|o| !same(o)) {
        return StatusCode::FORBIDDEN.into_response();
    }
    up.max_message_size(64 * 1024).on_upgrade(move |ws| serve(ws, hub, from))
}

async fn say(ws: &mut WebSocket, v: Value) -> bool {
    ws.send(Message::text(v.to_string())).await.is_ok()
}

async fn serve(mut ws: WebSocket, hub: Arc<Hub>, from: SocketAddr) {
    // The first message has to be the token, soon.
    let first = tokio::time::timeout(Duration::from_secs(5), ws.recv()).await;
    let token = match first {
        Ok(Some(Ok(Message::Text(t)))) => t.to_string(),
        _ => return,
    };
    let role = hub.role(&token).filter(|r| *r != Role::Tv || from.ip().is_loopback());
    let Some(role) = role else {
        tokio::time::sleep(Duration::from_millis(500)).await;
        let _ = say(&mut ws, json!({"ev": "denied"})).await;
        return;
    };
    let mut events = hub.events.subscribe();
    if !say(&mut ws, hub.view(role)).await {
        return;
    }
    if role == Role::Host {
        hub.paired();
    } else if role == Role::Tv {
        for m in [hub.missed_toast(), hub.missed_say()].into_iter().flatten() {
            if !say(&mut ws, m).await {
                return;
            }
        }
    }
    static NEXT: AtomicU64 = AtomicU64::new(1);
    let connection = NEXT.fetch_add(1, Ordering::Relaxed);
    let (direct, mut direct_rx) = tokio::sync::mpsc::unbounded_channel();
    let mut ping = tokio::time::interval(Duration::from_secs(20));
    loop {
        tokio::select! {
            m = ws.recv() => match m {
                Some(Ok(Message::Text(t))) => {
                    let Ok(msg) = serde_json::from_str::<Msg>(&t) else { continue };
                    let result = match msg {
                        Msg::Offer { files } if role == Role::Host => {
                            let new = hub.phones.offer(connection, direct.clone(), files);
                            let first = hub.phones.list().first().map(|f| f.id.clone());
                            match (new, first) {
                                (Ok(true), Some(id)) => hub.show_phone(&id).await,
                                (r, _) => r.map(drop),
                            }
                        }
                        Msg::Pad { x, y } => {
                            hub.pad(connection, x, y);
                            continue;
                        }
                        Msg::Leave => {
                            hub.leave(connection);
                            Ok(())
                        }
                        Msg::Join { name, key } if role != Role::Tv => match hub.join(connection, &name, &key) {
                            Ok(n) => {
                                if !say(&mut ws, json!({"ev": "seat", "n": n})).await {
                                    break;
                                }
                                Ok(())
                            }
                            Err(e) => Err(e),
                        },
                        msg => hub.handle(role, msg).await,
                    };
                    if let Err(text) = result
                        && !say(&mut ws, json!({"ev": "error", "text": text})).await {
                        break;
                    }
                }
                Some(Ok(Message::Close(_)) | Err(_)) | None => break,
                Some(Ok(_)) => {}
            },
            Some(v) = direct_rx.recv() => if !say(&mut ws, v).await { break },
            e = events.recv() => {
                use tokio::sync::broadcast::error::RecvError;
                let out = match e {
                    Ok(Some(v)) if v["ev"] == "recheck" => {
                        if hub.role(&token) != Some(role) {
                            let _ = say(&mut ws, json!({"ev": "denied"})).await;
                            break;
                        }
                        continue;
                    }
                    Ok(Some(v)) if v["ev"] == "feel" => if v["to"] == connection { v } else { continue },
                    Ok(Some(v)) => if role == Role::Tv { v } else { continue },
                    // Falling behind is fine, because the state is always sent whole.
                    Ok(None) | Err(RecvError::Lagged(_)) => hub.view(role),
                    Err(RecvError::Closed) => break,
                };
                if !say(&mut ws, out).await {
                    break;
                }
            }
            _ = ping.tick() => if ws.send(Message::Ping(Default::default())).await.is_err() { break },
        }
    }
    hub.phones.disconnected(connection);
    hub.leave(connection);
}
