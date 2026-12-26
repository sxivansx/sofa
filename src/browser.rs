//! Finds a Chromium browser, opens it full screen and drives it.
use crate::cdp::Cdp;
use crate::config::{App, Nav};
use crate::hub::Hub;
use anyhow::{Context, Result, bail};
use serde_json::{Value, json};
use std::path::{Path, PathBuf};
use std::process::Stdio;
use std::sync::Arc;
use std::time::Duration;
use tokio::process::{Child, Command};
use tokio::sync::mpsc;

/// YouTube serves its TV interface only to browsers that say they are a TV.
const TV_AGENT: &str = "Mozilla/5.0 (PS4; Leanback Shell) Cobalt/26.lts.0-qa; compatible; Sofa/0.1";
/// Draws a message on somebody else's page, without needing any of its styles.
const NOTE: &str = "(text) => {
  const old = document.getElementById('__sofa_note'); if (old) old.remove();
  const d = document.createElement('div');
  d.id = '__sofa_note'; d.textContent = text;
  d.style.cssText = 'all:initial;position:fixed;z-index:2147483647;top:4vh;left:50%;transform:translateX(-50%);max-width:70vw;'
    + 'background:#f2f0ea;color:#121211;padding:1.6vh 2.4vh;border-radius:1vh;font:500 3vh system-ui,sans-serif';
  document.documentElement.append(d);
  setTimeout(() => d.remove(), 7000);
}";
const INJECT: &str = include_str!("inject.js");
const SOUND: &str = include_str!("sound.js");
/// The only thing a page can call. All it can do is press a button on the remote.
const PAD: &str = "__sofaPad";
/// And this one says which typing field is in use.
const FIELDS: &str = "__sofaFields";

#[derive(Debug)]
pub enum Cmd {
    /// Show Sofa's own screen, wherever the browser is now.
    Home,
    Open(App),
    /// Get out of the way of a game.
    Aside,
    /// Something else is about to open in front of Sofa.
    Behind,
    Key(Key),
    Text(String),
    Backspace,
    /// To the next typing field or the one before, or press Enter for 0.
    Field(i32),
    Move(f64, f64),
    Click,
    Scroll(f64),
    /// Click here, as a share of the width and height.
    Tap(f64, f64),
    /// A picture of what is on the TV, as JPEG.
    Shot(tokio::sync::oneshot::Sender<Vec<u8>>),
    /// How loud things play, out of 100, and whether they are muted.
    Volume(u8, bool),
    /// Say something on top of an app.
    Note(String),
    Quit,
}

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Key {
    Up,
    Down,
    Left,
    Right,
    Ok,
    Back,
    Play,
}

impl Key {
    pub fn parse(s: &str) -> Option<Self> {
        Some(match s {
            "up" => Self::Up,
            "down" => Self::Down,
            "left" => Self::Left,
            "right" => Self::Right,
            "ok" => Self::Ok,
            "back" => Self::Back,
            "play" => Self::Play,
            _ => return None,
        })
    }

    /// DOM key name, Windows key code, and the text it types.
    fn dom(self) -> (&'static str, u32, &'static str) {
        match self {
            Self::Up => ("ArrowUp", 38, ""),
            Self::Down => ("ArrowDown", 40, ""),
            Self::Left => ("ArrowLeft", 37, ""),
            Self::Right => ("ArrowRight", 39, ""),
            Self::Ok => ("Enter", 13, "\r"),
            Self::Back => ("Escape", 27, ""),
            Self::Play => (" ", 32, " "),
        }
    }
}

pub fn find(configured: Option<&Path>) -> Result<PathBuf> {
    if let Some(p) = configured {
        if p.exists() {
            return Ok(p.into());
        }
        bail!("the browser in config.toml doesn't exist: {}", p.display());
    }
    candidates()
        .into_iter()
        .find(|p| p.is_file())
        .context("Sofa needs Chrome, Edge, Brave or Chromium. Install one, then open Sofa again.")
}

#[cfg(target_os = "macos")]
fn candidates() -> Vec<PathBuf> {
    let names = ["Google Chrome", "Brave Browser", "Microsoft Edge", "Chromium", "Vivaldi"];
    let roots = [Some(PathBuf::from("/Applications")), dirs::home_dir().map(|h| h.join("Applications"))];
    roots.iter().flatten().flat_map(|r| names.map(|n| r.join(format!("{n}.app/Contents/MacOS/{n}")))).collect()
}

