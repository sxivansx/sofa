//! Videos and photos already on this computer.
use serde::Serialize;
use std::collections::HashMap;
use std::path::{Path, PathBuf};

const VIDEO: &[&str] = &["mp4", "m4v", "webm", "mkv", "mov"];
const PHOTO: &[&str] = &["jpg", "jpeg", "png", "webp", "avif"];
const MAX_FILES: usize = 1000;

#[derive(Clone, Debug, Serialize)]
pub struct Video {
    pub id: String,
    pub title: String,
    #[serde(skip)]
    pub path: PathBuf,
    /// Seconds already watched, and the length when it is known.
    pub at: f64,
    pub length: f64,
    /// There is a subtitle file next to it.
    pub subs: bool,
}

pub fn videos(dirs: &[PathBuf], resume: &HashMap<String, (f64, f64)>) -> Vec<Video> {
    let mut out: Vec<Video> = dirs
        .iter()
        .flat_map(|d| files(d, VIDEO))
        .map(|path| {
            let id = id(&path);
            let (at, length) = resume.get(&id).copied().unwrap_or_default();
            Video { title: title(&path), id, subs: subtitles(&path).is_some(), path, at, length }
        })
        .collect();
    out.sort_by_key(|v| v.title.to_lowercase());
    out.dedup_by(|a, b| a.id == b.id);
    out.truncate(MAX_FILES);
    out
}

/// `Film.srt`, `Film.vtt` or `Film.en.srt`, next to `Film.mkv`.
pub fn subtitles(video: &Path) -> Option<PathBuf> {
    let stem = video.file_stem()?.to_string_lossy().to_lowercase();
    let mut found: Vec<PathBuf> = std::fs::read_dir(video.parent()?)
        .ok()?
        .flatten()
        .map(|e| e.path())
        .filter(|p| {
            let name = p.file_name().unwrap_or_default().to_string_lossy().to_lowercase();
            let rest = name.strip_prefix(&stem).and_then(|r| r.strip_suffix(".srt").or(r.strip_suffix(".vtt")));
            // Nothing in between, or a short language code.
            rest.is_some_and(|r| r.is_empty() || (r.starts_with('.') && r.len() <= 8))
        })
        .collect();
    found.sort_by_key(|p| p.as_os_str().len());
    found.into_iter().next()
}

/// Browsers only read WebVTT, which is SRT with a title and dots in the times.
pub fn webvtt(raw: &[u8]) -> String {
    let text = match std::str::from_utf8(raw) {
        Ok(s) => s.trim_start_matches('\u{feff}').to_string(),
        // Old files are often Latin-1, where every byte is one character.
        Err(_) => raw.iter().map(|b| *b as char).collect(),
    };
    let text = text.replace("\r\n", "\n").replace('\r', "\n");
    if text.starts_with("WEBVTT") {
        return text;
    }
    let mut out = String::from("WEBVTT\n\n");
    for line in text.lines() {
        if line.contains("-->") {
            out += &line.replace(',', ".")
        } else {
            out += line
        }
        out.push('\n');
    }
    out
}

/// Series, season and episode, from names like `Show S01E02` or `Show 1x02`.
fn episode(title: &str) -> Option<(String, u32, u32)> {
    let t = title.to_lowercase();
    let mut at = 0;
    for word in t.split(' ') {
        let pair = word.strip_prefix('s').and_then(|w| w.split_once('e')).or_else(|| word.split_once('x'));
        if let Some((a, b)) = pair
            && let (Ok(season), Ok(number)) = (a.parse(), b.parse())
        {
            return Some((t[..at].trim().into(), season, number));
        }
        at += word.len() + 1;
    }
    None
}

/// The episode after this one. A film never leads on to anything.
pub fn next<'a>(videos: &'a [Video], id: &str) -> Option<&'a Video> {
    let (show, season, number) = episode(&videos.iter().find(|v| v.id == id)?.title)?;
    videos
        .iter()
        .filter_map(|v| Some((episode(&v.title)?, v)))
        .filter(|((s, a, b), _)| *s == show && (*a, *b) > (season, number))
        .min_by_key(|((_, a, b), _)| (*a, *b))
        .map(|(_, v)| v)
}

pub fn photos(dir: Option<&Path>) -> Vec<PathBuf> {
    dir.map(|d| files(d, PHOTO)).unwrap_or_default()
}

