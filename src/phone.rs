//! Showing files that are on someone's phone.
//!
//! The TV starts playing at once. Pieces are pulled from the phone as they are
//! needed and kept in a temporary file, and the rest follows in the background,
//! so the phone can usually lock or leave before the video ends.
use bytes::Bytes;
use futures_util::Stream;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::HashMap;
use std::io::SeekFrom;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex, Weak};
use std::time::Duration;
use tokio::io::{AsyncReadExt, AsyncSeekExt, AsyncWriteExt};
use tokio::sync::{mpsc, oneshot};

pub const PIECE: u64 = 2 * 1024 * 1024;
const MAX_FILES: usize = 200;

/// What a phone says about a file it is offering.
#[derive(Clone, Debug, Deserialize)]
pub struct Offer {
    pub id: String,
    pub name: String,
    pub mime: String,
    pub size: u64,
}

#[derive(Debug, Serialize)]
pub struct File {
    pub id: String,
    pub name: String,
    /// "photo", "video" or "audio".
    pub kind: &'static str,
    #[serde(skip)]
    pub mime: &'static str,
    #[serde(skip)]
    pub size: u64,
    #[serde(skip)]
    path: PathBuf,
    /// Which pieces are here. Holding the lock also means "fetching one".
    #[serde(skip)]
    have: tokio::sync::Mutex<Vec<bool>>,
}

impl Drop for File {
    fn drop(&mut self) {
        let _ = std::fs::remove_file(&self.path);
    }
}

struct Link {
    connection: u64,
    out: mpsc::UnboundedSender<Value>,
}

pub struct Phones {
    dir: PathBuf,
    files: Mutex<Vec<Arc<File>>>,
    link: Mutex<Option<Link>>,
    waiting: Mutex<HashMap<String, (u64, oneshot::Sender<Bytes>)>>,
}

/// Only types that are safe to hand to the TV page. Phones often leave it blank.
fn known(mime: &str, name: &str) -> Option<(&'static str, &'static str)> {
    let ext = name.rsplit('.').next().unwrap_or_default().to_lowercase();
    Some(match (mime, ext.as_str()) {
        ("image/jpeg", _) | ("", "jpg" | "jpeg") => ("photo", "image/jpeg"),
        ("image/png", _) | ("", "png") => ("photo", "image/png"),
        ("image/webp", _) | ("", "webp") => ("photo", "image/webp"),
        ("image/gif", _) | ("", "gif") => ("photo", "image/gif"),
        ("image/avif", _) | ("", "avif") => ("photo", "image/avif"),
        ("audio/mpeg" | "audio/mp3", _) | ("", "mp3") => ("audio", "audio/mpeg"),
        ("audio/mp4" | "audio/x-m4a" | "audio/m4a" | "audio/aac", _) | ("", "m4a") => ("audio", "audio/mp4"),
        ("audio/flac" | "audio/x-flac", _) | ("", "flac") => ("audio", "audio/flac"),
        ("audio/ogg" | "audio/opus", _) | ("", "ogg" | "opus") => ("audio", "audio/ogg"),
        ("audio/wav" | "audio/x-wav" | "audio/wave", _) | ("", "wav") => ("audio", "audio/wav"),
        ("video/webm", _) | ("", "webm") => ("video", "video/webm"),
        // iPhone .mov files play once they are called MP4.
        (m, _) if m.starts_with("video/") => ("video", "video/mp4"),
        ("", "mp4" | "m4v" | "mov" | "3gp") => ("video", "video/mp4"),
        _ => return None,
    })
}

impl Phones {
    pub fn new(home: &Path) -> Arc<Self> {
        let dir = home.join("from-phone");
        // Anything left from a crash belongs to nobody now.
        let _ = std::fs::remove_dir_all(&dir);
        Arc::new(Self { dir, files: Default::default(), link: Default::default(), waiting: Default::default() })
    }

    pub fn list(&self) -> Vec<Arc<File>> {
        self.files.lock().unwrap().clone()
    }

    pub fn get(&self, id: &str) -> Option<Arc<File>> {
        self.files.lock().unwrap().iter().find(|f| f.id == id).cloned()
    }

