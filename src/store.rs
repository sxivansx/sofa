//! Free games to download. Each system's own library does the work: winget on
//! Windows, Flathub on Linux and Homebrew on a Mac. They check what they download.
use crate::installed::plain;
use serde::Serialize;
use serde_json::Value;
use std::path::PathBuf;
use std::process::{Command, Stdio};

pub struct Free {
    pub name: &'static str,
    kind: &'static str,
    winget: &'static str,
    /// Also where the pictures come from.
    flathub: &'static str,
    brew: &'static str,
}

const fn free(
    name: &'static str,
    kind: &'static str,
    winget: &'static str,
    flathub: &'static str,
    brew: &'static str,
) -> Free {
    Free { name, kind, winget, flathub, brew }
}

/// Free to play and share, and every one can be played alone. Homebrew has turned
/// some of them off, so those have no name for the Mac.
const FREE: &[Free] = &[
    free(
        "SuperTuxKart",
        "Racing, 1+ players",
        "SuperTuxKart.SuperTuxKart",
        "net.supertuxkart.SuperTuxKart",
        "supertuxkart",
    ),
    free("SuperTux", "Platformer, 1+ players", "SuperTux.SuperTux", "org.supertuxproject.SuperTux", ""),
    free("Xonotic", "Shooter, 1+ players", "Xonotic.Xonotic", "org.xonotic.Xonotic", ""),
    free("Hedgewars", "Artillery, 1+ players", "Hedgewars.Hedgewars", "org.hedgewars.Hedgewars", ""),
    free("Speed Dreams", "Racing, 1+ players", "", "org.speed_dreams.SpeedDreams", ""),
    free("0 A.D.", "Strategy, 1+ players", "WildfireGames.0AD", "com.play0ad.zeroad", "0-ad"),
    free("OpenTTD", "Simulation, 1+ players", "OpenTTD.OpenTTD", "org.openttd.OpenTTD", "openttd"),
    free("Warzone 2100", "Strategy, 1+ players", "Warzone2100Project.Warzone2100", "net.wz2100.wz2100", ""),
    free("Battle for Wesnoth", "Strategy, 1+ players", "", "org.wesnoth.Wesnoth", "the-battle-for-wesnoth"),
];

/// One of them, as the pages see it.
#[derive(Clone, Debug, PartialEq, Serialize)]
pub struct Offer {
    pub id: String,
    pub name: &'static str,
    pub kind: &'static str,
    pub art: bool,
    /// Being downloaded, or waiting for its turn.
    pub busy: bool,
}

impl Free {
    /// What this system's library calls it, or nothing.
    fn here(&self) -> &'static str {
        if cfg!(windows) {
            self.winget
        } else if cfg!(target_os = "macos") {
            self.brew
        } else {
            self.flathub
        }
    }

    pub fn id(&self) -> String {
        plain(self.name)
    }

    pub fn picture(&self) -> PathBuf {
        crate::config::home().join("cache/free").join(format!("{}.jpg", self.id()))
    }
}

/// "OpenTTD 16.0" in a Start menu is OpenTTD, but "SuperTuxKart" isn't SuperTux.
pub fn is_free(program: &str) -> bool {
    FREE.iter().any(|f| is(&f.id(), program))
}

pub fn is(id: &str, program: &str) -> bool {
    plain(program).strip_prefix(id).is_some_and(|rest| rest.chars().all(|c| c.is_ascii_digit()))
}

pub fn find(id: &str) -> Option<&'static Free> {
    FREE.iter().find(|f| f.id() == id && !f.here().is_empty())
}

/// What there is to get, without what is here already.
pub fn offers<'a>(have: &[crate::installed::Game], busy: impl Iterator<Item = &'a String>) -> Vec<Offer> {
    if library().is_none() {
        return vec![];
    }
    let busy: Vec<&String> = busy.collect();
    let have: Vec<String> = have.iter().map(|g| plain(&g.name)).collect();
    let owned =
        |f: &Free| have.iter().any(|h| h.strip_prefix(&f.id()).is_some_and(|r| r.chars().all(|c| c.is_ascii_digit())));
    let offer = |f: &Free| Offer {
        id: f.id(),
        name: f.name,
        kind: f.kind,
        art: f.picture().is_file(),
        busy: busy.iter().any(|b| **b == f.id()),
    };
    FREE.iter().filter(|f| !f.here().is_empty() && !owned(f)).map(offer).collect()
}

