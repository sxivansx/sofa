//! Opening Sofa when the computer logs in.
use anyhow::{Context, Result, bail};

#[derive(Clone, Copy, Debug, Default, PartialEq, serde::Serialize, serde::Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Autostart {
    #[default]
    Off,
    On,
    /// Wait in the background, and ask when a screen is plugged in.
    Ask,
}

pub fn set(how: Autostart) -> Result<String> {
    let exe = std::env::current_exe()?;
    let exe = exe.to_str().context("the path to sofa isn't valid text")?;
    if exe.contains(['"', '\n', '<', '&', '%', '\\']) && !cfg!(windows) {
        bail!("move sofa to a folder with a simpler name first: {exe}");
    }
    if exe.contains("/AppTranslocation/") {
        bail!("move Sofa to your Applications folder and open it from there first");
    }
    apply(exe, how != Autostart::Off, if how == Autostart::Ask { "--wait" } else { "" })
}

#[cfg(windows)]
fn apply(exe: &str, on: bool, arg: &str) -> Result<String> {
    const KEY: &str = r"HKCU\Software\Microsoft\Windows\CurrentVersion\Run";
    let quoted = format!("\"{exe}\" {arg}");
    let args: Vec<&str> = if on {
        vec!["add", KEY, "/v", "Sofa", "/t", "REG_SZ", "/d", &quoted, "/f"]
    } else {
        vec!["delete", KEY, "/v", "Sofa", "/f"]
    };
    if !std::process::Command::new("reg").args(args).status()?.success() {
        bail!("Windows refused the change");
    }
    Ok(KEY.into())
}

#[cfg(not(windows))]
fn apply(exe: &str, on: bool, arg: &str) -> Result<String> {
    #[cfg(target_os = "macos")]
    let arg = if arg.is_empty() { String::new() } else { format!("<string>{arg}</string>") };
    #[cfg(target_os = "macos")]
    let (path, body) = (
        dirs::home_dir().context("no home folder")?.join("Library/LaunchAgents/life.shivansh.sofa.plist"),
        format!(
            r#"<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>life.shivansh.sofa</string>
<key>ProgramArguments</key><array><string>{exe}</string>{arg}</array>
<key>RunAtLoad</key><true/>
</dict></plist>
"#
        ),
    );
    #[cfg(not(target_os = "macos"))]
    let (path, body) = (
        dirs::config_dir().context("no config folder")?.join("autostart/sofa.desktop"),
        format!("[Desktop Entry]\nType=Application\nName=Sofa\nExec=\"{exe}\" {arg}\nX-GNOME-Autostart-enabled=true\n"),
    );
    if on {
        std::fs::create_dir_all(path.parent().context("no folder")?)?;
        std::fs::write(&path, body)?;
    } else if path.exists() {
        std::fs::remove_file(&path)?;
    }
    Ok(path.display().to_string())
}