#[cfg(windows)]
fn candidates() -> Vec<PathBuf> {
    let apps = [
        r"Google\Chrome\Application\chrome.exe",
        r"Microsoft\Edge\Application\msedge.exe",
        r"BraveSoftware\Brave-Browser\Application\brave.exe",
        r"Chromium\Application\chrome.exe",
    ];
    ["ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA"]
        .iter()
        .filter_map(std::env::var_os)
        .flat_map(|r| apps.map(|a| PathBuf::from(&r).join(a)))
        .collect()
}

#[cfg(not(any(windows, target_os = "macos")))]
fn candidates() -> Vec<PathBuf> {
    let names = [
        "google-chrome-stable",
        "google-chrome",
        "brave-browser",
        "brave",
        "microsoft-edge-stable",
        "microsoft-edge",
        "chromium",
        "chromium-browser",
        "vivaldi-stable",
    ];
    let path = std::env::var_os("PATH").unwrap_or_default();
    let dirs: Vec<_> = std::env::split_paths(&path).collect();
    names.iter().flat_map(|n| dirs.iter().map(move |d| d.join(n))).collect()
}

/// Half size is plenty on a phone, and quick on an old computer.
async fn shot(cdp: &Cdp, session: &str) -> Result<Vec<u8>> {
    let ask = json!({"expression": "[innerWidth, innerHeight]", "returnByValue": true});
    let r = cdp.call(Some(session), "Runtime.evaluate", ask).await?;
    let size = &r["result"]["value"];
    let clip = json!({"x": 0, "y": 0, "width": size[0], "height": size[1], "scale": 0.5});
    let p = json!({"format": "jpeg", "quality": 55, "clip": clip, "optimizeForSpeed": true});
    let r = cdp.call(Some(session), "Page.captureScreenshot", p).await?;
    use base64::Engine;
    Ok(base64::engine::general_purpose::STANDARD.decode(r["data"].as_str().unwrap_or_default())?)
}

/// Linux can spend half a minute saving a crashed page to disk, and the browser
/// reports the crash only after that. Without the dump, it says so right away.
#[cfg(target_os = "linux")]
fn command(exe: &Path) -> Command {
    let mut cmd = Command::new("/bin/sh");
    cmd.args(["-c", "ulimit -c 0; exec \"$0\" \"$@\""]).arg(exe);
    cmd
}

#[cfg(not(target_os = "linux"))]
fn command(exe: &Path) -> Command {
    Command::new(exe)
}

struct Page {
    target: String,
    session: String,
}

struct Browser {
    cdp: Arc<Cdp>,
    child: Child,
    /// The main window, then any popups on top of it.
    pages: Vec<Page>,
    home: String,
    /// The app being shown, or `None` on Sofa's own screen.
    app: Option<App>,
    script: Option<String>,
    /// The volume script, which every app gets.
    sound_script: Option<String>,
    sound: (u8, bool),
    pointer: (f64, f64),
    /// The window is put away while a game is on.
    aside: bool,
    /// It may already have something in front of it, before being put away.
    behind: bool,
}

/// Keep a browser open until the user closes it. Crashes are restarted.
pub async fn run(hub: Arc<Hub>, mut rx: mpsc::Receiver<Cmd>, exe: PathBuf, headless: bool, on_tv: bool) -> Result<()> {
    let mut quick_failures = 0;
    loop {
        let started = std::time::Instant::now();
        let outcome = session(&hub, &mut rx, &exe, headless, on_tv).await;
        if matches!(outcome, Ok(true)) {
            return Ok(());
        }
        if let Err(e) = &outcome {
            eprintln!("browser: {e:#}");
        }
        quick_failures = if started.elapsed() < Duration::from_secs(20) { quick_failures + 1 } else { 0 };
        if quick_failures >= 4 {
            bail!("the browser keeps closing right after it opens");
        }
        hub.left_app();
        tokio::time::sleep(Duration::from_secs(1)).await;
    }
}

