//! Games that are already on this computer: finding them, opening them, and
//! knowing when they have closed.
use crate::hub::Hub;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::Duration;

const MAX: usize = 200;

#[derive(Clone, Debug, Default, PartialEq, Serialize)]
pub struct Game {
    pub id: String,
    pub name: String,
    /// Where it came from, such as "Steam".
    pub from: String,
    /// Whether there is a picture to show.
    pub art: bool,
    /// What the system is asked to open: a file, or a link to a launcher.
    #[serde(skip)]
    pub open: String,
    /// Programs running from in here mean the game is on.
    #[serde(skip)]
    pub folder: Option<PathBuf>,
    #[serde(skip)]
    pub steam: Option<u32>,
    /// Pictures the launcher already keeps: a wide one, and one for the tile.
    #[serde(skip)]
    pub pictures: [Option<PathBuf>; 2],
}

/// One the owner added, for whatever isn't found by itself.
#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct Picked {
    pub name: String,
    pub open: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub folder: Option<PathBuf>,
}

impl Game {
    fn new(name: &str, from: &str, open: String, folder: Option<PathBuf>) -> Self {
        let name: String = name.trim().chars().filter(|c| !c.is_control()).take(80).collect();
        // The same game keeps its id from one start to the next (FNV-1a).
        let id = open.bytes().fold(0xcbf29ce484222325u64, |h, b| (h ^ u64::from(b)).wrapping_mul(0x100000001b3));
        Self { id: format!("{id:016x}"), name, from: from.into(), open, folder, ..Default::default() }
    }

    pub fn picked(p: &Picked) -> Self {
        Self::new(&p.name, "", p.open.clone(), p.folder.clone())
    }
}

/// Letters and numbers only, so "Grand Theft Auto V™" and "grand theft auto v" match.
pub fn plain(name: &str) -> String {
    name.chars().filter(|c| c.is_alphanumeric()).flat_map(char::to_lowercase).collect()
}

// ---------- Steam ----------

/// The `"key" "value"` lines of Steam's own files.
fn pairs(text: &str) -> impl Iterator<Item = (String, String)> + '_ {
    text.lines().filter_map(|l| {
        let (mut out, mut word, mut inside, mut chars) = (vec![], String::new(), false, l.trim().chars());
        while let Some(c) = chars.next() {
            match c {
                '"' if inside => {
                    out.push(std::mem::take(&mut word));
                    inside = false;
                }
                '"' => inside = true,
                '\\' if inside => word.extend(chars.next()),
                c if inside => word.push(c),
                _ => {}
            }
        }
        let mut out = out.into_iter();
        Some((out.next()?.to_lowercase(), out.next()?))
    })
}

fn steam(root: &Path) -> Vec<Game> {
    let mut libraries = vec![root.to_path_buf()];
    if let Ok(t) = std::fs::read_to_string(root.join("steamapps/libraryfolders.vdf")) {
        libraries.extend(pairs(&t).filter(|p| p.0 == "path").map(|p| PathBuf::from(p.1)));
    }
    let mut out: Vec<Game> = vec![];
    for apps in libraries.iter().map(|l| l.join("steamapps")) {
        for f in std::fs::read_dir(&apps).into_iter().flatten().flatten() {
            let file = f.file_name().to_string_lossy().into_owned();
            if !file.starts_with("appmanifest_") || !file.ends_with(".acf") {
                continue;
            }
            let Ok(t) = std::fs::read_to_string(f.path()) else { continue };
            let get = |k: &str| pairs(&t).find(|p| p.0 == k).map(|p| p.1).unwrap_or_default();
            let (Ok(id), name) = (get("appid").parse::<u32>(), get("name")) else { continue };
            // Steam keeps its own parts next to the games. 4 means fully installed.
            let part = ["Steamworks Common", "Proton ", "Steam Linux Runtime", "SteamVR"];
            let there = get("stateflags").parse::<u32>().is_ok_and(|s| s & 4 != 0);
            if !there || name.is_empty() || part.iter().any(|p| name.starts_with(p)) {
                continue;
            }
            let folder = apps.join("common").join(get("installdir"));
            let mut g = Game::new(&name, "Steam", format!("steam://rungameid/{id}"), Some(folder));
            g.steam = Some(id);
            g.pictures = steam_pictures(root, id);
            if !out.iter().any(|o| o.id == g.id) {
                out.push(g);
            }
        }
    }
    out
}