fn files(root: &Path, ext: &[&str]) -> Vec<PathBuf> {
    let mut out = vec![];
    let mut todo = vec![(root.to_path_buf(), 0)];
    while let Some((dir, depth)) = todo.pop() {
        let Ok(rd) = std::fs::read_dir(&dir) else { continue };
        for e in rd.flatten() {
            let (path, Ok(kind)) = (e.path(), e.file_type()) else { continue };
            if e.file_name().to_string_lossy().starts_with('.') {
                continue;
            }
            // Symlinks are left alone, so a loop can't trap the scan.
            if kind.is_dir() && depth < 4 {
                todo.push((path, depth + 1));
            } else if kind.is_file()
                && path.extension().is_some_and(|x| ext.contains(&x.to_string_lossy().to_lowercase().as_str()))
            {
                out.push(path);
                if out.len() >= MAX_FILES {
                    return out;
                }
            }
        }
    }
    out.sort();
    out
}

/// Stable across restarts, and says nothing about where the file is (FNV-1a).
fn id(p: &Path) -> String {
    format!("{:016x}", hash(&p.to_string_lossy()))
}

pub fn hash(s: &str) -> u64 {
    s.bytes().fold(0xcbf29ce484222325u64, |h, b| (h ^ b as u64).wrapping_mul(0x100000001b3))
}

/// `Some.Movie.2019.1080p.x264` reads better as `Some Movie 2019`.
fn title(p: &Path) -> String {
    let stem = p.file_stem().unwrap_or_default().to_string_lossy().replace(['.', '_'], " ");
    let junk = [
        "2160p", "1080p", "720p", "480p", "x264", "x265", "h264", "h265", "bluray", "webrip", "web-dl", "hdrip",
        "brrip",
    ];
    let keep: Vec<&str> = stem
        .split_whitespace()
        .take_while(|w| !junk.contains(&w.to_lowercase().trim_matches(['[', ']', '(', ')'])))
        .collect();
    if keep.is_empty() { stem } else { keep.join(" ") }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn tidies_titles() {
        assert_eq!(title(Path::new("/x/Some.Movie.2019.1080p.x264-GRP.mkv")), "Some Movie 2019");
        assert_eq!(title(Path::new("/x/goa trip_day 2.mp4")), "goa trip day 2");
        assert_eq!(title(Path::new("/x/1080p.mp4")), "1080p");
    }

    #[test]
    fn finds_nested_videos_and_skips_the_rest() {
        let d = std::env::temp_dir().join(format!("sofa-{}", crate::config::token()));
        std::fs::create_dir_all(d.join("a/b")).unwrap();
        for f in ["one.mp4", "a/b/two.MKV", "a/notes.txt", ".hidden.mp4"] {
            std::fs::write(d.join(f), "x").unwrap();
        }
        let v = videos(&[d.clone(), d.clone()], &HashMap::new());
        assert_eq!(v.iter().map(|v| v.title.as_str()).collect::<Vec<_>>(), ["one", "two"]);
        std::fs::remove_dir_all(d).unwrap();
    }

    #[test]
    fn next_episode() {
        let v =
            |t: &str| Video { id: t.into(), title: t.into(), path: PathBuf::new(), at: 0.0, length: 0.0, subs: false };
        let all: Vec<Video> =
            ["Dark S01E10", "Dark S01E02 Lies", "Dark S02E01", "Other S01E03", "Dark S01E01", "Heat 1995"]
                .map(v)
                .into();
        let next = |id: &str| next(&all, id).map(|v| v.title.as_str());
        assert_eq!(next("Dark S01E01"), Some("Dark S01E02 Lies"));
        assert_eq!(next("Dark S01E02 Lies"), Some("Dark S01E10"));
        assert_eq!(next("Dark S01E10"), Some("Dark S02E01"));
        assert_eq!(next("Dark S02E01"), None);
        assert_eq!(next("Heat 1995"), None);
        assert_eq!(episode("Friends 2x05 The One"), Some(("friends".into(), 2, 5)));
        assert_eq!(episode("Fast x"), None);
    }

    #[test]
    fn srt_becomes_webvtt() {
        let v = webvtt(b"\xef\xbb\xbf1\r\n00:00:01,500 --> 00:00:02,000\r\nHello, you\r\n");
        assert_eq!(v, "WEBVTT\n\n1\n00:00:01.500 --> 00:00:02.000\nHello, you\n");
        assert!(webvtt(b"caf\xe9").contains("caf\u{e9}"));
        assert_eq!(webvtt(b"WEBVTT\n\nx"), "WEBVTT\n\nx");
    }
}
