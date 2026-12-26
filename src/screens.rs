//! Noticing that a TV has been plugged in, and offering to start.
use std::process::{Command, Stdio};
use std::time::Duration;

#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct Screens {
    /// A laptop's own panel.
    pub built_in: bool,
    pub others: usize,
}

#[cfg(target_os = "macos")]
mod os {
    use super::Screens;

    #[repr(C)]
    struct Rect([f64; 4]);
    #[link(name = "CoreGraphics", kind = "framework")]
    unsafe extern "C" {
        fn CGGetActiveDisplayList(max: u32, ids: *mut u32, count: *mut u32) -> i32;
        fn CGDisplayIsBuiltin(id: u32) -> u32;
        fn CGDisplayBounds(id: u32) -> Rect;
    }

    fn ids() -> Vec<u32> {
        let (mut ids, mut n) = ([0u32; 16], 0u32);
        // SAFETY: the list holds as many as the call is told it may write.
        let r = unsafe { CGGetActiveDisplayList(16, ids.as_mut_ptr(), &mut n) };
        if r == 0 { ids[..n as usize].to_vec() } else { vec![] }
    }

    fn built_in(id: u32) -> bool {
        // SAFETY: takes a number and returns one.
        unsafe { CGDisplayIsBuiltin(id) != 0 }
    }

    pub fn now() -> Screens {
        let all = ids();
        let own = all.iter().filter(|i| built_in(**i)).count();
        Screens { built_in: own > 0, others: all.len() - own }
    }

    pub fn place() -> Option<(i32, i32)> {
        let id = ids().into_iter().rfind(|i| !built_in(*i))?;
        // SAFETY: takes a number and returns four.
        let r = unsafe { CGDisplayBounds(id) };
        Some((r.0[0] as i32, r.0[1] as i32))
    }
}

#[cfg(windows)]
mod os {
    use super::Screens;

    #[link(name = "user32")]
    unsafe extern "system" {
        fn GetSystemMetrics(what: i32) -> i32;
    }

    fn metric(what: i32) -> i32 {
        // SAFETY: takes a number and returns one.
        unsafe { GetSystemMetrics(what) }
    }

    /// Windows doesn't say simply which one is the laptop's own, so none is.
    pub fn now() -> Screens {
        Screens { built_in: false, others: metric(80).max(0) as usize }
    }

    /// The main screen starts at 0, so a second one is to its left or its right.
    pub fn place() -> Option<(i32, i32)> {
        let left = metric(76);
        (metric(80) > 1).then(|| (if left < 0 { left } else { metric(0) }, 0))
    }
}

#[cfg(not(any(windows, target_os = "macos")))]
mod os {
    use super::Screens;

    fn own(name: &str) -> bool {
        ["eDP", "LVDS", "DSI"].iter().any(|p| name.contains(p))
    }

    pub fn now() -> Screens {
        let mut s = Screens::default();
        for e in std::fs::read_dir("/sys/class/drm").into_iter().flatten().flatten() {
            if std::fs::read_to_string(e.path().join("status")).is_ok_and(|s| s.trim() == "connected") {
                if own(&e.file_name().to_string_lossy()) { s.built_in = true } else { s.others += 1 }
            }
        }
        s
    }

    pub fn place() -> Option<(i32, i32)> {
        let out = std::process::Command::new("xrandr").arg("--query").output().ok()?;
        super::from_xrandr(&String::from_utf8_lossy(&out.stdout))
    }
}

pub use os::now;

/// Where the TV's picture starts, when there is more than one screen.
pub fn place(on_tv: bool) -> Option<(i32, i32)> {
    let s = now();
    (s.others > 0 && (s.built_in || on_tv)).then(os::place).flatten()
}

/// `HDMI-1 connected 1920x1080+1366+0 (normal ...`
#[cfg_attr(any(windows, target_os = "macos"), allow(dead_code))]
fn from_xrandr(text: &str) -> Option<(i32, i32)> {
    let line = text.lines().rfind(|l| {
        l.contains(" connected") && l.contains('+') && !["eDP", "LVDS", "DSI"].iter().any(|p| l.starts_with(p))
    })?;
    let mut at = line.split_whitespace().find(|w| w.contains('x') && w.matches('+').count() == 2)?.split('+').skip(1);
    Some((at.next()?.parse().ok()?, at.next()?.parse().ok()?))
}

/// Ask when a screen arrives. At login, ask only on a laptop, because the one
/// screen of a desktop computer is always there and isn't news.
fn is_news(before: Option<Screens>, now: Screens) -> bool {
    match before {
        Some(b) => now.others > b.others,
        None => now.built_in && now.others > 0,
    }
}

/// Runs from login onwards, and does nothing but look every few seconds.
pub fn wait_for_tv(port: u16) -> ! {
    let mut before = None;
    loop {
        let s = now();
        if is_news(before, s) {
            // Give the desktop a moment to arrange itself around the new screen.
            std::thread::sleep(Duration::from_secs(2));
            let open = std::net::TcpStream::connect(("127.0.0.1", port)).is_ok();
            if now().others > 0
                && !open
                && ask("A screen was plugged in. Use it as a TV?")
                && let Ok(exe) = std::env::current_exe()
            {
                let _ = Command::new(exe).arg("--on-tv").stdin(Stdio::null()).status();
            }
            before = Some(now());
        } else {
            before = Some(s);
        }
        std::thread::sleep(Duration::from_secs(3));
    }
}