/// Older Steams keep these in one folder, newer ones a folder or two down.
fn steam_pictures(root: &Path, id: u32) -> [Option<PathBuf>; 2] {
    let cache = root.join("appcache/librarycache");
    let mut places = vec![cache.join(id.to_string())];
    places.extend(std::fs::read_dir(&places[0]).into_iter().flatten().flatten().map(|d| d.path()));
    let find = |names: &[&str]| {
        let flat = names.iter().map(|n| cache.join(format!("{id}_{n}")));
        let deep = names.iter().flat_map(|n| places.iter().map(move |p| p.join(n)));
        flat.chain(deep).find(|p| p.is_file())
    };
    [find(&["library_hero.jpg"]), find(&["library_header.jpg", "header.jpg"])]
}

// ---------- Epic ----------

#[cfg(any(windows, target_os = "macos", test))]
fn epic(manifests: &Path) -> Vec<Game> {
    let files = std::fs::read_dir(manifests).into_iter().flatten().flatten();
    files.filter_map(|f| epic_game(&serde_json::from_slice(&std::fs::read(f.path()).ok()?).ok()?)).collect()
}

#[cfg(any(windows, target_os = "macos", test))]
fn epic_game(m: &Value) -> Option<Game> {
    let s = |k: &str| m[k].as_str().filter(|s| !s.is_empty());
    let app = s("AppName")?;
    // Extras for a game name the game they belong to.
    let extra = s("MainGameAppName").is_some_and(|g| g != app);
    let game = m["AppCategories"].as_array().is_none_or(|c| c.iter().any(|c| c == "games"));
    if extra || !game || m["bIsIncompleteInstall"] == true {
        return None;
    }
    let what = match (s("CatalogNamespace"), s("CatalogItemId")) {
        (Some(n), Some(i)) => format!("{n}%3A{i}%3A{app}"),
        _ => app.into(),
    };
    let open = format!("com.epicgames.launcher://apps/{what}?action=launch&silent=true");
    Some(Game::new(s("DisplayName")?, "Epic Games", open, s("InstallLocation").map(PathBuf::from)))
}

// ---------- each system ----------

/// Everything found by itself, then everything else that could be added by hand.
type Found = (Vec<Game>, Vec<Game>);

#[cfg(windows)]
fn system() -> Found {
    use std::os::windows::process::CommandExt;
    const NO_WINDOW: u32 = 0x0800_0000;
    let out = std::process::Command::new("powershell")
        .args([
            "-NoProfile",
            "-NonInteractive",
            "-ExecutionPolicy",
            "Bypass",
            "-Command",
            include_str!("installed.ps1"),
        ])
        .creation_flags(NO_WINDOW)
        .output();
    let Some(v) = out.ok().and_then(|o| serde_json::from_slice::<Value>(&o.stdout).ok()) else {
        eprintln!("games: couldn't ask Windows what is installed");
        return Default::default();
    };
    from_windows(&v)
}

#[cfg(any(windows, test))]
fn from_windows(v: &Value) -> Found {
    let list = |k: &str| -> Vec<Game> {
        let one = |g: &Value| {
            let s = |k: &str| g[k].as_str().filter(|s| !s.is_empty());
            Some(Game::new(s("name")?, s("from").unwrap_or(""), s("open")?.into(), s("dir").map(PathBuf::from)))
        };
        v[k].as_array().into_iter().flatten().filter_map(one).collect()
    };
    let mut games = v["steam"].as_str().map(|p| steam(Path::new(p))).unwrap_or_default();
    if let Some(d) = v["data"].as_str() {
        games.extend(epic(&Path::new(d).join("Epic/EpicGamesLauncher/Data/Manifests")));
    }
    games.extend(list("games"));
    (games, list("programs"))
}