/// Returns true when the user closed the browser on purpose.
async fn session(
    hub: &Arc<Hub>,
    rx: &mut mpsc::Receiver<Cmd>,
    exe: &Path,
    headless: bool,
    on_tv: bool,
) -> Result<bool> {
    let (mut b, mut events) = Browser::launch(hub, exe, headless, on_tv).await?;
    loop {
        tokio::select! {
            ev = events.recv() => match ev {
                // A crashed page can't be reused reliably, so start the browser again.
                Some(ev) if ev["method"] == "Target.targetCrashed" => {
                    let _ = b.child.kill().await;
                    bail!("a page crashed");
                }
                Some(ev) if ev["method"] == "Runtime.bindingCalled" => {
                    let front = b.pages.last().is_some_and(|p| ev["sessionId"] == p.session);
                    let said = ev["params"]["payload"].as_str().filter(|_| b.app.is_some() && front);
                    match said {
                        Some(f) if ev["params"]["name"] == FIELDS => {
                            hub.field(serde_json::from_str(f).unwrap_or_default());
                        }
                        Some(k) => hub.controller(k.into()),
                        None => {}
                    }
                }
                Some(ev) => b.event(ev).await,
                None => break,
            },
            cmd = rx.recv() => match cmd {
                Some(cmd) if !matches!(cmd, Cmd::Quit) => if let Err(e) = b.handle(cmd, hub).await {
                    eprintln!("browser: {e:#}");
                },
                _ => {
                    // Closing properly lets the browser save its logins.
                    let _ = b.cdp.call(None, "Browser.close", json!({})).await;
                    let _ = tokio::time::timeout(Duration::from_secs(4), b.child.wait()).await;
                    return Ok(true);
                }
            },
        }
        if b.pages.is_empty() {
            break;
        }
    }
    let status = tokio::time::timeout(Duration::from_secs(3), b.child.wait()).await;
    Ok(match status {
        Ok(s) => s?.success(),
        // The last window is gone but the process stayed, which macOS does.
        Err(_) => {
            let _ = b.child.kill().await;
            b.pages.is_empty()
        }
    })
}

impl Browser {
    async fn launch(
        hub: &Hub,
        exe: &Path,
        headless: bool,
        on_tv: bool,
    ) -> Result<(Self, mpsc::UnboundedReceiver<Value>)> {
        let profile = hub.dir.join("browser");
        std::fs::create_dir_all(&profile)?;
        let port_file = profile.join("DevToolsActivePort");
        let _ = std::fs::remove_file(&port_file);
        let home = hub.tv_url();
        let mut cmd = command(exe);
        cmd.arg(format!("--user-data-dir={}", profile.display()))
            // Port 0 is a free port, on this computer only. Web pages can't connect
            // to it, because Chromium refuses any connection that names an origin.
            .args(["--remote-debugging-port=0", "--no-first-run", "--no-default-browser-check"])
            .args(["--autoplay-policy=no-user-gesture-required", "--hide-crash-restore-bubble", "--noerrdialogs"])
            .args(["--disable-features=Translate", "--disable-pinch", "--overscroll-history-navigation=0"])
            // Linux would otherwise ask for a keyring password that nobody can type here.
            .arg("--password-store=basic")
            .args(&hub.config().browser_args);
        if headless {
            cmd.args(["--headless=new", "--window-size=1920,1080", "--mute-audio"]).arg("about:blank");
        } else {
            // With two screens, the TV is the one that isn't the laptop's own.
            if let Some((x, y)) = crate::screens::place(on_tv) {
                cmd.arg(format!("--window-position={x},{y}"));
            }
            cmd.arg("--kiosk").arg("--app=about:blank");
        }
        let mut child = cmd
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .kill_on_drop(true)
            .spawn()
            .with_context(|| format!("can't start {}", exe.display()))?;

        let mut url = None;
        for _ in 0..300 {
            if let Some((port, path)) = std::fs::read_to_string(&port_file).ok().and_then(|s| {
                let (a, b) = s.trim().split_once('\n')?;
                Some((a.to_string(), b.to_string()))
            }) {
                url = Some(format!("ws://127.0.0.1:{port}{path}"));
                break;
            }
            if let Some(s) = child.try_wait()? {
                bail!("the browser stopped while starting ({s}). Is another Sofa open?");
            }
            tokio::time::sleep(Duration::from_millis(100)).await;
        }
        let (cdp, events) = Cdp::connect(&url.context("the browser took too long to start")?).await?;
        let mut b = Self {
            cdp: Arc::new(cdp),
            child,
            pages: vec![],
            home,
            app: None,
            script: None,
            sound_script: None,
            sound: hub.cast_volume(),
            pointer: (960.0, 540.0),
            aside: false,
            behind: false,
        };
        for _ in 0..50 {
            let t = b.cdp.call(None, "Target.getTargets", json!({})).await?;
            let page = t["targetInfos"].as_array().into_iter().flatten().find(|t| t["type"] == "page");
            if let Some(id) = page.and_then(|t| t["targetId"].as_str()) {
                b.attach(id).await?;
                break;
            }
            tokio::time::sleep(Duration::from_millis(100)).await;
        }
        if b.pages.is_empty() {
            bail!("the browser opened no window");
        }
        b.cdp.call(None, "Target.setDiscoverTargets", json!({"discover": true})).await?;
        b.go_home().await?;
        if !headless {
            b.fill_screen().await;
        }
        Ok((b, events))
    }

