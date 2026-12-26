//! Settings, kept in one TOML file that is safe to edit by hand.
use anyhow::{Context, Result};
use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};

/// How the d-pad behaves inside an app.
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Default)]
#[serde(rename_all = "lowercase")]
pub enum Nav {
    /// Send plain arrow keys. For sites already built for a TV.
    Keys,
    /// Move a focus ring between links and buttons. For ordinary websites.
    #[default]
    Spatial,
}

/// How the home screen is laid out.
#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Default)]
#[serde(rename_all = "lowercase")]
pub enum Look {
    /// Rows of wide tiles, like a TV box.
    #[default]
    Tv,
    /// One shelf at a time in front of a full picture, like a games console.
    Console,
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct App {
    pub id: String,
    pub name: String,
    pub url: String,
    #[serde(default = "default_color")]
    pub color: String,
    #[serde(default)]
    pub nav: Nav,
    /// Introduce the browser as a TV, which YouTube's TV interface needs.
    #[serde(default)]
    pub tv: bool,
}

fn default_color() -> String {
    "#2a2926".into()
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(default)]
pub struct Config {
    /// What the TV calls you.
    pub name: String,
    pub accent: String,
    pub port: u16,
    /// 0.0.0.0 lets phones connect. 127.0.0.1 keeps Sofa to this computer.
    pub listen: std::net::IpAddr,
    /// Minutes on the home screen before the clock and photos take over. 0 is never.
    pub idle_minutes: u32,
    pub browser: Option<PathBuf>,
    pub browser_args: Vec<String>,
    /// Let phone apps on this network find the TV with their Cast button.
    pub cast: bool,
    /// Tells this TV apart from others. Phones remember it.
    pub device_id: String,
    pub media_dirs: Vec<PathBuf>,
    pub photo_dir: Option<PathBuf>,
    /// Address or file of an M3U channel list, for live TV.
    pub channels: String,
    /// Show what is new on streaming, from TVmaze.
    pub shows: bool,
    /// Soft clicks on the TV when moving around.
    pub sounds: bool,
    pub look: Look,
    /// Installed games the owner took off the home screen.
    pub hidden_games: Vec<String>,
    pub autostart: crate::autostart::Autostart,
    /// A phone has connected as host before, so the TV can stop asking for one.
    pub paired: bool,
    pub host_token: String,
    pub guest_token: String,
    /// Where the weather is for. Tables have to come last in this file.
    pub place: crate::weather::Place,
    pub apps: Vec<App>,
    /// Games the owner added, for what isn't found by itself.
    pub games: Vec<crate::installed::Picked>,
}

impl Default for Config {
    fn default() -> Self {
        let app = |id: &str, name: &str, url: &str, color: &str, nav, tv| App {
            id: id.into(),
            name: name.into(),
            url: url.into(),
            color: color.into(),
            nav,
            tv,
        };
        use Nav::*;
        Self {
            name: String::new(),
            accent: "#e9a23b".into(),
            port: 4040,
            listen: std::net::Ipv4Addr::UNSPECIFIED.into(),
            idle_minutes: 5,
            browser: None,
            browser_args: vec![],
            cast: true,
            device_id: token(),
            media_dirs: dirs::video_dir().into_iter().collect(),
            photo_dir: None,
            channels: String::new(),
            shows: true,
            sounds: true,
            look: Look::Tv,
            hidden_games: vec![],
            autostart: Default::default(),
            paired: false,
            host_token: token(),
            guest_token: token(),
            place: Default::default(),
            apps: vec![
                app("youtube", "YouTube", "https://www.youtube.com/tv", "#c4302b", Keys, true),
                app("netflix", "Netflix", "https://www.netflix.com/browse", "#7d0f14", Spatial, false),
                app("prime", "Prime Video", "https://www.primevideo.com", "#17618f", Spatial, false),
                app("hotstar", "JioHotstar", "https://www.hotstar.com/in", "#123a6b", Spatial, false),
                app("spotify", "Spotify", "https://open.spotify.com", "#1b7a40", Spatial, false),
                app("twitch", "Twitch", "https://www.twitch.tv", "#54427f", Spatial, false),
            ],
            games: vec![],
        }
    }
}

pub fn token() -> String {
    let mut b = [0u8; 16];
    getrandom::fill(&mut b).expect("the system has no random source");
    b.iter().map(|x| format!("{x:02x}")).collect()
}

/// `SOFA_HOME` moves everything, which keeps tests away from real settings.
pub fn home() -> PathBuf {
    match std::env::var_os("SOFA_HOME") {
        Some(p) => p.into(),
        None => dirs::config_dir().unwrap_or_else(|| ".".into()).join("sofa"),
    }
}

pub fn load(dir: &Path) -> Result<Config> {
    let path = dir.join("config.toml");
    let cfg = match std::fs::read_to_string(&path) {
        Ok(s) => {
            let mut c: Config = toml::from_str(&s).with_context(|| format!("can't read {}", path.display()))?;
            // An emptied token must never mean "anyone may connect".
            if c.host_token.len() < 16 {
                c.host_token = token();
            }
            if c.device_id.len() != 32 || !c.device_id.is_ascii() {
                c.device_id = token();
            }
            if c.guest_token.len() < 16 || c.guest_token == c.host_token {
                c.guest_token = token();
            }
            c
        }
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Config::default(),
        Err(e) => return Err(e).with_context(|| format!("can't open {}", path.display())),
    };
    save(dir, &cfg)?;
    Ok(cfg)
}

pub fn save(dir: &Path, cfg: &Config) -> Result<()> {
    write_private(&dir.join("config.toml"), toml::to_string_pretty(cfg)?.as_bytes())
}

/// Write to a temporary file first, so a power cut can't leave half a file.
pub fn write_private(path: &Path, data: &[u8]) -> Result<()> {
    use std::io::Write;
    if let Some(d) = path.parent() {
        std::fs::create_dir_all(d)?;
    }
    let tmp = path.with_extension("tmp");
    let mut o = std::fs::OpenOptions::new();
    o.write(true).create(true).truncate(true);
    #[cfg(unix)]
    std::os::unix::fs::OpenOptionsExt::mode(&mut o, 0o600);
    let mut f = o.open(&tmp)?;
    f.write_all(data)?;
    f.sync_all()?;
    drop(f);
    std::fs::rename(&tmp, path)?;
    Ok(())
}

/// Only web pages may be opened, never `file:` or `javascript:`.
pub fn web_url(s: &str) -> Option<String> {
    let s = s.trim();
    let s = if s.contains("://") { s.to_string() } else { format!("https://{s}") };
    let uri: axum::http::Uri = s.parse().ok()?;
    let ok = matches!(uri.scheme_str(), Some("http" | "https"))
        && uri.host().is_some_and(|h| h.contains('.') || h == "localhost");
    ok.then_some(s)
}

pub fn is_color(s: &str) -> bool {
    s.len() == 7 && s.starts_with('#') && s[1..].bytes().all(|b| b.is_ascii_hexdigit())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_web_urls_open() {
        assert_eq!(web_url("example.com/a").as_deref(), Some("https://example.com/a"));
        assert!(web_url("http://192.168.1.4:8096").is_some());
        for bad in [
            "file:///etc/passwd",
            "javascript:alert(1)",
            "javascript://x.y/%0aalert(1)",
            "chrome://settings",
            "",
            "hello",
        ] {
            assert!(web_url(bad).is_none(), "{bad}");
        }
    }

    #[test]
    fn blank_tokens_are_replaced() {
        let d = std::env::temp_dir().join(format!("sofa-{}", token()));
        std::fs::create_dir_all(&d).unwrap();
        std::fs::write(d.join("config.toml"), "host_token = ''\nguest_token = ''\nname = 'S'").unwrap();
        let c = load(&d).unwrap();
        assert!(c.host_token.len() == 32 && c.guest_token.len() == 32 && c.host_token != c.guest_token);
        assert_eq!(load(&d).unwrap().host_token, c.host_token, "kept across restarts");
        assert_eq!(c.name, "S");
        std::fs::remove_dir_all(d).unwrap();
    }
}
