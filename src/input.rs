//! The phone as this computer's own mouse and keyboard, for when something other
//! than Sofa is on the screen: a game, or the computer's settings.
use crate::browser::Key;

#[derive(Clone, Copy, Debug)]
pub enum Do {
    Move(f64, f64),
    Click,
    /// Down is more than zero.
    Scroll(f64),
    Key(Key),
    Backspace,
    Char(char),
}

#[cfg(windows)]
pub fn send(what: Do) -> Result<(), String> {
    #[repr(C)]
    #[derive(Clone, Copy)]
    struct Press {
        kind: u32,
        // What follows starts on the next eight bytes.
        gap: u32,
        vk: u16,
        scan: u16,
        flags: u32,
        time: u32,
        extra: usize,
        // The system's own version also has room for a mouse event, which is longer.
        room: u64,
    }
    #[link(name = "user32")]
    unsafe extern "system" {
        fn SendInput(count: u32, first: *const Press, size: i32) -> u32;
        fn mouse_event(flags: u32, dx: i32, dy: i32, data: i32, extra: usize);
    }
    const _: () = assert!(size_of::<Press>() == 40);
    const EXTENDED: u32 = 1;
    const UP: u32 = 2;
    const UNICODE: u32 = 4;
    const SCAN: u32 = 8;
    let press = |scan: u16, flags: u32| {
        let p = |flags| Press { kind: 1, gap: 0, vk: 0, scan, flags, time: 0, extra: 0, room: 0 };
        let both = [p(flags), p(flags | UP)];
        // SAFETY: two events of the size passed. Games read the key's place on the
        // keyboard, so that is what is sent.
        let sent = unsafe { SendInput(2, both.as_ptr(), size_of::<Press>() as i32) };
        if sent == 2 { Ok(()) } else { Err("Windows didn't allow that".to_string()) }
    };
    let mouse = |flags, dx: f64, dy: f64, data: f64| {
        // SAFETY: plain numbers only.
        unsafe { mouse_event(flags, dx.round() as i32, dy.round() as i32, data.round() as i32, 0) };
        Ok(())
    };
    match what {
        Do::Move(x, y) => mouse(1, x, y, 0.0),
        Do::Click => mouse(2 | 4, 0.0, 0.0, 0.0),
        Do::Scroll(y) => mouse(0x800, 0.0, 0.0, -y),
        Do::Backspace => press(0x0E, SCAN),
        Do::Char(c) => c.encode_utf16(&mut [0; 2]).iter().try_for_each(|u| press(*u, UNICODE)),
        Do::Key(k) => match k {
            Key::Up => press(0x48, SCAN | EXTENDED),
            Key::Down => press(0x50, SCAN | EXTENDED),
            Key::Left => press(0x4B, SCAN | EXTENDED),
            Key::Right => press(0x4D, SCAN | EXTENDED),
            Key::Ok => press(0x1C, SCAN),
            Key::Back => press(0x01, SCAN),
            Key::Play => press(0x39, SCAN),
        },
    }
}

