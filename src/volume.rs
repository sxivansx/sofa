//! The volume of the computer itself, for games and for when what is playing is already at full.

#[derive(Clone, Copy, PartialEq)]
pub enum Turn {
    Up,
    Down,
    Mute,
}

#[cfg(target_os = "macos")]
pub fn turn(how: Turn) {
    let script = match how {
        Turn::Up => "set volume output volume ((output volume of (get volume settings)) + 6)",
        Turn::Down => "set volume output volume ((output volume of (get volume settings)) - 6)",
        Turn::Mute => "set volume output muted (not (output muted of (get volume settings)))",
    };
    run("osascript", &["-e", script]);
}

#[cfg(all(unix, not(target_os = "macos")))]
pub fn turn(how: Turn) {
    // PipeWire, then PulseAudio, then plain ALSA.
    let tries: [&[&str]; 3] = match how {
        Turn::Up => [
            &["wpctl", "set-volume", "-l", "1", "@DEFAULT_AUDIO_SINK@", "5%+"],
            &["pactl", "set-sink-volume", "@DEFAULT_SINK@", "+5%"],
            &["amixer", "-q", "set", "Master", "5%+"],
        ],
        Turn::Down => [
            &["wpctl", "set-volume", "@DEFAULT_AUDIO_SINK@", "5%-"],
            &["pactl", "set-sink-volume", "@DEFAULT_SINK@", "-5%"],
            &["amixer", "-q", "set", "Master", "5%-"],
        ],
        Turn::Mute => [
            &["wpctl", "set-mute", "@DEFAULT_AUDIO_SINK@", "toggle"],
            &["pactl", "set-sink-mute", "@DEFAULT_SINK@", "toggle"],
            &["amixer", "-q", "set", "Master", "toggle"],
        ],
    };
    let _ = tries.iter().any(|t| run(t[0], &t[1..]));
}

#[cfg(windows)]
pub fn turn(how: Turn) {
    #[link(name = "user32")]
    unsafe extern "system" {
        fn keybd_event(vk: u8, scan: u8, flags: u32, extra: usize);
    }
    let key = match how {
        Turn::Mute => 0xAD,
        Turn::Down => 0xAE,
        Turn::Up => 0xAF,
    };
    // SAFETY: a plain key press and release of a media key, with no pointers involved.
    unsafe {
        keybd_event(key, 0, 0, 0);
        keybd_event(key, 0, 2, 0);
    }
}

#[cfg(unix)]
fn run(cmd: &str, args: &[&str]) -> bool {
    use std::process::{Command, Stdio};
    Command::new(cmd).args(args).stdout(Stdio::null()).stderr(Stdio::null()).status().is_ok_and(|s| s.success())
}