#[cfg(target_os = "macos")]
fn system() -> Found {
    let home = dirs::home_dir().unwrap_or_default();
    let support = home.join("Library/Application Support");
    let mut games = steam(&support.join("Steam"));
    games.extend(epic(&support.join("Epic/EpicGamesLauncher/Data/Manifests")));
    let mut programs = vec![];
    for dir in [PathBuf::from("/Applications"), home.join("Applications")] {
        for f in std::fs::read_dir(dir).into_iter().flatten().flatten() {
            let p = f.path();
            if p.extension().is_none_or(|e| e != "app") {
                continue;
            }
            let name = p.file_stem().unwrap_or_default().to_string_lossy().into_owned();
            let mut g = Game::new(&name, "", p.to_string_lossy().into_owned(), Some(p.clone()));
            let out = std::process::Command::new("plutil")
                .args(["-extract", "LSApplicationCategoryType", "raw", "-o", "-"])
                .arg(p.join("Contents/Info.plist"))
                .output();
            let kind = out.map(|o| String::from_utf8_lossy(&o.stdout).trim().to_string()).unwrap_or_default();
            // "public.app-category.games", or one kind of game such as "...racing-games".
            if kind.starts_with("public.app-category.") && kind.ends_with("games") {
                g.from = "Mac".into();
                games.push(g);
            } else {
                programs.push(g);
            }
        }
    }
    (games, programs)
}

#[cfg(not(any(windows, target_os = "macos")))]
fn system() -> Found {
    let home = dirs::home_dir().unwrap_or_default();
    let roots = [
        ".local/share/Steam",
        ".steam/steam",
        ".var/app/com.valvesoftware.Steam/.local/share/Steam",
        "snap/steam/common/.local/share/Steam",
    ];
    let mut games: Vec<Game> = roots.iter().flat_map(|r| steam(&home.join(r))).collect();
    let mut programs = vec![];
    let dirs = [
        home.join(".local/share/applications"),
        home.join(".local/share/flatpak/exports/share/applications"),
        "/usr/share/applications".into(),
        "/usr/local/share/applications".into(),
        "/var/lib/flatpak/exports/share/applications".into(),
        "/var/lib/snapd/desktop/applications".into(),
    ];
    for f in dirs.iter().flat_map(std::fs::read_dir).flatten().flatten() {
        let Ok(text) = std::fs::read_to_string(f.path()) else { continue };
        if let Some((g, is_game)) = desktop(&f.path(), &text) {
            if is_game { games.push(g) } else { programs.push(g) }
        }
    }
    (games, programs)
}

/// A program in a Linux menu, and whether it calls itself a game.
#[cfg(any(test, not(any(windows, target_os = "macos"))))]
fn desktop(path: &Path, text: &str) -> Option<(Game, bool)> {
    if path.extension()? != "desktop" {
        return None;
    }
    let main = text.split("\n[").next()?;
    let get = |k: &str| main.lines().find_map(|l| l.strip_prefix(k)?.trim_start().strip_prefix('=')).map(str::trim);
    let off = |k: &str| get(k) == Some("true");
    // Steam puts its games here too, and those are found already.
    if get("Type") != Some("Application") || off("NoDisplay") || off("Hidden") || get("Exec")?.contains("steam://") {
        return None;
    }
    let name = get("Name")?;
    let game = get("Categories").is_some_and(|c| c.split(';').any(|c| c == "Game")) && name != "Steam";
    let g = Game::new(name, if game { "Linux" } else { "" }, path.to_string_lossy().into_owned(), None);
    Some((g, game))
}

/// Games first by name, without doubles, then what else could be added.
fn tidy((mut games, mut programs): Found) -> Found {
    // Not every free game says that it is one.
    games.extend(programs.extract_if(.., |p| crate::store::is_free(&p.name)));
    let mut seen = std::collections::HashSet::new();
    // The launcher that found it first is the one that opens it.
    games.retain(|g| !g.name.is_empty() && seen.insert(plain(&g.name)));
    programs.retain(|g| !g.name.is_empty() && seen.insert(plain(&g.name)));
    for l in [&mut games, &mut programs] {
        l.sort_by_key(|g| g.name.to_lowercase());
    }
    games.truncate(MAX);
    programs.truncate(600);
    (games, programs)
}

