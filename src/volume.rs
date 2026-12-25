//! The computer's own volume, on each system.

#[derive(Clone, Copy, Debug)]
pub enum Volume {
    Up,
    Down,
    Mute,
}

#[cfg(target_os = "macos")]
pub fn change(v: Volume) {
    let script = match v {
        Volume::Up => "set volume output volume ((output volume of (get volume settings)) + 6)",
        Volume::Down => "set volume output volume ((output volume of (get volume settings)) - 6)",
        Volume::Mute => "set volume output muted (not (output muted of (get volume settings)))",
    };
    run("osascript", &["-e", script]);
}

#[cfg(target_os = "linux")]
pub fn change(v: Volume) {
    let (wp, pa, al): (&[&str], &[&str], &str) = match v {
        Volume::Up => (
            &["set-volume", "-l", "1", "@DEFAULT_AUDIO_SINK@", "5%+"],
            &["set-sink-volume", "@DEFAULT_SINK@", "+5%"],
            "5%+",
        ),
        Volume::Down => {
            (&["set-volume", "@DEFAULT_AUDIO_SINK@", "5%-"], &["set-sink-volume", "@DEFAULT_SINK@", "-5%"], "5%-")
        }
        Volume::Mute => {
            (&["set-mute", "@DEFAULT_AUDIO_SINK@", "toggle"], &["set-sink-mute", "@DEFAULT_SINK@", "toggle"], "toggle")
        }
    };
    // PipeWire, then PulseAudio, then plain ALSA.
    let _ = run("wpctl", wp) || run("pactl", pa) || run("amixer", &["-q", "set", "Master", al]);
}

#[cfg(windows)]
pub fn change(v: Volume) {
    #[link(name = "user32")]
    unsafe extern "system" {
        fn keybd_event(vk: u8, scan: u8, flags: u32, extra: usize);
    }
    let vk = match v {
        Volume::Up => 0xAF,
        Volume::Down => 0xAE,
        Volume::Mute => 0xAD,
    };
    // SAFETY: a plain key press and release of a media key, with no pointers involved.
    unsafe {
        keybd_event(vk, 0, 0, 0);
        keybd_event(vk, 0, 2, 0);
    }
}

#[cfg(unix)]
fn run(cmd: &str, args: &[&str]) -> bool {
    use std::process::{Command, Stdio};
    Command::new(cmd).args(args).stdout(Stdio::null()).stderr(Stdio::null()).status().is_ok_and(|s| s.success())
}
