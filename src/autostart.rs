//! Opening Adda when the computer logs in.
use anyhow::{Context, Result, bail};

pub fn set(on: bool) -> Result<String> {
    let exe = std::env::current_exe()?;
    let exe = exe.to_str().context("the path to adda isn't valid text")?;
    if exe.contains(['"', '\n', '<', '&', '%', '\\']) && !cfg!(windows) {
        bail!("move adda to a folder with a simpler name first: {exe}");
    }
    apply(exe, on)
}

#[cfg(windows)]
fn apply(exe: &str, on: bool) -> Result<String> {
    const KEY: &str = r"HKCU\Software\Microsoft\Windows\CurrentVersion\Run";
    let quoted = format!("\"{exe}\"");
    let args: Vec<&str> = if on {
        vec!["add", KEY, "/v", "Adda", "/t", "REG_SZ", "/d", &quoted, "/f"]
    } else {
        vec!["delete", KEY, "/v", "Adda", "/f"]
    };
    if !std::process::Command::new("reg").args(args).status()?.success() {
        bail!("Windows refused the change");
    }
    Ok(KEY.into())
}

#[cfg(not(windows))]
fn apply(exe: &str, on: bool) -> Result<String> {
    #[cfg(target_os = "macos")]
    let (path, body) = (
        dirs::home_dir().context("no home folder")?.join("Library/LaunchAgents/life.shivansh.adda.plist"),
        format!(
            r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>life.shivansh.adda</string>
<key>ProgramArguments</key><array><string>{exe}</string></array>
<key>RunAtLoad</key><true/>
</dict></plist>
"#
        ),
    );
    #[cfg(not(target_os = "macos"))]
    let (path, body) = (
        dirs::config_dir().context("no config folder")?.join("autostart/adda.desktop"),
        format!("[Desktop Entry]\nType=Application\nName=Adda\nExec=\"{exe}\"\nX-GNOME-Autostart-enabled=true\n"),
    );
    if on {
        std::fs::create_dir_all(path.parent().context("no folder")?)?;
        std::fs::write(&path, body)?;
    } else if path.exists() {
        std::fs::remove_file(&path)?;
    }
    Ok(path.display().to_string())
}