pub fn scan() -> Found {
    // Tests bring a Steam folder of their own, and nothing else counts.
    match std::env::var_os("SOFA_GAMES") {
        Some(d) => {
            let d = PathBuf::from(d);
            let extra = Game::new("Extra program", "", d.join("extra.exe").to_string_lossy().into_owned(), None);
            tidy((steam(&d), vec![extra]))
        }
        None => tidy(system()),
    }
}

// ---------- pictures ----------

fn saved(id: &str, tile: bool) -> PathBuf {
    let what = if tile { "tile" } else { "wide" };
    crate::config::home().join("cache/games").join(format!("{id}-{what}.jpg"))
}

/// The picture to show, or the other one when only that is there.
pub fn picture(g: &Game, tile: bool) -> Option<PathBuf> {
    let one = |t: bool| g.pictures[usize::from(t)].clone().or_else(|| Some(saved(&g.id, t)).filter(|p| p.is_file()));
    one(tile).or_else(|| one(!tile))
}

/// Steam's shop has a picture of most games, wherever they were bought.
/// This sends it the game's name, and nothing else.
fn find_picture(g: &Game) {
    let shop = std::env::var("SOFA_SHOP").unwrap_or_else(|_| "https://store.steampowered.com".into());
    let art = std::env::var("SOFA_SHOP").unwrap_or_else(|_| "https://cdn.cloudflare.steamstatic.com".into());
    let id = g.steam.map(u64::from).or_else(|| {
        let q = percent_encoding::utf8_percent_encode(&g.name, percent_encoding::NON_ALPHANUMERIC);
        let found = crate::live::get(&format!("{shop}/api/storesearch/?term={q}&l=english&cc=US"), 1 << 20)?;
        same_game(&serde_json::from_str(&found).ok()?, &g.name)
    });
    let Some(id) = id else { return };
    for (file, tile) in [("library_hero.jpg", false), ("header.jpg", true)] {
        if g.pictures[usize::from(tile)].is_none() {
            crate::shows::save(&format!("{art}/steam/apps/{id}/{file}"), &saved(&g.id, tile));
        }
    }
}

/// Only the very same name counts, because a wrong picture is worse than none.
fn same_game(found: &Value, name: &str) -> Option<u64> {
    let name = plain(name);
    let same = |i: &&Value| {
        let n = plain(i["name"].as_str().unwrap_or_default());
        // The shop has renamed a few since they were installed.
        [&name, &format!("{name}legacy"), &format!("{name}enhanced")].contains(&&n)
    };
    found["items"].as_array()?.iter().find(same)?["id"].as_u64()
}

/// Looks for games now and then, and for the pictures they lack.
pub async fn run(hub: Arc<Hub>) {
    let mut asked = std::collections::HashSet::new();
    loop {
        // An old computer has better things to do while a game is on.
        if hub.is_home() {
            hub.find_games().await;
            for g in hub.games() {
                if !g.art && asked.insert(g.id.clone()) {
                    let _ = tokio::task::spawn_blocking(move || find_picture(&g)).await;
                    hub.check_pictures();
                }
            }
        }
        if hub.is_home() && tokio::task::spawn_blocking(crate::store::pictures).await.unwrap_or(false) {
            hub.check_pictures();
        }
        tokio::select! {
            _ = tokio::time::sleep(Duration::from_secs(1800)) => {}
            _ = hub.new_games.notified() => {}
        }
    }
}

// ---------- opening ----------

/// The pages of the computer's own settings that a TV needs.
#[derive(Clone, Copy, Debug, PartialEq, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Settings {
    Wifi,
    Bluetooth,
    Display,
    Sound,
}