    /// Take a new set of files. The same set again means the phone reconnected.
    pub fn offer(
        self: &Arc<Self>,
        connection: u64,
        out: mpsc::UnboundedSender<Value>,
        offers: Vec<Offer>,
    ) -> Result<bool, String> {
        let same = {
            let files = self.files.lock().unwrap();
            !files.is_empty()
                && files.len() == offers.len()
                && files.iter().zip(&offers).all(|(f, o)| f.id == o.id && f.size == o.size)
        };
        if !same {
            let mut files = vec![];
            for o in offers.into_iter().take(MAX_FILES) {
                let ok = o.id.len() == 32 && o.id.bytes().all(|b| b.is_ascii_hexdigit());
                let Some((kind, mime)) = known(&o.mime, &o.name).filter(|_| ok && o.size > 0) else { continue };
                let pieces = o.size.div_ceil(PIECE);
                // 100 GB, far past any phone video.
                if pieces > 50_000 {
                    continue;
                }
                files.push(Arc::new(File {
                    path: self.dir.join(&o.id),
                    id: o.id,
                    name: o.name.chars().filter(|c| !c.is_control()).take(80).collect(),
                    kind,
                    mime,
                    size: o.size,
                    have: tokio::sync::Mutex::new(vec![false; pieces as usize]),
                }));
            }
            if files.is_empty() {
                return Err("The TV can't show that kind of file".into());
            }
            std::fs::create_dir_all(&self.dir).map_err(|_| "The TV computer can't save files")?;
            *self.files.lock().unwrap() = files;
        }
        *self.link.lock().unwrap() = Some(Link { connection, out });
        Ok(!same)
    }

    pub fn disconnected(&self, connection: u64) {
        let mut link = self.link.lock().unwrap();
        if link.as_ref().is_some_and(|l| l.connection == connection) {
            *link = None;
            // Whoever is waiting should ask again when the phone is back.
            self.waiting.lock().unwrap().clear();
        }
    }

    pub fn clear(&self) {
        self.files.lock().unwrap().clear();
        *self.link.lock().unwrap() = None;
        self.waiting.lock().unwrap().clear();
    }

    /// The phone answered a request for a piece.
    pub fn deliver(&self, request: &str, data: Bytes) -> bool {
        let mut waiting = self.waiting.lock().unwrap();
        match waiting.get(request) {
            Some((size, _)) if *size == data.len() as u64 => {
                waiting.remove(request).is_some_and(|(_, tx)| tx.send(data).is_ok())
            }
            _ => false,
        }
    }

    async fn ask(&self, f: &File, n: u64) -> Option<Bytes> {
        let (start, end) = (n * PIECE, ((n + 1) * PIECE).min(f.size));
        let request = crate::config::token();
        let (tx, rx) = oneshot::channel();
        {
            let link = self.link.lock().unwrap();
            let link = link.as_ref()?;
            self.waiting.lock().unwrap().insert(request.clone(), (end - start, tx));
            let ask = json!({"ev": "read", "request": request, "id": f.id, "start": start, "end": end});
            link.out.send(ask).ok()?;
        }
        let r = tokio::time::timeout(Duration::from_secs(20), rx).await;
        self.waiting.lock().unwrap().remove(&request);
        r.ok()?.ok()
    }

    /// Make sure piece `n` is on disk. Waits for a phone that went away.
    async fn ensure(&self, f: &File, n: u64) -> std::io::Result<()> {
        let mut have = f.have.lock().await;
        if have[n as usize] {
            return Ok(());
        }
        let give_up = tokio::time::Instant::now() + Duration::from_secs(120);
        loop {
            if let Some(data) = self.ask(f, n).await {
                let mut out =
                    tokio::fs::OpenOptions::new().write(true).create(true).truncate(false).open(&f.path).await?;
                out.seek(SeekFrom::Start(n * PIECE)).await?;
                out.write_all(&data).await?;
                out.flush().await?;
                have[n as usize] = true;
                return Ok(());
            }
            if tokio::time::Instant::now() > give_up {
                return Err(std::io::Error::other("the phone is gone"));
            }
            tokio::time::sleep(Duration::from_millis(300)).await;
        }
    }

