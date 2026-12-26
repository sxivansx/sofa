//! Turning the computer itself up, for when what is playing is already at full.

#[cfg(target_os = "macos")]
pub fn louder() {
    run("osascript", &["-e", "set volume output volume ((output volume of (get volume settings)) + 6)"]);
}

#[cfg(all(unix, not(target_os = "macos")))]
pub fn louder() {
    // PipeWire, then PulseAudio, then plain ALSA.
    let _ = run("wpctl", &["set-volume", "-l", "1", "@DEFAULT_AUDIO_SINK@", "5%+"])
        || run("pactl", &["set-sink-volume", "@DEFAULT_SINK@", "+5%"])
        || run("amixer", &["-q", "set", "Master", "5%+"]);
}

#[cfg(windows)]
pub fn louder() {
    #[link(name = "user32")]
    unsafe extern "system" {
        fn keybd_event(vk: u8, scan: u8, flags: u32, extra: usize);
    }
    const VOLUME_UP: u8 = 0xAF;
    // SAFETY: a plain key press and release of a media key, with no pointers involved.
    unsafe {
        keybd_event(VOLUME_UP, 0, 0, 0);
        keybd_event(VOLUME_UP, 0, 2, 0);
    }
}

#[cfg(unix)]
fn run(cmd: &str, args: &[&str]) -> bool {
    use std::process::{Command, Stdio};
    Command::new(cmd).args(args).stdout(Stdio::null()).stderr(Stdio::null()).status().is_ok_and(|s| s.success())
}
