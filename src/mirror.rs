//! The phone's own Screen Mirroring button.
//!
//! iPhones use AirPlay. Sofa runs UxPlay, a separate program, to receive it, and
//! only starts it, watches it and stops it. Android's version is Miracast, which
//! Windows receives by itself once it is switched on.
use crate::hub::{Hub, Mirror};
use std::path::{Path, PathBuf};
use std::process::Stdio;
use std::sync::Arc;
use std::time::Duration;
use tokio::io::{AsyncBufReadExt, BufReader};
use tokio::process::Command;

/// Fixed, so a firewall can allow them: 7100 to 7102, TCP and UDP.
const PORT: &str = "7100";

/// UxPlay holds its messages back when a program is reading them, so a phone could
/// come and go unnoticed. `stdbuf` makes it send every line at once. Windows has
/// no such tool, so there Sofa hears about phones late.
fn command(exe: &Path) -> Command {
    let stdbuf = Path::new("/usr/bin/stdbuf");
    if !stdbuf.is_file() {
        return Command::new(exe);
    }
    let mut c = Command::new(stdbuf);
    c.arg("-oL").arg(exe);
    c
}

pub fn find(configured: Option<PathBuf>) -> Option<PathBuf> {
    if let Some(p) = configured {
        return p.is_file().then_some(p);
    }
    let name = if cfg!(windows) { "uxplay.exe" } else { "uxplay" };
    let beside = std::env::current_exe().ok().and_then(|e| Some(e.parent()?.to_path_buf()));
    let path = std::env::var_os("PATH").unwrap_or_default();
    // Homebrew's folder isn't on the path of a program opened at login.
    beside
        .into_iter()
        .chain(std::env::split_paths(&path))
        .chain(["/opt/homebrew/bin".into(), "/usr/local/bin".into()])
        .map(|d| d.join(name))
        .find(|p| p.is_file())
}

#[derive(Debug, PartialEq)]
enum Heard {
    Started,
    Connected,
    Gone,
}

/// Make sense of one line that UxPlay printed.
fn hear(line: &str) -> Option<Heard> {
    if line.contains("connection request from") && !line.contains("DENIED") {
        return Some(Heard::Connected);
    }
    if line.contains("Initialized server socket") {
        return Some(Heard::Started);
    }
    let open = line.split_once("Open connections:")?.1.trim();
    (open == "0").then_some(Heard::Gone)
}

pub async fn run(hub: Arc<Hub>, exe: PathBuf) {
    let mut wait = 2;
    loop {
        let started = std::time::Instant::now();
        let mut asked = false;
        let child = command(&exe)
            // Debug output is the only place it says that a phone has left.
            .args(["-n", "Sofa", "-nh", "-fs", "-d", "-p", PORT])
            .stdin(Stdio::null())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .kill_on_drop(true)
            .spawn();
        match child {
            Ok(mut child) => {
                if let Some(out) = child.stdout.take() {
                    let mut lines = BufReader::new(out).split(b'\n');
                    loop {
                        let line = tokio::select! {
                            l = lines.next_segment() => l,
                            // Closing UxPlay is how its window goes away. It comes straight back.
                            _ = hub.end_mirror.notified() => { asked = true; break }
                        };
                        let Ok(Some(line)) = line else { break };
                        match hear(&String::from_utf8_lossy(&line)) {
                            Some(Heard::Connected) => hub.set_mirror(Mirror::Showing).await,
                            Some(Heard::Started | Heard::Gone) => hub.set_mirror(Mirror::Ready).await,
                            None => {}
                        }
                    }
                }
                let _ = child.start_kill();
                let _ = child.wait().await;
            }
            Err(e) => eprintln!("screen mirroring: can't start {}: {e}", exe.display()),
        }
        hub.set_mirror(Mirror::Off).await;
        // It stops at once when something basic is missing, so don't hammer it.
        wait = if asked || started.elapsed() > Duration::from_secs(60) { 2 } else { (wait * 2).min(300) };
        tokio::time::sleep(Duration::from_secs(wait)).await;
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn understands_uxplay() {
        assert_eq!(hear("connection request from iPhone (iPhone15,2) with deviceID = AA:BB"), Some(Heard::Connected));
        assert_eq!(hear("Open connections: 0"), Some(Heard::Gone));
        assert_eq!(hear("Initialized server socket(s)"), Some(Heard::Started));
        for other in ["Open connections: 2", "", "Open connections:"] {
            assert_eq!(hear(other), None, "{other}");
        }
    }
}