    /// `--kiosk` depends on the desktop agreeing, and a bare Linux session doesn't.
    /// Ask again, and failing that make the window as big as the screen.
    async fn fill_screen(&self) {
        const FILLS: &str = "innerWidth >= screen.width && innerHeight >= screen.height";
        let Some(page) = self.pages.first() else { return };
        let window = self.cdp.call(None, "Browser.getWindowForTarget", json!({"targetId": page.target})).await;
        let Ok(id) = window.map(|w| w["windowId"].clone()) else { return };
        let size = self.eval("[screen.width, screen.height]").await.unwrap_or_default();
        let tries = [
            json!({}),
            json!({"windowState": "fullscreen"}),
            json!({"windowState": "normal"}),
            json!({"left": 0, "top": 0, "width": size[0], "height": size[1]}),
        ];
        for bounds in tries {
            if bounds != json!({}) {
                let p = json!({"windowId": id, "bounds": bounds});
                let _ = self.cdp.call(None, "Browser.setWindowBounds", p).await;
            }
            // Desktops animate this, so give each try a moment.
            for _ in 0..15 {
                if self.eval(FILLS).await.is_ok_and(|v| v == true) {
                    return;
                }
                tokio::time::sleep(Duration::from_millis(100)).await;
            }
        }
        eprintln!("browser: couldn't fill the screen. On Linux, Sofa needs a desktop or window manager");
    }

    async fn attach(&mut self, target: &str) -> Result<()> {
        let r = self.cdp.call(None, "Target.attachToTarget", json!({"targetId": target, "flatten": true})).await?;
        let session = r["sessionId"].as_str().context("no session")?.to_string();
        self.cdp.call(Some(&session), "Page.enable", json!({})).await?;
        self.pages.push(Page { target: target.into(), session });
        if self.app.is_some() {
            // Signing in often happens in a window of its own.
            let _ = tokio::time::timeout(Duration::from_millis(1500), self.listen()).await;
        }
        Ok(())
    }

    async fn page(&self, method: &str, params: Value) -> Result<Value> {
        let session = self.pages.last().map(|p| p.session.as_str()).context("no page")?;
        self.cdp.call(Some(session), method, params).await
    }

    async fn eval(&self, js: &str) -> Result<Value> {
        let r = self
            .page("Runtime.evaluate", json!({"expression": js, "returnByValue": true, "userGesture": true}))
            .await?;
        Ok(r["result"]["value"].clone())
    }

    /// Call into inject.js, adding it first if this page doesn't have it yet.
    async fn helper(&self, call: &str) -> Result<Value> {
        let v = self.eval(&format!("window.__sofa ? __sofa.{call} : '__missing'")).await?;
        if v == "__missing" {
            self.eval(INJECT).await?;
            return self.eval(&format!("__sofa.{call}")).await;
        }
        Ok(v)
    }

    async fn event(&mut self, ev: Value) {
        let info = &ev["params"];
        match ev["method"].as_str() {
            Some("Target.targetCreated") => {
                let t = &info["targetInfo"];
                let ours = t["openerId"].as_str().is_some_and(|o| self.pages.iter().any(|p| p.target == o));
                if t["type"] == "page" && ours && self.pages.len() < 6 {
                    let id = t["targetId"].as_str().unwrap_or_default().to_string();
                    if self.attach(&id).await.is_ok()
                        && let Ok(w) = self.cdp.call(None, "Browser.getWindowForTarget", json!({"targetId": id})).await
                    {
                        let p = json!({"windowId": w["windowId"], "bounds": {"windowState": "fullscreen"}});
                        let _ = self.cdp.call(None, "Browser.setWindowBounds", p).await;
                    }
                }
            }
            // The new page has drawn itself, so it may have its own background back.
            Some("Page.domContentEventFired") => {
                let _ = self.page("Emulation.setDefaultBackgroundColorOverride", json!({})).await;
                if self.app.is_some() {
                    // A page that has just died never answers, and a busy one may take its time.
                    let _ = tokio::time::timeout(Duration::from_millis(800), self.set_sound(false)).await;
                    let _ = tokio::time::timeout(Duration::from_millis(800), self.listen()).await;
                }
            }
            Some("Target.targetDestroyed") => {
                self.pages.retain(|p| info["targetId"] != p.target);
            }
            _ => {}
        }
    }