    /// Save the whole file in `dir`, without ever replacing one that is there.
    pub async fn keep(&self, id: &str, dir: &Path) -> Result<PathBuf, String> {
        let f = self.get(id).ok_or("Choose that file again")?;
        for n in 0..f.size.div_ceil(PIECE) {
            self.ensure(&f, n).await.map_err(|_| "The phone left before the file was copied")?;
        }
        // The name comes from the phone, so keep only what is safe in a file name.
        let clean: String =
            f.name.chars().map(|c| if c.is_alphanumeric() || " ._-()".contains(c) { c } else { '_' }).collect();
        let clean = clean.trim_matches(['.', ' ']);
        let (stem, ext) = clean.rsplit_once('.').unwrap_or((clean, "bin"));
        let stem = if stem.is_empty() { "From phone" } else { stem };
        let fail = |_| "The TV computer can't save that file".to_string();
        tokio::fs::create_dir_all(dir).await.map_err(fail)?;
        for n in 1..1000 {
            let name = if n == 1 { format!("{stem}.{ext}") } else { format!("{stem} {n}.{ext}") };
            let to = dir.join(name);
            match tokio::fs::OpenOptions::new().write(true).create_new(true).open(&to).await {
                Ok(mut out) => {
                    let mut from = tokio::fs::File::open(&f.path).await.map_err(fail)?;
                    if let Err(e) = tokio::io::copy(&mut from, &mut out).await {
                        let _ = tokio::fs::remove_file(&to).await;
                        return Err(fail(e));
                    }
                    out.flush().await.map_err(fail)?;
                    return Ok(to);
                }
                Err(e) if e.kind() == std::io::ErrorKind::AlreadyExists => {}
                Err(e) => return Err(fail(e)),
            }
        }
        Err("There are too many files with that name".into())
    }

    /// Copy the rest of the file over while it plays.
    pub fn fetch_ahead(self: &Arc<Self>, f: &Arc<File>) {
        let (phones, file): (Weak<Self>, Weak<File>) = (Arc::downgrade(self), Arc::downgrade(f));
        let pieces = f.size.div_ceil(PIECE);
        tokio::spawn(async move {
            for n in 0..pieces {
                // Stops by itself once other files replace this one.
                let (Some(p), Some(f)) = (phones.upgrade(), file.upgrade()) else { return };
                if p.get(&f.id).is_none() || p.ensure(&f, n).await.is_err() {
                    return;
                }
            }
        });
    }

    /// Bytes `start..end` of the file.
    pub fn read(
        self: Arc<Self>,
        f: Arc<File>,
        start: u64,
        end: u64,
    ) -> impl Stream<Item = std::io::Result<Bytes>> + Send {
        futures_util::stream::try_unfold(start, move |at| {
            let (phones, f) = (self.clone(), f.clone());
            async move {
                if at >= end {
                    return Ok(None);
                }
                let n = at / PIECE;
                phones.ensure(&f, n).await?;
                let stop = ((n + 1) * PIECE).min(end);
                let mut file = tokio::fs::File::open(&f.path).await?;
                file.seek(SeekFrom::Start(at)).await?;
                let mut buf = vec![0; (stop - at) as usize];
                file.read_exact(&mut buf).await?;
                Ok(Some((Bytes::from(buf), stop)))
            }
        })
    }
}

/// `bytes=a-b`, `bytes=a-` or `bytes=-n`, as a half-open range.
pub fn parse_range(h: &str, size: u64) -> Option<(u64, u64)> {
    let (a, b) = h.strip_prefix("bytes=")?.split_once('-')?;
    let (start, end) = match (a, b) {
        ("", n) => (size.saturating_sub(n.parse().ok()?), size),
        (a, "") => (a.parse().ok()?, size),
        (a, b) => (a.parse().ok()?, b.parse::<u64>().ok()?.saturating_add(1).min(size)),
    };
    (start < end).then_some((start, end))
}

#[cfg(test)]
mod tests {
    use super::*;
    use futures_util::StreamExt;

