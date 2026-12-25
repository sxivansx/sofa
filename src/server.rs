//! Serves the TV page and the phone remote, and carries messages between them.
use crate::hub::{Hub, Msg, Role};
use axum::extract::ws::{Message, WebSocket, WebSocketUpgrade};
use axum::extract::{ConnectInfo, Path, Query, Request, State};
use axum::http::{HeaderMap, HeaderValue, StatusCode, header};
use axum::response::{IntoResponse, Response};
use axum::{Router, routing::get};
use serde_json::{Value, json};
use std::collections::HashMap;
use std::net::SocketAddr;
use std::sync::Arc;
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
    "/remote.js" => "remote/remote.js", "text/javascript; charset=utf-8";
    "/manifest.json" => "remote/manifest.json", "application/manifest+json";
    "/icon.svg" => "remote/icon.svg", "image/svg+xml";
    "/tv" => "tv/index.html", "text/html; charset=utf-8";
    "/tv.css" => "tv/tv.css", "text/css; charset=utf-8";
    "/tv.js" => "tv/tv.js", "text/javascript; charset=utf-8";
    "/fonts/sans.woff2" => "fonts/sans.woff2", "font/woff2";
    "/fonts/display.woff2" => "fonts/display.woff2", "font/woff2";
}

const CSP: &str = "default-src 'self'; script-src 'self' https://www.youtube.com; frame-src https://www.youtube.com; \
    img-src 'self' https://i.ytimg.com data:; style-src 'self' 'unsafe-inline'; connect-src 'self' ws:; frame-ancestors 'none'; base-uri 'none'";

pub fn router(hub: Arc<Hub>) -> Router {
    Router::new()
        .route("/ws", get(socket))
        .route("/media/{id}", get(video))
        .route("/photo/{n}", get(photo))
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
            (header::CONTENT_SECURITY_POLICY, CSP),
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
    up.max_message_size(16 * 1024).on_upgrade(move |ws| serve(ws, hub, from))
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
    if role != Role::Tv {
        hub.phones(1);
    } else if let Some(t) = hub.missed_toast()
        && !say(&mut ws, t).await
    {
        return;
    }
    let mut ping = tokio::time::interval(Duration::from_secs(20));
    loop {
        tokio::select! {
            m = ws.recv() => match m {
                Some(Ok(Message::Text(t))) => {
                    let Ok(msg) = serde_json::from_str::<Msg>(&t) else { continue };
                    if let Err(text) = hub.handle(role, msg).await
                        && !say(&mut ws, json!({"ev": "error", "text": text})).await {
                        break;
                    }
                }
                Some(Ok(Message::Close(_)) | Err(_)) | None => break,
                Some(Ok(_)) => {}
            },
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
    if role != Role::Tv {
        hub.phones(-1);
    }
}