impl Settings {
    pub fn name(self) -> &'static str {
        match self {
            Self::Wifi => "Wi-Fi",
            Self::Bluetooth => "Bluetooth",
            Self::Display => "Display",
            Self::Sound => "Sound",
        }
    }

    pub fn open(self) -> String {
        let [windows, mac, linux] = match self {
            Self::Wifi => ["network-wifi", "wifi-settings-extension", "wifi"],
            Self::Bluetooth => ["bluetooth", "BluetoothSettings", "bluetooth"],
            Self::Display => ["display", "Displays-Settings.extension", "display"],
            Self::Sound => ["sound", "Sound-Settings.extension", "sound"],
        };
        if cfg!(windows) {
            format!("ms-settings:{windows}")
        } else if cfg!(target_os = "macos") {
            format!("x-apple.systempreferences:com.apple.{mac}")
        } else {
            format!("settings:{linux}")
        }
    }
}

/// Opens it the way a double click would.
#[cfg(windows)]
pub fn launch(what: &str) -> bool {
    #[link(name = "shell32")]
    unsafe extern "system" {
        fn ShellExecuteW(
            owner: *const u8,
            verb: *const u16,
            file: *const u16,
            args: *const u16,
            folder: *const u16,
            show: i32,
        ) -> isize;
    }
    #[link(name = "ole32")]
    unsafe extern "system" {
        fn CoInitializeEx(reserved: *const u8, how: u32) -> i32;
    }
    let file = Path::new(what);
    if file.is_absolute() && !file.exists() {
        return false;
    }
    let wide = |s: &str| s.encode_utf16().chain([0]).collect::<Vec<u16>>();
    // Many games look for their files in the folder they are started from.
    let folder = file.is_absolute().then(|| file.parent()).flatten().map(|p| wide(&p.to_string_lossy()));
    let (verb, target) = (wide("open"), wide(what));
    let null = std::ptr::null();
    // SAFETY: every string ends in zero and outlives the call, and the rest may be null.
    // Above 32 means it worked. 2 is single-threaded, which the shell wants.
    unsafe {
        CoInitializeEx(std::ptr::null(), 2);
        let folder = folder.as_ref().map_or(null, |f| f.as_ptr());
        ShellExecuteW(std::ptr::null(), verb.as_ptr(), target.as_ptr(), null, folder, 1) > 32
    }
}

#[cfg(unix)]
pub fn launch(what: &str) -> bool {
    if cfg!(target_os = "macos") {
        return start("open", what);
    }
    if let Some(page) = what.strip_prefix("settings:") {
        // Each desktop has its own, so the first one that is there and opens.
        let kde = match page {
            "wifi" => "kcm_networkmanagement",
            "bluetooth" => "kcm_bluetooth",
            "display" => "kcm_kscreen",
            _ => "kcm_pulseaudio",
        };
        return start("gnome-control-center", page)
            || start("cinnamon-settings", if page == "wifi" { "network" } else { page })
            || start("systemsettings", kde);
    }
    if what.ends_with(".desktop") {
        let id = Path::new(what).file_stem().unwrap_or_default().to_string_lossy().into_owned();
        return start("gtk-launch", &id) || std::process::Command::new("gio").args(["launch", what]).spawn().is_ok();
    }
    start("xdg-open", what)
}

/// Still going after a moment counts as opened, because some never return.
#[cfg(unix)]
fn start(program: &str, what: &str) -> bool {
    use std::os::unix::process::CommandExt;
    use std::process::{Command, Stdio};
    let child = Command::new(program)
        .arg(what)
        // Closing Sofa from a terminal shouldn't close the game with it.
        .process_group(0)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn();
    let Ok(mut child) = child else { return false };
    for _ in 0..25 {
        if let Ok(Some(s)) = child.try_wait() {
            return s.success();
        }
        std::thread::sleep(Duration::from_millis(100));
    }
    std::thread::spawn(move || child.wait());
    true
}

/// Whether any program from this folder is running.
pub fn running(folder: &Path) -> bool {
    let tidy = |s: &str| if cfg!(windows) { s.replace('/', "\\").to_lowercase() } else { s.to_string() };
    let folder = tidy(&folder.to_string_lossy());
    let folder = folder.trim_end_matches(['/', '\\']);
    if folder.len() < 4 {
        return false;
    }
    let inside = format!("{folder}{}", std::path::MAIN_SEPARATOR);
    programs_running().iter().any(|p| tidy(p).contains(&inside))
}