    async fn close_popups(&mut self) {
        while self.pages.len() > 1 {
            if let Some(p) = self.pages.pop() {
                let _ = self.cdp.call(None, "Target.closeTarget", json!({"targetId": p.target})).await;
            }
        }
    }

    async fn go_home(&mut self) -> Result<()> {
        self.close_popups().await;
        self.set_agent(false).await?;
        for id in [self.script.take(), self.sound_script.take()].into_iter().flatten() {
            self.page("Page.removeScriptToEvaluateOnNewDocument", json!({"identifier": id})).await?;
        }
        self.app = None;
        self.stay_dark().await;
        self.navigate(&self.home.clone()).await
    }

    /// Hear about controllers and typing fields on this page. A new page forgets
    /// what the last one could call, and only taking it away first brings it back.
    async fn listen(&self) -> Result<()> {
        for name in [PAD, FIELDS] {
            self.page("Runtime.removeBinding", json!({"name": name})).await?;
            self.page("Runtime.addBinding", json!({"name": name})).await?;
        }
        self.eval(include_str!("gamepad.js")).await?;
        self.eval(include_str!("fields.js")).await.map(drop)
    }

    /// Makes this page as loud as the TV is set to, and shows the bar if `seen`.
    async fn set_sound(&self, seen: bool) -> Result<()> {
        let (level, mute) = self.sound;
        let call = match self.app {
            Some(_) => format!("__sofaSound({level},{mute},{seen})"),
            None => format!("__sofaSound.bar({level},{mute})"),
        };
        self.eval(&format!("{SOUND}\n{call}")).await.map(drop)
    }

    /// Between two pages a browser shows white, which no TV does.
    async fn stay_dark(&self) {
        let dark = json!({"color": {"r": 14, "g": 15, "b": 17, "a": 1}});
        let _ = self.page("Emulation.setDefaultBackgroundColorOverride", dark).await;
    }

    async fn set_agent(&self, tv: bool) -> Result<()> {
        // An empty agent puts the browser's own one back.
        let agent = if tv { TV_AGENT } else { "" };
        self.page("Emulation.setUserAgentOverride", json!({"userAgent": agent})).await.map(drop)
    }

    async fn navigate(&self, url: &str) -> Result<()> {
        // A page asking "leave this site?" would block the way, so answer yes.
        let nav = self.page("Page.navigate", json!({"url": url}));
        tokio::pin!(nav);
        let r = loop {
            tokio::select! {
                r = &mut nav => break r?,
                _ = tokio::time::sleep(Duration::from_millis(500)) => {
                    let _ = self.page("Page.handleJavaScriptDialog", json!({"accept": true})).await;
                }
            }
        };
        match r["errorText"].as_str() {
            Some(e) if e != "net::ERR_ABORTED" => bail!("can't open the page ({e})"),
            _ => Ok(()),
        }
    }

    async fn open(&mut self, app: App) -> Result<()> {
        self.close_popups().await;
        if self.app.is_none() {
            // The tile opens up and fills the screen, and the page loads behind that.
            let what = json!({"name": app.name, "url": app.url, "color": app.color});
            if self.eval(&format!("typeof splash === 'function' && splash({what})")).await.is_ok_and(|v| v == true) {
                tokio::time::sleep(Duration::from_millis(480)).await;
            }
        }
        self.stay_dark().await;
        self.set_agent(app.tv).await?;
        if app.nav == Nav::Spatial && self.script.is_none() {
            let r = self.page("Page.addScriptToEvaluateOnNewDocument", json!({"source": INJECT})).await?;
            self.script = r["identifier"].as_str().map(Into::into);
        }
        if self.sound_script.is_none() {
            let r = self.page("Page.addScriptToEvaluateOnNewDocument", json!({"source": SOUND})).await?;
            self.sound_script = r["identifier"].as_str().map(Into::into);
        }
        let url = app.url.clone();
        self.app = Some(app);
        self.navigate(&url).await?;
        // Back should stop at the app's first page, not walk into the last app.
        // Chromium refuses this for a moment while it swaps to the new site.
        for _ in 0..30 {
            if self.page("Page.resetNavigationHistory", json!({})).await.is_ok() {
                break;
            }
            tokio::time::sleep(Duration::from_millis(50)).await;
        }
        Ok(())
    }