    #[test]
    fn ranges() {
        assert_eq!(parse_range("bytes=0-", 10), Some((0, 10)));
        assert_eq!(parse_range("bytes=2-4", 10), Some((2, 5)));
        assert_eq!(parse_range("bytes=-3", 10), Some((7, 10)));
        assert_eq!(parse_range("bytes=5-99", 10), Some((5, 10)));
        for bad in ["bytes=10-", "bytes=5-2", "bytes=a-b", "bytes=-0", "0-5", "bytes=0-1,3-4"] {
            assert_eq!(parse_range(bad, 10), None, "{bad}");
        }
    }

    #[test]
    fn only_photos_and_videos() {
        assert_eq!(known("video/quicktime", "IMG_1.MOV"), Some(("video", "video/mp4")));
        assert_eq!(known("", "a.JPG"), Some(("photo", "image/jpeg")));
        for (m, n) in [("image/svg+xml", "a.svg"), ("text/html", "a.mp4"), ("", "a.html"), ("application/pdf", "a.pdf")]
        {
            assert_eq!(known(m, n), None, "{m} {n}");
        }
    }

    /// A phone that answers from memory, and counts what it was asked for.
    fn fake_phone(p: Arc<Phones>, data: Arc<Vec<u8>>) -> (mpsc::UnboundedSender<Value>, Arc<Mutex<Vec<u64>>>) {
        let (tx, mut rx) = mpsc::unbounded_channel::<Value>();
        let asked = Arc::new(Mutex::new(vec![]));
        let log = asked.clone();
        tokio::spawn(async move {
            while let Some(m) = rx.recv().await {
                let (a, b) = (m["start"].as_u64().unwrap(), m["end"].as_u64().unwrap());
                log.lock().unwrap().push(a / PIECE);
                p.deliver(m["request"].as_str().unwrap(), Bytes::copy_from_slice(&data[a as usize..b as usize]));
            }
        });
        (tx, asked)
    }

    #[tokio::test]
    async fn reads_any_part_and_survives_a_reconnect() {
        let dir = std::env::temp_dir().join(format!("sofa-{}", crate::config::token()));
        let p = Phones::new(&dir);
        let size = PIECE * 3 + 12345;
        let data: Arc<Vec<u8>> = Arc::new((0..size).map(|i| (i * 31 / 7) as u8).collect());
        let offer = || vec![Offer { id: "a".repeat(32), name: "trip.mp4".into(), mime: "video/mp4".into(), size }];
        let (tx, asked) = fake_phone(p.clone(), data.clone());
        assert!(p.offer(1, tx, offer()).unwrap());
        let f = p.get(&"a".repeat(32)).unwrap();
        let get = |a: u64, b: u64| {
            let s = p.clone().read(f.clone(), a, b);
            async move {
                s.fold(vec![], |mut v, r| async move {
                    v.extend_from_slice(&r.unwrap());
                    v
                })
                .await
            }
        };
        // The end first, which is where phones often put a video's index.
        assert!(get(size - 100, size).await == data[(size - 100) as usize..]);
        assert_eq!(*asked.lock().unwrap(), [3], "jumps straight there");
        assert!(get(PIECE - 5, PIECE + 5).await == data[(PIECE - 5) as usize..(PIECE + 5) as usize]);

        p.disconnected(1);
        assert!(get(size - 100, size).await.len() == 100, "what is already here still plays");
        let whole = tokio::spawn(get(0, size));
        tokio::time::sleep(Duration::from_millis(50)).await;
        let (tx, asked) = fake_phone(p.clone(), data.clone());
        assert!(!p.offer(2, tx, offer()).unwrap(), "recognised as the same files");
        assert!(whole.await.unwrap() == **data);
        assert_eq!(*asked.lock().unwrap(), [2], "only the missing piece is sent");

        let kept = p.keep(&"a".repeat(32), &dir.join("kept")).await.unwrap();
        let again = p.keep(&"a".repeat(32), &dir.join("kept")).await.unwrap();
        assert!(kept.ends_with("trip.mp4") && again.ends_with("trip 2.mp4"));
        assert!(std::fs::read(&kept).unwrap() == **data);

        assert!(!p.deliver("nope", Bytes::new()));
        let path = f.path.clone();
        p.clear();
        drop(f);
        assert!(!path.exists(), "nothing stays on the computer");
        let _ = std::fs::remove_dir_all(dir);
    }
}
