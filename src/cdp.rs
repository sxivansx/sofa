//! A small Chrome DevTools Protocol client. This is how Sofa presses keys and
//! moves the pointer, so it needs no accessibility permission on any system.
use anyhow::{Context, Result, anyhow, bail};
use futures_util::{SinkExt, StreamExt};
use serde_json::{Value, json};
use std::collections::HashMap;
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::time::Duration;
use tokio::sync::{mpsc, oneshot};
use tokio_tungstenite::tungstenite::Message;

type Pending = Arc<Mutex<HashMap<u64, oneshot::Sender<Value>>>>;

pub struct Cdp {
    out: mpsc::UnboundedSender<Message>,
    pending: Pending,
    next: AtomicU64,
    dead: Arc<AtomicBool>,
}

impl Cdp {
    /// Events arrive on the returned channel, which closes when the browser goes away.
    pub async fn connect(url: &str) -> Result<(Self, mpsc::UnboundedReceiver<Value>)> {
        let (ws, _) = tokio_tungstenite::connect_async(url).await.context("can't talk to the browser")?;
        let (mut sink, mut stream) = ws.split();
        let (out, mut out_rx) = mpsc::unbounded_channel();
        let (ev_tx, ev_rx) = mpsc::unbounded_channel();
        let pending: Pending = Default::default();
        tokio::spawn(async move {
            while let Some(m) = out_rx.recv().await {
                if sink.send(m).await.is_err() {
                    break;
                }
            }
        });
        let waiting = pending.clone();
        let dead = Arc::new(AtomicBool::new(false));
        let died = dead.clone();
        tokio::spawn(async move {
            while let Some(Ok(m)) = stream.next().await {
                let Message::Text(t) = m else { continue };
                let Ok(v) = serde_json::from_str::<Value>(&t) else { continue };
                match v["id"].as_u64() {
                    Some(id) => {
                        if let Some(tx) = waiting.lock().unwrap().remove(&id) {
                            let _ = tx.send(v);
                        }
                    }
                    None => {
                        // A crashed page never answers, so nothing should wait for it.
                        if v["method"] == "Target.targetCrashed" {
                            died.store(true, Ordering::Relaxed);
                            waiting.lock().unwrap().clear();
                        }
                        let _ = ev_tx.send(v);
                    }
                }
            }
            waiting.lock().unwrap().clear();
        });
        Ok((Self { out, pending, next: AtomicU64::new(1), dead }, ev_rx))
    }

    pub async fn call(&self, session: Option<&str>, method: &str, params: Value) -> Result<Value> {
        let id = self.next.fetch_add(1, Ordering::Relaxed);
        let (tx, rx) = oneshot::channel();
        self.pending.lock().unwrap().insert(id, tx);
        // Checked after adding, so a crash at this very moment is still noticed.
        if self.dead.load(Ordering::Relaxed) {
            self.pending.lock().unwrap().remove(&id);
            bail!("the page crashed");
        }
        let mut msg = json!({"id": id, "method": method, "params": params});
        if let Some(s) = session {
            msg["sessionId"] = s.into();
        }
        self.out.send(Message::text(msg.to_string())).map_err(|_| anyhow!("the browser closed"))?;
        let reply = match tokio::time::timeout(Duration::from_secs(8), rx).await {
            Ok(r) => r.map_err(|_| anyhow!("the browser closed"))?,
            Err(_) => {
                self.pending.lock().unwrap().remove(&id);
                bail!("{method} got no answer");
            }
        };
        if let Some(e) = reply["error"]["message"].as_str() {
            bail!("{method}: {e}");
        }
        Ok(reply["result"].clone())
    }
}