/// The program that installs things here, if there is one.
fn library() -> Option<PathBuf> {
    if std::env::var_os("SOFA_GAMES").is_some() {
        return Some("test".into());
    }
    let places: Vec<PathBuf> = if cfg!(windows) {
        let apps = dirs::data_local_dir()?.join("Microsoft/WindowsApps/winget.exe");
        let path = std::env::var_os("PATH").unwrap_or_default();
        std::iter::once(apps).chain(std::env::split_paths(&path).map(|p| p.join("winget.exe"))).collect()
    } else if cfg!(target_os = "macos") {
        vec!["/opt/homebrew/bin/brew".into(), "/usr/local/bin/brew".into()]
    } else {
        vec!["/usr/bin/flatpak".into(), "/usr/local/bin/flatpak".into()]
    };
    // The one in WindowsApps is a link that only opens, so it can't be asked much.
    places.into_iter().find(|p| p.symlink_metadata().is_ok())
}

/// Downloads and installs it, which can take minutes, and says how far it is.
pub fn install(f: &Free, far: impl Fn(u8) + Sync) -> Result<(), String> {
    let program = library().ok_or("There is nothing on this computer to download it with")?;
    let run = |args: &[&str]| -> std::io::Result<bool> {
        let mut c = Command::new(&program);
        c.args(args).stdin(Stdio::null()).stdout(Stdio::piped()).stderr(Stdio::null());
        #[cfg(windows)]
        std::os::windows::process::CommandExt::creation_flags(&mut c, 0x0800_0000);
        let mut child = c.spawn()?;
        let done = std::sync::atomic::AtomicBool::new(false);
        std::thread::scope(|s| {
            if cfg!(target_os = "macos") {
                s.spawn(|| watch_brew(f.here(), &far_only_up(&far), &done));
                let _ = child.stdout.take().map(|mut o| std::io::copy(&mut o, &mut std::io::sink()));
            } else if let Some(out) = child.stdout.take() {
                follow(out, &far_only_up(&far));
            }
            let status = child.wait();
            done.store(true, std::sync::atomic::Ordering::Relaxed);
            let status = status?;
            if !status.success() {
                eprintln!("games: {} ended with {status}", f.name);
            }
            Ok(status.success())
        })
    };
    let ok = if cfg!(windows) {
        let quiet =
            ["--silent", "--accept-package-agreements", "--accept-source-agreements", "--disable-interactivity"];
        run(&[&["install", "--id", f.here(), "--exact", "--source", "winget"], &quiet[..]].concat())
    } else if cfg!(target_os = "macos") {
        run(&["install", "--cask", f.here()])
    } else {
        // Only for this user, which needs no password.
        let from = "https://dl.flathub.org/repo/flathub.flatpakrepo";
        let _ = run(&["remote-add", "--user", "--if-not-exists", "flathub", from]);
        run(&["install", "--user", "--assumeyes", "flathub", f.here()])
    };
    if ok.unwrap_or(false) { Ok(()) } else { Err(format!("{} didn't download", f.name)) }
}

/// A bar that runs backwards looks broken, and one download can be several files.
fn far_only_up(far: &(impl Fn(u8) + Sync)) -> impl Fn(u8) + Sync + '_ {
    let last = std::sync::atomic::AtomicU8::new(0);
    move |n| {
        if last.fetch_max(n, std::sync::atomic::Ordering::Relaxed) < n {
            far(n);
        }
    }
}

/// Reads the progress that winget and Flatpak draw as text.
fn follow(mut out: impl std::io::Read, far: &impl Fn(u8)) {
    let (mut buf, mut line) = ([0u8; 4096], vec![]);
    while let Ok(n) = out.read(&mut buf) {
        if n == 0 {
            break;
        }
        // They redraw one line over and over, so any of these ends a drawing.
        for &b in &buf[..n] {
            if !matches!(b, b'\r' | b'\n' | 8 | 27) {
                line.push(b);
                continue;
            }
            if let Some(p) = percent(&String::from_utf8_lossy(&line)) {
                far(p);
            }
            line.clear();
        }
        line.truncate(4096);
    }
}

/// How far "34%" or "12.5 MB / 50 MB" is.
fn percent(line: &str) -> Option<u8> {
    let words: Vec<&str> = line.split_whitespace().collect();
    if let Some(p) = words.iter().rev().find_map(|w| w.strip_suffix('%')?.parse::<f64>().ok()) {
        return Some(p.clamp(0.0, 100.0) as u8);
    }
    let size = |n: &str, unit: &str| {
        let k = ["B", "KB", "MB", "GB"].iter().position(|u| *u == unit)?;
        Some(n.replace(',', ".").parse::<f64>().ok()? * 1024f64.powi(k as i32))
    };
    words.windows(5).rev().find_map(|w| {
        let (a, b) = (size(w[0], w[1])?, size(w[3], w[4])?);
        (w[2] == "/" && b > 0.0).then(|| (a / b * 100.0).clamp(0.0, 100.0) as u8)
    })
}

