//! Turning the computer itself off, from the phone.
use std::process::{Command, Stdio};

#[derive(Clone, Copy, Debug, PartialEq, serde::Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Power {
    Sleep,
    Restart,
    Off,
}

fn command(p: Power) -> (&'static str, &'static [&'static str]) {
    use Power::*;
    if cfg!(windows) {
        match p {
            Sleep => ("rundll32.exe", &["powrprof.dll,SetSuspendState", "0,1,0"]),
            Restart => ("shutdown", &["/r", "/t", "0"]),
            Off => ("shutdown", &["/s", "/t", "0"]),
        }
    } else if cfg!(target_os = "macos") {
        match p {
            Sleep => ("pmset", &["sleepnow"]),
            Restart => ("osascript", &["-e", "tell application \"System Events\" to restart"]),
            Off => ("osascript", &["-e", "tell application \"System Events\" to shut down"]),
        }
    } else {
        match p {
            Sleep => ("systemctl", &["suspend"]),
            Restart => ("systemctl", &["reboot"]),
            Off => ("systemctl", &["poweroff"]),
        }
    }
}

pub fn go(p: Power) -> bool {
    let (cmd, args) = command(p);
    let r = Command::new(cmd).args(args).stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::null()).status();
    r.is_ok_and(|s| s.success())
}
