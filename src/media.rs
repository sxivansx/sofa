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
}

pub fn videos(dirs: &[PathBuf], resume: &HashMap<String, (f64, f64)>) -> Vec<Video> {
    let mut out: Vec<Video> = dirs
        .iter()
        .flat_map(|d| files(d, VIDEO))
        .map(|path| {
            let id = id(&path);
            let (at, length) = resume.get(&id).copied().unwrap_or_default();
            Video { title: title(&path), id, path, at, length }
        })
        .collect();
    out.sort_by_key(|v| v.title.to_lowercase());
    out.dedup_by(|a, b| a.id == b.id);
    out.truncate(MAX_FILES);
    out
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
    let h = p.to_string_lossy().bytes().fold(0xcbf29ce484222325u64, |h, b| (h ^ b as u64).wrapping_mul(0x100000001b3));
    format!("{h:016x}")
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
        let d = std::env::temp_dir().join(format!("adda-{}", crate::config::token()));
        std::fs::create_dir_all(d.join("a/b")).unwrap();
        for f in ["one.mp4", "a/b/two.MKV", "a/notes.txt", ".hidden.mp4"] {
            std::fs::write(d.join(f), "x").unwrap();
        }
        let v = videos(&[d.clone(), d.clone()], &HashMap::new());
        assert_eq!(v.iter().map(|v| v.title.as_str()).collect::<Vec<_>>(), ["one", "two"]);
        std::fs::remove_dir_all(d).unwrap();
    }
}