/// Homebrew says nothing on the way, so watch the file it is filling.
fn watch_brew(cask: &str, far: &impl Fn(u8), done: &std::sync::atomic::AtomicBool) {
    let about = crate::live::get(&format!("https://formulae.brew.sh/api/cask/{cask}.json"), 1 << 20);
    let about: Value = about.and_then(|a| serde_json::from_str(&a).ok()).unwrap_or_default();
    // An Intel Mac can get a different file, and then there is no bar.
    let Some(url) = about["url"].as_str() else { return };
    let agent: ureq::Agent =
        ureq::Agent::config_builder().timeout_global(Some(std::time::Duration::from_secs(20))).build().into();
    // Not every site answers when asked for the size alone. The rest is never read.
    let size = agent.get(url).call().ok().and_then(|r| {
        let n = r.headers().get("content-length")?.to_str().ok()?;
        n.parse::<u64>().ok().filter(|n| *n > 0)
    });
    let (Some(size), Some(home)) = (size, dirs::home_dir()) else { return };
    let end = format!("--{}.incomplete", url.rsplit('/').next().unwrap_or(url));
    let folder = home.join("Library/Caches/Homebrew/downloads");
    while !done.load(std::sync::atomic::Ordering::Relaxed) {
        let files = std::fs::read_dir(&folder).into_iter().flatten().flatten();
        if let Some(f) = files.into_iter().find(|f| f.file_name().to_string_lossy().ends_with(&end)) {
            far((f.metadata().map_or(0, |m| m.len()) * 100 / size).min(100) as u8);
        }
        std::thread::sleep(std::time::Duration::from_millis(700));
    }
}

/// A picture of each, from its page on Flathub. True if there is a new one.
pub fn pictures() -> bool {
    let site = std::env::var("SOFA_SHOP").unwrap_or_else(|_| "https://flathub.org".into());
    let mut new = false;
    for f in FREE.iter().filter(|f| !f.here().is_empty() && !f.picture().is_file()) {
        let page = crate::live::get(&format!("{site}/api/v2/appstream/{}", f.flathub), 2 << 20);
        let page: Option<Value> = page.and_then(|p| serde_json::from_str(&p).ok());
        if let Some(url) = page.and_then(|p| screenshot(&p)) {
            new |= crate::shows::save(&url, &f.picture()).is_some();
        }
    }
    new
}

/// The first picture, at the biggest size that isn't more than a TV needs.
fn screenshot(page: &Value) -> Option<String> {
    let size = |s: &Value| {
        let w = &s["width"];
        w.as_u64().or_else(|| w.as_str()?.parse().ok()).unwrap_or(0)
    };
    let sizes = page["screenshots"][0]["sizes"].as_array()?;
    let best = sizes.iter().filter(|s| size(s) <= 1920).max_by_key(|s| size(s))?;
    best["src"].as_str().map(Into::into)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn knows_its_own_games() {
        assert!(is_free("OpenTTD 16.0") && is_free("0 A.D.") && is_free("SuperTux"));
        assert!(!is_free("SuperTuxKart Editor") && !is_free("Notepad"));
        let ids: std::collections::HashSet<_> = FREE.iter().map(Free::id).collect();
        assert_eq!(ids.len(), FREE.len());
        assert!(find("../../etc").is_none());
    }

    #[test]
    fn reads_how_far_it_is() {
        assert_eq!(percent("  ██████▒▒▒▒  12.5 MB / 50.0 MB"), Some(25));
        assert_eq!(percent("  ███  1024 KB / 2.00 MB"), Some(50));
        assert_eq!(percent("Installing 1/2… ████ 34%  1.2 MB/s"), Some(34));
        assert_eq!(percent("Found SuperTux [SuperTux.SuperTux] Version 0.7.0"), None);
        let seen = std::sync::Mutex::new(vec![]);
        let far = |n| seen.lock().unwrap().push(n);
        follow(&b"10%\r50%\r20%\r90%\nDone\n"[..], &far_only_up(&far));
        assert_eq!(*seen.lock().unwrap(), [10, 50, 90]);
    }

    #[test]
    fn picks_a_picture_that_fits() {
        let s = |w: &str, u: &str| json!({"width": w, "src": u});
        let p = json!({"screenshots": [{"sizes": [s("624", "a"), s("1504", "b"), s("3840", "c")]}]});
        assert_eq!(screenshot(&p).as_deref(), Some("b"));
        assert_eq!(screenshot(&json!({})), None);
    }
}
