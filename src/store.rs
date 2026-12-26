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

/// Free to play and share, and every one can be played alone.
const FREE: &[Free] = &[
    free(
        "SuperTuxKart",
        "Racing, 1+ players",
        "SuperTuxKart.SuperTuxKart",
        "net.supertuxkart.SuperTuxKart",
        "supertuxkart",
    ),
    free("SuperTux", "Platformer, 1+ players", "SuperTux.SuperTux", "org.supertuxproject.SuperTux", ""),
    free("Xonotic", "Shooter, 1+ players", "Xonotic.Xonotic", "org.xonotic.Xonotic", "xonotic"),
    free("Hedgewars", "Artillery, 1+ players", "Hedgewars.Hedgewars", "org.hedgewars.Hedgewars", "hedgewars"),
    free("Speed Dreams", "Racing, 1+ players", "", "org.speed_dreams.SpeedDreams", ""),
    free("0 A.D.", "Strategy, 1+ players", "WildfireGames.0AD", "com.play0ad.zeroad", "0-ad"),
    free("OpenTTD", "Simulation, 1+ players", "OpenTTD.OpenTTD", "org.openttd.OpenTTD", "openttd"),
    free("Warzone 2100", "Strategy, 1+ players", "Warzone2100Project.Warzone2100", "net.wz2100.wz2100", "warzone-2100"),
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
    let p = plain(program);
    FREE.iter().any(|f| p.strip_prefix(&f.id()).is_some_and(|rest| rest.chars().all(|c| c.is_ascii_digit())))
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

/// Downloads and installs it, which can take minutes.
pub fn install(f: &Free) -> Result<(), String> {
    let program = library().ok_or("There is nothing on this computer to download it with")?;
    let run = |args: &[&str]| {
        let mut c = Command::new(&program);
        c.args(args).stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::piped());
        #[cfg(windows)]
        std::os::windows::process::CommandExt::creation_flags(&mut c, 0x0800_0000);
        c.output()
    };
    let done = if cfg!(windows) {
        let quiet =
            ["--silent", "--accept-package-agreements", "--accept-source-agreements", "--disable-interactivity"];
        run(&[&["install", "--id", f.here(), "--exact", "--source", "winget"], &quiet[..]].concat())
    } else if cfg!(target_os = "macos") {
        run(&["install", "--cask", f.here()])
    } else {
        // Only for this user, which needs no password.
        let from = "https://dl.flathub.org/repo/flathub.flatpakrepo";
        let _ = run(&["remote-add", "--user", "--if-not-exists", "flathub", from]);
        run(&["install", "--user", "--noninteractive", "flathub", f.here()])
    };
    match done {
        Ok(o) if o.status.success() => Ok(()),
        Ok(o) => {
            eprintln!("games: {} ended with {}. {}", f.name, o.status, String::from_utf8_lossy(&o.stderr).trim());
            Err(format!("{} didn't download", f.name))
        }
        Err(e) => {
            eprintln!("games: {}: {e}", program.display());
            Err(format!("{} didn't download", f.name))
        }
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
    fn picks_a_picture_that_fits() {
        let s = |w: &str, u: &str| json!({"width": w, "src": u});
        let p = json!({"screenshots": [{"sizes": [s("624", "a"), s("1504", "b"), s("3840", "c")]}]});
        assert_eq!(screenshot(&p).as_deref(), Some("b"));
        assert_eq!(screenshot(&json!({})), None);
    }
}