#[cfg(windows)]
fn programs_running() -> Vec<String> {
    #[link(name = "kernel32")]
    unsafe extern "system" {
        fn K32EnumProcesses(ids: *mut u32, bytes: u32, used: *mut u32) -> i32;
        fn OpenProcess(access: u32, inherit: i32, id: u32) -> *mut u8;
        fn QueryFullProcessImageNameW(process: *mut u8, flags: u32, name: *mut u16, len: *mut u32) -> i32;
        fn CloseHandle(handle: *mut u8) -> i32;
    }
    const NAME_ONLY: u32 = 0x1000;
    let (mut ids, mut used) = (vec![0u32; 8192], 0u32);
    // SAFETY: the size passed is the size of the buffer, in bytes.
    if unsafe { K32EnumProcesses(ids.as_mut_ptr(), (ids.len() * 4) as u32, &mut used) } == 0 {
        return vec![];
    }
    ids.truncate(used as usize / 4);
    let name = |&id: &u32| {
        // SAFETY: the handle is checked before use and closed once, and `len` is the buffer's length.
        unsafe {
            let p = OpenProcess(NAME_ONLY, 0, id);
            if p.is_null() {
                return None;
            }
            let (mut buf, mut len) = ([0u16; 1024], 1024u32);
            let ok = QueryFullProcessImageNameW(p, 0, buf.as_mut_ptr(), &mut len);
            CloseHandle(p);
            (ok != 0).then(|| String::from_utf16_lossy(&buf[..len as usize]))
        }
    };
    ids.iter().filter_map(name).collect()
}

#[cfg(target_os = "macos")]
fn programs_running() -> Vec<String> {
    let out = std::process::Command::new("ps").args(["-axo", "comm="]).output();
    out.map(|o| String::from_utf8_lossy(&o.stdout).lines().map(Into::into).collect()).unwrap_or_default()
}