#[cfg(windows)]
fn message(text: &str, kind: u32) -> i32 {
    #[link(name = "user32")]
    unsafe extern "system" {
        fn MessageBoxW(owner: *const u8, text: *const u16, title: *const u16, kind: u32) -> i32;
    }
    let wide = |s: &str| s.encode_utf16().chain([0]).collect::<Vec<u16>>();
    let (text, title) = (wide(text), wide("Sofa"));
    // SAFETY: both strings end in zero and outlive the call. No owner is allowed.
    unsafe { MessageBoxW(std::ptr::null(), text.as_ptr(), title.as_ptr(), kind) }
}

/// Puts the browser in front of a game. Windows only lets a program do that
/// right after a key press, so press one that does nothing.
#[cfg(windows)]
pub fn to_front(process: u32) {
    #[link(name = "user32")]
    unsafe extern "system" {
        fn FindWindowExW(parent: *mut u8, after: *mut u8, class: *const u16, title: *const u16) -> *mut u8;
        fn GetWindowThreadProcessId(window: *mut u8, process: *mut u32) -> u32;
        fn IsWindowVisible(window: *mut u8) -> i32;
        fn SetForegroundWindow(window: *mut u8) -> i32;
        fn GetForegroundWindow() -> *mut u8;
        fn ShowWindowAsync(window: *mut u8, how: i32) -> i32;
        fn keybd_event(vk: u8, scan: u8, flags: u32, extra: usize);
    }
    let class: Vec<u16> = "Chrome_WidgetWin_1".encode_utf16().chain([0]).collect();
    let null = std::ptr::null_mut();
    let mut window = null;
    // SAFETY: the class name ends in zero, and Windows checks window handles itself.
    unsafe {
        loop {
            window = FindWindowExW(null, window, class.as_ptr(), std::ptr::null());
            if window.is_null() {
                return;
            }
            let mut owner = 0;
            GetWindowThreadProcessId(window, &mut owner);
            if owner == process && IsWindowVisible(window) != 0 {
                break;
            }
        }
        const NOTHING: u8 = 0xE8;
        for _ in 0..3 {
            keybd_event(NOTHING, 0, 0, 0);
            keybd_event(NOTHING, 0, 2, 0);
            SetForegroundWindow(window);
            std::thread::sleep(std::time::Duration::from_millis(150));
            let front = GetForegroundWindow();
            if front == window {
                break;
            }
            // Some windows, such as Settings, don't give way until they are put away.
            const MINIMIZE: i32 = 6;
            if !front.is_null() {
                ShowWindowAsync(front, MINIMIZE);
            }
        }
    }
}

/// Elsewhere, going full screen again is enough.
#[cfg(not(windows))]
pub fn to_front(_: u32) {}

fn ask(question: &str) -> bool {
    #[cfg(windows)]
    {
        // Yes or No, with a question mark, in front of everything. 6 is Yes.
        message(question, 0x4 | 0x20 | 0x10000 | 0x40000) == 6
    }
    #[cfg(target_os = "macos")]
    {
        let script = format!(
            "display dialog {question:?} with title \"Sofa\" buttons {{\"Not now\", \"Start Sofa\"}} default button 2 giving up after 60"
        );
        let out = Command::new("osascript").args(["-e", &script]).output();
        out.is_ok_and(|o| String::from_utf8_lossy(&o.stdout).starts_with("button returned:Start Sofa, gave up:false"))
    }
    #[cfg(not(any(windows, target_os = "macos")))]
    {
        let zenity = Command::new("zenity")
            .args(["--question", "--title=Sofa", "--ok-label=Start Sofa", "--cancel-label=Not now", "--timeout=60"])
            .arg(format!("--text={question}"))
            .status();
        match zenity {
            Ok(s) => s.success(),
            Err(_) => Command::new("kdialog")
                .args(["--title", "Sofa", "--yesno", question])
                .status()
                .is_ok_and(|s| s.success()),
        }
    }
}

/// Someone who double-clicked Sofa has no terminal to read an error in.
pub fn complain(text: &str) {
    #[cfg(windows)]
    message(text, 0x10 | 0x10000);
    #[cfg(target_os = "macos")]
    let _ = Command::new("osascript")
        .args([
            "-e",
            &format!(
                "display dialog {text:?} with title \"Sofa\" buttons {{\"OK\"}} default button 1 with icon caution"
            ),
        ])
        .output();
    #[cfg(not(any(windows, target_os = "macos")))]
    let _ =
        Command::new("zenity").args(["--error", "--title=Sofa", "--no-markup"]).arg(format!("--text={text}")).status();
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn asks_only_when_a_screen_arrives() {
        let s = |built_in, others| Screens { built_in, others };
        assert!(is_news(None, s(true, 1)), "a laptop that starts with the TV in");
        assert!(!is_news(None, s(false, 1)), "a desktop computer with its usual screen");
        assert!(is_news(Some(s(true, 0)), s(true, 1)));
        assert!(!is_news(Some(s(true, 1)), s(true, 1)));
        assert!(!is_news(Some(s(false, 2)), s(false, 1)), "unplugging");
    }

    #[test]
    fn finds_the_tv_in_xrandr() {
        let x = "Screen 0: minimum 8 x 8\neDP-1 connected primary 1366x768+0+0 (normal left)\n   1366x768 60.00*+\nHDMI-1 connected 1920x1080+1366+0 (normal)\nDP-1 disconnected (normal)\n";
        assert_eq!(from_xrandr(x), Some((1366, 0)));
        assert_eq!(from_xrandr("eDP-1 connected primary 1366x768+0+0"), None);
    }

    #[test]
    fn can_count_screens() {
        assert!(now().others < 100);
    }
}