#[cfg(target_os = "macos")]
pub fn send(what: Do) -> Result<(), String> {
    use std::ffi::c_void;
    #[repr(C)]
    #[derive(Clone, Copy)]
    struct Point {
        x: f64,
        y: f64,
    }
    type Event = *mut c_void;
    #[link(name = "ApplicationServices", kind = "framework")]
    unsafe extern "C" {
        fn AXIsProcessTrusted() -> u8;
        fn CGEventCreate(source: *const c_void) -> Event;
        fn CGEventGetLocation(event: Event) -> Point;
        fn CGEventCreateMouseEvent(source: *const c_void, kind: u32, at: Point, button: u32) -> Event;
        fn CGEventCreateKeyboardEvent(source: *const c_void, key: u16, down: bool) -> Event;
        fn CGEventKeyboardSetUnicodeString(event: Event, len: usize, text: *const u16);
        fn CGEventCreateScrollWheelEvent2(s: *const c_void, unit: u32, n: u32, a: i32, b: i32, c: i32) -> Event;
        fn CGEventPost(tap: u32, event: Event);
        fn CFRelease(what: *const c_void);
    }
    let none = std::ptr::null();
    // SAFETY: every event is checked before use and let go once, and the text outlives its call.
    unsafe {
        if AXIsProcessTrusted() == 0 {
            return Err("On the Mac, allow Sofa in Settings, Privacy & Security, Accessibility".into());
        }
        let post = |e: Event| {
            if !e.is_null() {
                CGEventPost(0, e);
                CFRelease(e);
            }
        };
        let here = || {
            let e = CGEventCreate(none);
            if e.is_null() {
                return Point { x: 0.0, y: 0.0 };
            }
            let p = CGEventGetLocation(e);
            CFRelease(e);
            p
        };
        let press = |key: u16, text: &[u16]| {
            for down in [true, false] {
                let e = CGEventCreateKeyboardEvent(none, key, down);
                if !e.is_null() && !text.is_empty() {
                    CGEventKeyboardSetUnicodeString(e, text.len(), text.as_ptr());
                }
                post(e);
            }
        };
        match what {
            Do::Move(x, y) => {
                let p = here();
                // Off the screen, it would be lost until moved all the way back.
                let to = Point { x: (p.x + x).max(0.0), y: (p.y + y).max(0.0) };
                post(CGEventCreateMouseEvent(none, 5, to, 0));
            }
            Do::Click => {
                let p = here();
                post(CGEventCreateMouseEvent(none, 1, p, 0));
                post(CGEventCreateMouseEvent(none, 2, p, 0));
            }
            Do::Scroll(y) => post(CGEventCreateScrollWheelEvent2(none, 0, 1, -y.round() as i32, 0, 0)),
            Do::Backspace => press(51, &[]),
            Do::Char(c) => press(0, c.encode_utf16(&mut [0; 2])),
            Do::Key(k) => press(
                match k {
                    Key::Up => 126,
                    Key::Down => 125,
                    Key::Left => 123,
                    Key::Right => 124,
                    Key::Ok => 36,
                    Key::Back => 53,
                    Key::Play => 49,
                },
                &[],
            ),
        }
    }
    Ok(())
}

#[cfg(not(any(windows, target_os = "macos")))]
pub fn send(what: Do) -> Result<(), String> {
    let n = |f: f64| (f.round() as i64).to_string();
    let args: Vec<String> = match what {
        Do::Move(x, y) => vec!["mousemove_relative".into(), "--".into(), n(x), n(y)],
        Do::Click => vec!["click".into(), "1".into()],
        Do::Scroll(y) => vec!["click".into(), if y > 0.0 { "5" } else { "4" }.into()],
        Do::Backspace => vec!["key".into(), "BackSpace".into()],
        Do::Char(c) => vec!["type".into(), "--".into(), c.to_string()],
        Do::Key(k) => {
            let key = match k {
                Key::Up => "Up",
                Key::Down => "Down",
                Key::Left => "Left",
                Key::Right => "Right",
                Key::Ok => "Return",
                Key::Back => "Escape",
                Key::Play => "space",
            };
            vec!["key".into(), key.into()]
        }
    };
    let done = std::process::Command::new("xdotool").args(args).stderr(std::process::Stdio::null()).status();
    if done.is_ok_and(|s| s.success()) { Ok(()) } else { Err("Controlling this computer needs xdotool".into()) }
}

/// Whether Back and Start are held together on a controller, which is how to
/// leave a game without a phone. Only Windows tells a program in the background.
#[cfg(windows)]
pub fn wants_home() -> bool {
    #[repr(C)]
    #[derive(Default)]
    struct Pad {
        packet: u32,
        buttons: u16,
        triggers: [u8; 2],
        sticks: [i16; 4],
    }
    #[link(name = "xinput1_4", kind = "raw-dylib")]
    unsafe extern "system" {
        fn XInputGetState(which: u32, state: *mut Pad) -> u32;
    }
    const BOTH: u16 = 0x10 | 0x20;
    (0..4).any(|n| {
        let mut p = Pad::default();
        // SAFETY: the state is as big as Windows expects, and lives through the call.
        let there = unsafe { XInputGetState(n, &mut p) } == 0;
        there && p.buttons & BOTH == BOTH
    })
}

#[cfg(not(windows))]
pub fn wants_home() -> bool {
    false
}