#[cfg(not(any(windows, target_os = "macos")))]
fn programs_running() -> Vec<String> {
    // Windows games run inside another program here, which names them when it starts them.
    let one = |p: PathBuf| {
        let exe = std::fs::read_link(p.join("exe")).map(|e| e.to_string_lossy().into_owned()).unwrap_or_default();
        let line = std::fs::read(p.join("cmdline")).unwrap_or_default();
        format!("{exe}\n{}", String::from_utf8_lossy(&line))
    };
    std::fs::read_dir("/proc").into_iter().flatten().flatten().map(|p| one(p.path())).collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn steam_folder() -> PathBuf {
        let d = std::env::temp_dir().join(format!("sofa-steam-{}", crate::config::token()));
        let other = d.join("other");
        std::fs::create_dir_all(d.join("steamapps")).unwrap();
        std::fs::create_dir_all(other.join("steamapps")).unwrap();
        std::fs::create_dir_all(d.join("appcache/librarycache/271590/abc")).unwrap();
        std::fs::write(d.join("appcache/librarycache/271590/abc/library_hero.jpg"), "x").unwrap();
        let path = other.to_string_lossy().replace('\\', "\\\\");
        let lib = format!("\"libraryfolders\"\n{{\n\t\"1\"\n\t{{\n\t\t\"path\"\t\t\"{path}\"\n\t}}\n}}");
        std::fs::write(d.join("steamapps/libraryfolders.vdf"), lib).unwrap();
        let app = |id: u32, name: &str, flags: u32| {
            format!(
                "\"AppState\"\n{{\n\t\"appid\"\t\t\"{id}\"\n\t\"name\"\t\t\"{name}\"\n\t\"StateFlags\"\t\t\"{flags}\"\n\t\"installdir\"\t\t\"{name}\"\n}}"
            )
        };
        std::fs::write(d.join("steamapps/appmanifest_271590.acf"), app(271590, "Grand Theft Auto V", 4)).unwrap();
        std::fs::write(
            d.join("steamapps/appmanifest_228980.acf"),
            app(228980, "Steamworks Common Redistributables", 4),
        )
        .unwrap();
        std::fs::write(d.join("steamapps/appmanifest_10.acf"), app(10, "Half There", 1026)).unwrap();
        std::fs::write(other.join("steamapps/appmanifest_620.acf"), app(620, "Portal 2", 4)).unwrap();
        d
    }

    #[test]
    fn finds_steam_games_in_every_library() {
        let d = steam_folder();
        let (g, _) = tidy((steam(&d), vec![]));
        assert_eq!(g.iter().map(|g| g.name.as_str()).collect::<Vec<_>>(), ["Grand Theft Auto V", "Portal 2"]);
        assert_eq!(g[0].open, "steam://rungameid/271590");
        assert_eq!(g[1].folder, Some(d.join("other/steamapps/common/Portal 2")));
        assert!(picture(&g[0], true).unwrap().ends_with("abc/library_hero.jpg"), "one picture does for both");
        std::fs::remove_dir_all(d).unwrap();
    }

    #[test]
    fn epic_games_without_their_extras() {
        let m = |app: &str, main: &str| {
            json!({"AppName": app, "MainGameAppName": main, "DisplayName": "Grand Theft Auto V", "CatalogNamespace": "n",
                "CatalogItemId": "i", "InstallLocation": "D:\\Games\\GTAV", "AppCategories": ["public", "games"]})
        };
        let g = epic_game(&m("a", "a")).unwrap();
        assert_eq!(g.open, "com.epicgames.launcher://apps/n%3Ai%3Aa?action=launch&silent=true");
        assert!(epic_game(&m("b", "a")).is_none());
        assert!(epic(Path::new("/nowhere")).is_empty());
    }

    #[test]
    fn reads_what_windows_says() {
        let v = json!({"steam": null, "data": "C:\\nowhere", "games": [
            {"name": "Grand Theft Auto V", "from": "Rockstar Games", "open": "D:\\GTAV\\PlayGTAV.exe", "dir": "D:\\GTAV"},
            {"name": "GRAND THEFT AUTO V™", "from": "GOG", "open": "x", "dir": null}, {"name": "", "open": "y"}],
            "programs": [{"name": "Notepad", "open": "shell:AppsFolder\\n"}, {"name": "Grand Theft Auto V", "open": "z"}]});
        let (g, p) = tidy(from_windows(&v));
        assert_eq!((g.len(), p.len()), (1, 1));
        assert_eq!(g[0].from, "Rockstar Games");
        assert_eq!(p[0].name, "Notepad");
    }

    #[test]
    fn linux_menu_entries() {
        let p = Path::new("/a/supertux.desktop");
        let e = "[Desktop Entry]\nType=Application\nName=SuperTux\nExec=supertux2\nCategories=Game;Arcade;\n[Desktop Action x]\nName=No";
        let (g, game) = desktop(p, e).unwrap();
        assert!(game && g.name == "SuperTux");
        assert!(desktop(p, &e.replace("Exec=supertux2", "Exec=steam steam://rungameid/1")).is_none());
        assert!(desktop(p, &format!("{}\nNoDisplay=true", e.split("\n[Desktop A").next().unwrap())).is_none());
        assert!(!desktop(p, &e.replace("Game;", "")).unwrap().1);
    }

    #[test]
    fn only_the_same_game_lends_its_picture() {
        let v = json!({"items": [{"name": "Grand Theft Auto IV", "id": 1}, {"name": "Grand Theft Auto V Legacy", "id": 2}]});
        assert_eq!(same_game(&v, "Grand Theft Auto V"), Some(2));
        assert_eq!(same_game(&v, "Portal"), None);
    }

    #[test]
    fn knows_what_is_running() {
        let me = std::env::current_exe().unwrap();
        assert!(running(me.parent().unwrap()));
        assert!(!running(&std::env::temp_dir().join("sofa-not-a-game")));
        assert!(!running(Path::new("/")), "the whole disk is not a game");
    }

    #[test]
    fn the_real_scan_comes_back() {
        let (games, programs) = tidy(system());
        assert!(games.len() <= MAX && programs.iter().all(|p| !p.open.is_empty()));
        if cfg!(windows) {
            assert!(!programs.is_empty(), "Windows always has a Start menu");
        }
    }
}