    async fn window(&self, state: &str) -> Result<()> {
        let page = self.pages.first().context("no page")?;
        let w = self.cdp.call(None, "Browser.getWindowForTarget", json!({"targetId": page.target})).await?;
        let p = json!({"windowId": w["windowId"], "bounds": {"windowState": state}});
        self.cdp.call(None, "Browser.setWindowBounds", p).await.map(drop)
    }

    async fn come_back(&mut self) {
        (self.aside, self.behind) = (false, false);
        let _ = self.window("normal").await;
        let _ = self.window("fullscreen").await;
        let _ = self.page("Page.bringToFront", json!({})).await;
        if let Some(id) = self.child.id() {
            crate::screens::to_front(id);
        }
    }

    async fn handle(&mut self, cmd: Cmd, hub: &Hub) -> Result<()> {
        if self.behind && !self.aside && matches!(cmd, Cmd::Home | Cmd::Open(_)) {
            self.come_back().await;
        }
        if self.aside {
            match cmd {
                Cmd::Home | Cmd::Open(_) => self.come_back().await,
                Cmd::Shot(_) | Cmd::Volume(..) | Cmd::Quit => {}
                // Nobody can see what these would do.
                _ => return Ok(()),
            }
        }
        match cmd {
            Cmd::Quit => {}
            Cmd::Behind => self.behind = true,
            Cmd::Aside => {
                self.aside = true;
                // A full-screen window has to become an ordinary one first.
                self.window("normal").await?;
                self.window("minimized").await?;
            }
            Cmd::Home => {
                if self.app.is_some() || self.pages.len() > 1 {
                    self.go_home().await?;
                }
            }
            Cmd::Open(app) => {
                let name = app.name.clone();
                self.sound = hub.cast_volume();
                if let Err(e) = self.open(app).await {
                    self.go_home().await?;
                    hub.left_app();
                    hub.toast(&format!("{name} didn't open. Is the internet working?"));
                    return Err(e);
                }
            }
            Cmd::Key(k) => self.key(k, hub).await?,
            Cmd::Text(t) => {
                for c in t.chars() {
                    if c.is_ascii() && !c.is_control() {
                        // Real key presses, because TV pages listen for keys rather than text.
                        let s = c.to_string();
                        let vk = c.to_ascii_uppercase() as u32;
                        let vk = if c.is_ascii_alphanumeric() || c == ' ' { vk } else { 0 };
                        self.page(
                            "Input.dispatchKeyEvent",
                            json!({"type": "keyDown", "key": s, "text": s, "windowsVirtualKeyCode": vk}),
                        )
                        .await?;
                        self.page(
                            "Input.dispatchKeyEvent",
                            json!({"type": "keyUp", "key": s, "windowsVirtualKeyCode": vk}),
                        )
                        .await?;
                    } else if !c.is_control() {
                        self.page("Input.insertText", json!({"text": c.to_string()})).await?;
                    }
                }
            }
            Cmd::Field(0) => self.press_key(Key::Ok).await?,
            Cmd::Field(step) => {
                self.eval(&format!("window.__sofaField && __sofaField({step})")).await?;
            }
            Cmd::Backspace => self.press("Backspace", 8, "").await?,
            Cmd::Move(dx, dy) => {
                let (x, y) = (self.pointer.0 + dx, self.pointer.1 + dy);
                let size = self.helper(&format!("pointer({x:.0},{y:.0})")).await?;
                let (w, h) = (size[0].as_f64().unwrap_or(1920.0), size[1].as_f64().unwrap_or(1080.0));
                self.pointer = (x.clamp(0.0, w - 1.0), y.clamp(0.0, h - 1.0));
                self.mouse("mouseMoved", self.pointer, "none").await?;
            }
            Cmd::Click => self.click(self.pointer).await?,
            Cmd::Tap(x, y) => {
                let size = self.eval("[innerWidth, innerHeight]").await?;
                let (w, h) = (size[0].as_f64().unwrap_or(1920.0), size[1].as_f64().unwrap_or(1080.0));
                self.click((x * w, y * h)).await?;
            }
            Cmd::Shot(to) => {
                // Taken on the side, so a slow one never holds up the remote.
                let session = self.pages.last().map(|p| p.session.clone()).context("no page")?;
                let cdp = self.cdp.clone();
                tokio::spawn(async move {
                    if let Ok(Ok(jpeg)) = tokio::time::timeout(Duration::from_secs(4), shot(&cdp, &session)).await {
                        let _ = to.send(jpeg);
                    }
                });
            }
            Cmd::Volume(level, mute) => {
                self.sound = (level, mute);
                self.set_sound(true).await?;
            }
            Cmd::Note(text) => {
                if self.app.is_some() {
                    self.eval(&format!("({NOTE})({})", json!(text))).await?;
                }
            }
            Cmd::Scroll(dy) => {
                let (x, y) = self.pointer;
                let p = json!({"type": "mouseWheel", "x": x, "y": y, "deltaX": 0, "deltaY": dy});
                self.page("Input.dispatchMouseEvent", p).await?;
            }
        }
        Ok(())
    }

    async fn key(&mut self, k: Key, hub: &Hub) -> Result<()> {
        let Some(app) = &self.app else { return self.press_key(k).await };
        let spatial = app.nav == Nav::Spatial;
        match k {
            Key::Back if self.pages.len() > 1 => {
                if let Some(p) = self.pages.pop() {
                    self.cdp.call(None, "Target.closeTarget", json!({"targetId": p.target})).await?;
                }
                Ok(())
            }
            Key::Back if spatial => {
                if self.helper("unfull()").await? == true {
                    return Ok(());
                }
                let h = self.page("Page.getNavigationHistory", json!({})).await?;
                let i = h["currentIndex"].as_u64().unwrap_or(0) as usize;
                if i == 0 {
                    self.go_home().await?;
                    hub.left_app();
                    return Ok(());
                }
                let id = h["entries"][i - 1]["id"].clone();
                self.page("Page.navigateToHistoryEntry", json!({"entryId": id})).await.map(drop)
            }
            Key::Play => {
                if self.helper("toggle()").await? != true {
                    self.press_key(k).await?;
                }
                Ok(())
            }
            Key::Ok if spatial => match self.helper("ok()").await? {
                Value::Array(p) => self.click((p[0].as_f64().unwrap_or(0.0), p[1].as_f64().unwrap_or(0.0))).await,
                _ => self.press_key(k).await,
            },
            Key::Up | Key::Down | Key::Left | Key::Right if spatial => {
                let dir = k.dom().0.trim_start_matches("Arrow").to_lowercase();
                if self.helper(&format!("move('{dir}')")).await? != true {
                    self.press_key(k).await?;
                }
                Ok(())
            }
            _ => self.press_key(k).await,
        }
    }

    async fn press_key(&self, k: Key) -> Result<()> {
        let (name, code, text) = k.dom();
        self.press(name, code, text).await
    }

    async fn press(&self, name: &str, code: u32, text: &str) -> Result<()> {
        let physical = if name == " " { "Space" } else { name };
        let kind = if text.is_empty() { "rawKeyDown" } else { "keyDown" };
        self.page(
            "Input.dispatchKeyEvent",
            json!({"type": kind, "key": name, "code": physical, "text": text, "windowsVirtualKeyCode": code}),
        )
        .await?;
        self.page(
            "Input.dispatchKeyEvent",
            json!({"type": "keyUp", "key": name, "code": physical, "windowsVirtualKeyCode": code}),
        )
        .await?;
        Ok(())
    }

    async fn click(&self, at: (f64, f64)) -> Result<()> {
        self.mouse("mouseMoved", at, "none").await?;
        self.mouse("mousePressed", at, "left").await?;
        self.mouse("mouseReleased", at, "left").await
    }

    async fn mouse(&self, kind: &str, (x, y): (f64, f64), button: &str) -> Result<()> {
        let clicks = if button == "left" { 1 } else { 0 };
        self.page(
            "Input.dispatchMouseEvent",
            json!({"type": kind, "x": x, "y": y, "button": button, "clickCount": clicks}),
        )
        .await
        .map(drop)
    }
}
