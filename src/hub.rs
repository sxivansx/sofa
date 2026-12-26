//! What the TV is doing now, and everything a phone may ask of it.
use crate::browser::{Cmd, Key};
use crate::config::{self, App, Config, Nav};
use crate::input::{self, Do};
use crate::installed::{self, Game};
use crate::live::{self, Channel};
use crate::media::{self, Video};
use crate::phone::{Offer, Phones};
use crate::power::{self, Power};
use crate::shows::Show;
use crate::store;
use crate::volume;
use crate::weather::{self, Weather};
use crate::youtube;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::{HashMap, VecDeque};
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};
use tokio::sync::{broadcast, mpsc};

const MAX_QUEUE: usize = 60;
const MAX_PER_GUEST: usize = 5;

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Role {
    /// Sofa's own page on the TV.
    Tv,
    /// The owner's phone: may do everything.
    Host,
    /// A visitor's phone: may only add to the queue.
    Guest,
}

#[derive(Clone, Debug, PartialEq, Serialize)]
#[serde(rename_all = "lowercase", tag = "at")]
pub enum Screen {
    Home,
    App {
        name: String,
    },
    Queue,
    Video {
        id: String,
    },
    /// A photo or video that is on a phone.
    Phone {
        id: String,
    },
    Live {
        id: String,
    },
    /// Something a phone app cast here.
    Cast {
        id: String,
    },
    Game {
        id: String,
    },
    /// A game installed on this computer, in a window of its own.
    Program {
        id: String,
        name: String,
    },
    Sleep,
}

/// Games that come with Sofa. Their names and pictures are in ui/games.js.
const GAMES: &[&str] = &["hairpin"];
const PLAYERS: usize = 2;

/// A phone that is playing.
struct Player {
    n: usize,
    connection: u64,
    /// Lets a phone that dropped off the Wi-Fi take its own seat back.
    key: String,
    name: String,
}

#[derive(Clone, Debug, Serialize)]
pub struct Cast {
    pub id: String,
    pub url: String,
    pub title: String,
    /// "photo", "video" or "audio".
    pub kind: &'static str,
}

#[derive(Clone, Debug, Serialize)]
pub struct Item {
    pub id: u64,
    pub video: String,
    pub title: String,
    pub by: String,
}

/// A typing field on the TV. What is in it never leaves the page.
#[derive(Clone, Debug, PartialEq, Deserialize, Serialize)]
pub struct Field {
    id: u32,
    name: String,
    /// A password, so the phone hides it too.
    secret: bool,
    back: bool,
    next: bool,
    more: bool,
}

/// Everything a page may send. Unknown or badly formed messages are dropped.
#[derive(Debug, Deserialize)]
#[serde(tag = "t", rename_all = "snake_case")]
pub enum Msg {
    Key {
        k: String,
    },
    Text {
        s: String,
    },
    Backspace,
    Move {
        x: f64,
        y: f64,
    },
    Click,
    /// A tap on the picture of the TV, from 0 to 1 each way.
    Tap {
        x: f64,
        y: f64,
    },
    /// Put a message on the TV, now or in a while.
    Say {
        text: String,
        #[serde(default)]
        minutes: u32,
    },
    CancelSay {
        id: u64,
    },
    /// Look for this on YouTube's TV page.
    Search {
        q: String,
    },
    City {
        name: String,
    },
    Channels {
        from: String,
    },
    PlayChannel {
        id: String,
    },
    StepChannel {
        by: i32,
    },
    Power {
        what: Power,
    },
    Subtitles,
    /// The episode after the one that is on.
    NextVideo,
    Scroll {
        y: f64,
    },
    Home,
    Volume {
        v: String,
    },
    OpenApp {
        id: String,
    },
    /// A pasted link: a YouTube link plays now, anything else opens as a page.
    OpenLink {
        url: String,
        /// What the phone's search already knows it is called.
        #[serde(default)]
        title: String,
    },
    Add {
        url: String,
        by: String,
        #[serde(default)]
        title: String,
    },
    Remove {
        id: u64,
    },
    PlayItem {
        id: u64,
    },
    Next,
    PlayQueue,
    PlayVideo {
        id: String,
    },
    OpenGame {
        id: String,
    },
    /// To the next typing field, or the one before. 0 presses Enter.
    Field {
        step: i32,
    },
    /// Open the computer's own settings.
    OpenSettings {
        what: installed::Settings,
    },
    /// Open a game installed on this computer.
    OpenInstalled {
        id: String,
    },
    /// Put a program with the games, or take one off.
    AddGame {
        id: String,
    },
    RemoveGame {
        id: String,
    },
    /// Download one of the free games.
    GetGame {
        id: String,
    },
    /// Take a seat in the game. This and the next two are handled where the
    /// connection is known.
    Join {
        name: String,
        key: String,
    },
    Leave,
    /// Where the controller is, from -1 to 1 each way.
    Pad {
        x: f64,
        y: f64,
    },
    /// Something for a player's own phone, from the TV page.
    Feel {
        p: usize,
        #[serde(default)]
        bump: u32,
        #[serde(default)]
        text: String,
    },
    Look {
        how: crate::config::Look,
    },
    /// Files on this phone. Handled where the connection is known.
    Offer {
        files: Vec<Offer>,
    },
    ShowPhone {
        id: String,
    },
    /// The next or previous of those files.
    StepPhone {
        by: i32,
    },
    StopPhone,
    /// Save a phone's file on this computer.
    KeepPhone {
        id: String,
    },
    Speed {
        x: f64,
    },
    /// Jump to this many seconds in whatever is playing.
    Seek {
        at: f64,
    },
    Sleep {
        minutes: u32,
    },
    Settings {
        name: String,
        accent: String,
        idle_minutes: u32,
    },
    Autostart {
        how: crate::autostart::Autostart,
    },
    /// Clicks from the TV when moving around.
    Sounds {
        on: bool,
    },
    AddApp {
        name: String,
        url: String,
    },
    RemoveApp {
        id: String,
    },
    MoveApp {
        id: String,
        up: bool,
    },
    NewGuestCode,
    Rescan,
    // Only from the TV page.
    Progress {
        id: String,
        at: f64,
        length: f64,
        playing: bool,
    },
    Ended {
        id: u64,
    },
    Failed {
        id: u64,
    },
}

struct State {
    config: Config,
    screen: Screen,
    now: Option<Item>,
    queue: VecDeque<Item>,
    next_id: u64,
    videos: Vec<Video>,
    photos: Vec<PathBuf>,
    resume: HashMap<String, (f64, f64)>,
    progress: Option<(f64, f64, bool)>,
    /// Unix seconds.
    sleep_at: Option<u64>,
    /// The TV page reloads when an app closes, which is when most messages are
    /// sent, so it can ask for the last one again.
    last_toast: Option<(Instant, String)>,
    last_say: Option<(Instant, Value)>,
    channels: Arc<Vec<Channel>>,
    /// New on streaming, and how often that has changed.
    shows: (u32, Arc<Vec<Show>>),
    weather: Option<Weather>,
    /// Messages for later: when, which, and what.
    later: Vec<(u64, u64, String)>,
    cast: Option<Cast>,
    volume: (u8, bool),
    pairing: Pairing,
    players: Vec<Player>,
    /// Installed games, and other programs that could be added to them.
    games: Vec<Game>,
    programs: Vec<Game>,
    /// Free games being downloaded, in order.
    getting: VecDeque<String>,
    /// How far the first of them is, out of 100, once that is known.
    got: Option<u8>,
    /// Sofa has just started and asks which home screen to show.
    choosing: bool,
    field: Option<Field>,
    /// Counts what was opened, so an old watcher knows it is out of date.
    opened: u64,
}

/// A phone app asks, the TV shows four digits, and the phone sends them back.
#[derive(Default)]
struct Pairing {
    code: Option<(String, Instant)>,
    wrong: u32,
    blocked: Option<Instant>,
}

const CODE_LASTS: Duration = Duration::from_secs(120);

pub struct Hub {
    pub phones: Arc<Phones>,
    pub dir: PathBuf,
    pub tv_token: String,
    pub base: String,
    state: Mutex<State>,
    browser: mpsc::Sender<Cmd>,
    /// `None` means the state changed; a value is a one-off message for the TV.
    pub events: broadcast::Sender<Option<Value>>,
    quiet: bool,
    /// The weather is wanted for somewhere else.
    pub new_place: tokio::sync::Notify,
    /// Look for installed games again.
    pub new_games: tokio::sync::Notify,
}

pub fn unix() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).unwrap_or_default().as_secs()
}

fn clip(s: &str, n: usize) -> String {
    s.trim().chars().filter(|c| !c.is_control()).take(n).collect()
}

fn qr(text: &str) -> String {
    use qrcode::render::svg;
    qrcode::QrCode::new(text)
        .map(|c| c.render::<svg::Color>().min_dimensions(240, 240).quiet_zone(false).build())
        .unwrap_or_default()
}

impl Hub {
    /// `quiet` leaves the computer's volume alone, for tests.
    pub fn new(dir: PathBuf, config: Config, base: String, browser: mpsc::Sender<Cmd>, quiet: bool) -> Self {
        let resume = std::fs::read(dir.join("resume.json"))
            .ok()
            .and_then(|b| serde_json::from_slice(&b).ok())
            .unwrap_or_default();
        let state = State {
            config,
            screen: Screen::Home,
            now: None,
            queue: VecDeque::new(),
            next_id: 1,
            videos: vec![],
            photos: vec![],
            resume,
            progress: None,
            sleep_at: None,
            last_toast: None,
            last_say: None,
            channels: Default::default(),
            shows: Default::default(),
            weather: None,
            later: vec![],
            cast: None,
            volume: (100, false),
            pairing: Pairing::default(),
            players: vec![],
            games: vec![],
            programs: vec![],
            getting: VecDeque::new(),
            got: None,
            choosing: true,
            field: None,
            opened: 0,
        };
        Self {
            phones: Phones::new(&dir),
            dir,
            tv_token: config::token(),
            base,
            state: Mutex::new(state),
            browser,
            events: broadcast::channel(256).0,
            quiet,
            new_place: Default::default(),
            new_games: Default::default(),
        }
    }

    pub fn config(&self) -> Config {
        self.state.lock().unwrap().config.clone()
    }

    pub fn tv_url(&self) -> String {
        format!("http://127.0.0.1:{}/tv#{}", self.config().port, self.tv_token)
    }

    pub fn role(&self, token: &str) -> Option<Role> {
        let s = self.state.lock().unwrap();
        if token == self.tv_token {
            Some(Role::Tv)
        } else if token == s.config.host_token {
            Some(Role::Host)
        } else if token == s.config.guest_token {
            Some(Role::Guest)
        } else {
            None
        }
    }

    /// Shows a code on the TV. False when someone has been guessing.
    pub fn start_pairing(self: &Arc<Self>) -> bool {
        let code = {
            let mut s = self.state.lock().unwrap();
            if s.pairing.blocked.is_some_and(|b| b.elapsed() < Duration::from_secs(60)) {
                return false;
            }
            // Asking again shows the same code, so it can't be used to get more guesses.
            match &s.pairing.code {
                Some((c, at)) if at.elapsed() < CODE_LASTS => c.clone(),
                _ => {
                    let mut b = [0u8; 4];
                    getrandom::fill(&mut b).expect("the system has no random source");
                    let c = format!("{:04}", u32::from_le_bytes(b) % 10_000);
                    s.pairing = Pairing { code: Some((c.clone(), Instant::now())), wrong: 0, blocked: None };
                    c
                }
            }
        };
        if matches!(self.state.lock().unwrap().screen, Screen::App { .. }) {
            self.say(&format!("Code for your phone: {code}"), true);
        }
        self.changed();
        let hub = self.clone();
        tokio::spawn(async move {
            tokio::time::sleep(CODE_LASTS + Duration::from_secs(1)).await;
            hub.changed();
        });
        true
    }

    /// The owner's code, for the right digits. Five wrong ones end it for a minute.
    pub fn finish_pairing(&self, digits: &str) -> Option<String> {
        let mut s = self.state.lock().unwrap();
        let (code, at) = s.pairing.code.clone()?;
        if at.elapsed() >= CODE_LASTS {
            return None;
        }
        if digits != code {
            s.pairing.wrong += 1;
            if s.pairing.wrong >= 5 {
                s.pairing = Pairing { code: None, wrong: 0, blocked: Some(Instant::now()) };
            }
            drop(s);
            self.changed();
            return None;
        }
        s.pairing = Pairing::default();
        let token = s.config.host_token.clone();
        drop(s);
        self.changed();
        Some(token)
    }

    pub fn video_path(&self, id: &str) -> Option<PathBuf> {
        self.state.lock().unwrap().videos.iter().find(|v| v.id == id).map(|v| v.path.clone())
    }

    pub fn photo_path(&self, n: usize) -> Option<PathBuf> {
        self.state.lock().unwrap().photos.get(n).cloned()
    }

    /// Remember that the owner's phone has connected.
    pub fn paired(&self) {
        if !self.config().paired {
            self.edit_config(|c| c.paired = true);
        }
    }

    fn changed(&self) {
        {
            // Opening something is an answer too.
            let mut s = self.state.lock().unwrap();
            s.choosing &= s.screen == Screen::Home;
        }
        let _ = self.events.send(None);
    }

    /// What was said while the TV page was still loading.
    pub fn missed_say(&self) -> Option<Value> {
        let s = self.state.lock().unwrap();
        let (at, v) = s.last_say.as_ref()?;
        (at.elapsed() < Duration::from_secs(6)).then(|| v.clone())
    }

    pub fn missed_toast(&self) -> Option<Value> {
        let s = self.state.lock().unwrap();
        let (at, text) = s.last_toast.as_ref()?;
        (at.elapsed() < Duration::from_secs(4)).then(|| json!({"ev": "toast", "text": text}))
    }

    /// Say it on top of an app, whose page doesn't get Sofa's own messages.
    fn note(&self, text: &str) {
        if matches!(self.state.lock().unwrap().screen, Screen::App { .. }) {
            let _ = self.browser.try_send(Cmd::Note(text.into()));
        }
    }

    pub async fn screenshot(&self) -> Option<Vec<u8>> {
        let (tx, rx) = tokio::sync::oneshot::channel();
        self.send(Cmd::Shot(tx)).await;
        tokio::time::timeout(Duration::from_secs(4), rx).await.ok()?.ok()
    }

    pub fn toast(&self, text: &str) {
        self.note(text);
        self.state.lock().unwrap().last_toast = Some((Instant::now(), text.into()));
        let _ = self.events.send(Some(json!({"ev": "toast", "text": text})));
    }

    /// The browser is back on Sofa's own page without being asked.
    pub fn left_app(&self) {
        let mut s = self.state.lock().unwrap();
        if matches!(s.screen, Screen::App { .. } | Screen::Program { .. }) {
            s.screen = Screen::Home;
        }
        drop(s);
        self.changed();
    }

    pub async fn rescan(&self) {
        let (cfg, resume) = {
            let s = self.state.lock().unwrap();
            (s.config.clone(), s.resume.clone())
        };
        let found = tokio::task::spawn_blocking(move || {
            (media::videos(&cfg.media_dirs, &resume), media::photos(cfg.photo_dir.as_deref()))
        })
        .await;
        if let Ok((videos, photos)) = found {
            let mut s = self.state.lock().unwrap();
            s.videos = videos;
            s.photos = photos;
            drop(s);
            self.changed();
        }
    }

    /// What one page is allowed to see.
    pub fn view(&self, role: Role) -> Value {
        let s = self.state.lock().unwrap();
        let mut v = json!({
            "ev": "state",
            "role": match role { Role::Tv => "tv", Role::Host => "host", Role::Guest => "guest" },
            "name": s.config.name,
            "accent": s.config.accent,
            "now": s.now,
            "queue": s.queue,
        });
        if let Screen::Game { id } = &s.screen {
            v["game"] = json!(id);
            v["players"] = s.players.iter().map(|p| json!({"n": p.n, "name": p.name})).collect();
        }
        if role == Role::Guest {
            return v;
        }
        v["screen"] = json!(s.screen);
        v["apps"] = json!(s.config.apps);
        v["installed"] = json!(s.games);
        v["field"] = json!(s.field.as_ref().filter(|_| matches!(s.screen, Screen::App { .. })));
        v["got"] = json!([s.getting.front(), s.got]);
        v["free"] = json!(store::offers(&s.games, s.getting.iter()));
        v["videos"] = json!(s.videos);
        v["phone"] = json!(self.phones.list().iter().map(|f| json!(**f)).collect::<Vec<_>>());
        v["cast"] = json!(s.cast);
        v["shows"] = json!(s.shows.0);
        v["autostart"] = json!(s.config.autostart);
        v["sounds"] = json!(s.config.sounds);
        v["choosing"] = json!(s.choosing && s.config.paired && s.screen == Screen::Home);
        v["look"] = json!(s.config.look);
        v["weather"] = json!(s.weather);
        v["city"] = json!(s.config.place.name);
        v["later"] = json!(s.later);
        v["channels"] = json!([s.channels.len(), media::hash(&s.config.channels).to_string()]);
        if let Screen::Live { id } = &s.screen {
            v["channel"] = json!(s.channels.iter().find(|c| c.id == *id));
        }
        v["volume"] = json!(s.volume);
        v["os"] = json!(std::env::consts::OS);
        v["progress"] = json!(s.progress);
        v["sleep_at"] = json!(s.sleep_at);
        v["idle_minutes"] = json!(s.config.idle_minutes);
        let guest = format!("{}/#{}", self.base, s.config.guest_token);
        if role == Role::Tv {
            v["photos"] = json!(s.photos.len());
            v["paired"] = json!(s.config.paired);
            v["code"] = json!(s.pairing.code.as_ref().filter(|c| c.1.elapsed() < CODE_LASTS).map(|c| &c.0));
            v["address"] = json!(self.base);
            v["host_qr"] = json!(qr(&format!("{}/#{}", self.base, s.config.host_token)));
            v["guest_qr"] = json!(qr(&guest));
        } else {
            v["guest_link"] = json!(guest);
        }
        v
    }

    async fn send(&self, cmd: Cmd) {
        let _ = self.browser.send(cmd).await;
    }

    pub async fn quit(&self) {
        self.send(Cmd::Quit).await;
    }

    async fn show(&self, screen: Screen) {
        {
            let mut s = self.state.lock().unwrap();
            s.screen = screen;
            s.field = None;
        }
        self.changed();
        self.send(Cmd::Home).await;
    }

    pub async fn go_home(&self) {
        self.show(Screen::Home).await;
    }

    pub fn on_youtube(&self) -> bool {
        matches!(&self.state.lock().unwrap().screen, Screen::App { name } if name == "YouTube")
    }

    /// Tell the player on the TV page to do something.
    pub fn player(&self, action: &str, at: f64) {
        let _ = self.events.send(Some(json!({"ev": "player", "do": action, "at": at})));
    }

    /// Get something ready to play. Apps send the address first and "play" after.
    pub async fn cast_set(&self, url: String, title: &str, kind: &'static str) {
        let cast = Cast { id: config::token(), url, title: clip(title, 100), kind };
        let showing = {
            let mut s = self.state.lock().unwrap();
            s.cast = Some(cast);
            s.progress = None;
            matches!(s.screen, Screen::Cast { .. })
        };
        // Swiping through photos sends one address after another.
        if showing {
            self.cast_play().await;
        }
    }

    pub async fn cast_play(&self) -> bool {
        let (id, on) = {
            let s = self.state.lock().unwrap();
            let Some(c) = &s.cast else { return false };
            (c.id.clone(), matches!(&s.screen, Screen::Cast { id } if *id == c.id))
        };
        if on {
            self.player("play", 0.0);
        } else {
            self.state.lock().unwrap().progress = None;
            self.show(Screen::Cast { id }).await;
        }
        true
    }

    pub async fn cast_stop(&self) {
        let on = matches!(self.state.lock().unwrap().screen, Screen::Cast { .. });
        if on {
            self.show(Screen::Home).await;
        }
    }

    /// In DLNA's words, what is cast, and how far along it is.
    pub fn cast_status(&self) -> (&'static str, Option<Cast>, (f64, f64)) {
        let s = self.state.lock().unwrap();
        let state = match (&s.cast, &s.screen, &s.progress) {
            (None, ..) => "NO_MEDIA_PRESENT",
            (Some(c), Screen::Cast { .. }, _) if c.kind == "photo" => "PLAYING",
            (_, Screen::Cast { .. }, None) => "TRANSITIONING",
            (_, Screen::Cast { .. }, Some((.., true))) => "PLAYING",
            (_, Screen::Cast { .. }, _) => "PAUSED_PLAYBACK",
            _ => "STOPPED",
        };
        let at = match (&s.screen, s.progress) {
            (Screen::Cast { .. }, Some((at, length, _))) => (at, length),
            _ => (0.0, 0.0),
        };
        (state, s.cast.clone(), at)
    }

    pub fn channels(&self) -> Arc<Vec<Channel>> {
        self.state.lock().unwrap().channels.clone()
    }

    pub async fn load_channels(&self) -> Result<(), String> {
        let from = self.config().channels;
        let list =
            tokio::task::spawn_blocking(move || live::load(&from)).await.map_err(|_| "Can't open that list")??;
        self.state.lock().unwrap().channels = Arc::new(list);
        self.changed();
        Ok(())
    }

    pub fn shows(&self) -> Arc<Vec<Show>> {
        self.state.lock().unwrap().shows.1.clone()
    }

    /// The typing field in use on the TV, which a page just told us.
    pub fn field(&self, field: Option<Field>) {
        let field = field.map(|f| Field { name: clip(&f.name, 40), ..f });
        {
            let mut s = self.state.lock().unwrap();
            if s.field == field {
                return;
            }
            s.field = field;
        }
        self.changed();
    }

    fn is_program(&self) -> bool {
        matches!(self.state.lock().unwrap().screen, Screen::Program { .. })
    }

    /// A button on a game controller, pressed while an app is open.
    pub fn controller(self: &Arc<Self>, button: String) {
        let msg = match button.as_str() {
            "home" => Msg::Home,
            "louder" => Msg::Volume { v: "up".into() },
            "quieter" => Msg::Volume { v: "down".into() },
            _ => Msg::Key { k: button },
        };
        let hub = self.clone();
        tokio::spawn(async move { hub.handle(Role::Host, msg).await });
    }

    pub fn is_home(&self) -> bool {
        self.state.lock().unwrap().screen == Screen::Home
    }

    pub fn games(&self) -> Vec<Game> {
        self.state.lock().unwrap().games.clone()
    }

    pub fn programs(&self) -> Vec<Game> {
        self.state.lock().unwrap().programs.clone()
    }

    pub fn game(&self, id: &str) -> Option<Game> {
        self.state.lock().unwrap().games.iter().find(|g| g.id == id).cloned()
    }

    fn has_game(&self, id: &str) -> bool {
        let s = self.state.lock().unwrap();
        s.games.iter().chain(&s.programs).any(|g| store::is(id, &g.name))
    }

    pub async fn find_games(&self) {
        let Ok((mut games, mut programs)) = tokio::task::spawn_blocking(installed::scan).await else { return };
        let cfg = self.config();
        let (hidden, shown): (Vec<_>, Vec<_>) = games.into_iter().partition(|g| cfg.hidden_games.contains(&g.id));
        games = shown;
        programs.retain(|p| cfg.games.iter().all(|g| g.open != p.open));
        programs.splice(0..0, hidden);
        games.extend(cfg.games.iter().map(Game::picked));
        {
            let mut s = self.state.lock().unwrap();
            s.games = games;
            s.programs = programs;
        }
        self.check_pictures();
    }

    fn got(&self, percent: u8) {
        self.state.lock().unwrap().got = Some(percent);
        self.changed();
    }

    async fn get_games(self: &Arc<Self>) {
        loop {
            let Some(id) = self.state.lock().unwrap().getting.front().cloned() else { return };
            let (quiet, far, new) = (self.quiet, self.clone(), id.clone());
            let done = tokio::task::spawn_blocking(move || {
                let Some(game) = store::find(&id) else { return Ok(String::new()) };
                if quiet {
                    far.got(42);
                    std::thread::sleep(Duration::from_secs(1));
                    return Err(format!("{} didn't download", game.name));
                }
                store::install(game, |n| far.got(n)).map(|()| format!("{} is ready to play", game.name))
            });
            let said = done.await.unwrap_or_else(|_| Err("That didn't download".into()));
            if said.is_ok() {
                // The system may need a moment before it lists a new game.
                for _ in 0..15 {
                    self.find_games().await;
                    if self.has_game(&new) {
                        break;
                    }
                    tokio::time::sleep(Duration::from_secs(2)).await;
                }
                self.new_games.notify_one();
            }
            {
                let mut s = self.state.lock().unwrap();
                s.getting.pop_front();
                s.got = None;
            }
            let (Ok(text) | Err(text)) = said;
            self.toast(&text);
            self.changed();
        }
    }

    /// See which games have a picture by now.
    pub fn check_pictures(&self) {
        for g in &mut self.state.lock().unwrap().games {
            g.art = installed::picture(g, true).is_some();
        }
        self.changed();
    }

    /// Opens a game in a window of its own, steps aside for it, and comes back when it closes.
    async fn open_installed(self: &Arc<Self>, game: Game) {
        let mine = {
            let mut s = self.state.lock().unwrap();
            s.opened += 1;
            s.opened
        };
        let screen = Screen::Program { id: game.id.clone(), name: game.name.clone() };
        self.show(screen.clone()).await;
        self.send(Cmd::Behind).await;
        let hub = self.clone();
        tokio::spawn(async move {
            let still = || {
                let s = hub.state.lock().unwrap();
                s.opened == mine && s.screen == screen
            };
            let on = async || {
                let Some(f) = game.folder.clone() else { return false };
                tokio::task::spawn_blocking(move || installed::running(&f)).await.unwrap_or(false)
            };
            // Going back to a game that is still open only needs Sofa out of the way.
            if !hub.quiet && !on().await {
                let what = game.open.clone();
                if !tokio::task::spawn_blocking(move || installed::launch(&what)).await.unwrap_or(false) {
                    if still() {
                        hub.show(Screen::Home).await;
                        hub.toast(&format!("{} didn't open", game.name));
                    }
                    return;
                }
            }
            // Its picture stays up until it has something to show, but never for long.
            // Without a folder there is no telling, so just give it a moment.
            for _ in 0..if game.folder.is_some() { 6 } else { 2 } {
                tokio::time::sleep(Duration::from_secs(1)).await;
                if on().await {
                    break;
                }
            }
            if !still() {
                return;
            }
            hub.send(Cmd::Aside).await;
            // Launchers start and stop a few programs on the way in, so only a game
            // that has been on for a while, and then gone for a while, has been closed.
            let (mut played, mut gone) = (0, 0);
            loop {
                let mut held = 0;
                for _ in 0..12 {
                    tokio::time::sleep(Duration::from_millis(250)).await;
                    held = if input::wants_home() { held + 1 } else { 0 };
                    if held >= 3 && still() {
                        return hub.show(Screen::Home).await;
                    }
                }
                if !still() {
                    return;
                }
                if on().await {
                    (played, gone) = (played + 1, 0);
                } else {
                    gone += 1;
                }
                if played >= 15 && gone >= 3 {
                    return hub.show(Screen::Home).await;
                }
            }
        });
    }

    pub fn set_shows(&self, list: Vec<Show>) {
        {
            let mut s = self.state.lock().unwrap();
            s.shows = (s.shows.0 + 1, Arc::new(list));
        }
        self.changed();
    }

    pub fn set_weather(&self, w: Option<Weather>) {
        self.state.lock().unwrap().weather = w;
        self.changed();
    }

    /// A phone takes a seat in the game that is on. Returns which one.
    pub fn join(&self, connection: u64, name: &str, key: &str) -> Result<usize, String> {
        let n = {
            let mut s = self.state.lock().unwrap();
            if !matches!(s.screen, Screen::Game { .. }) {
                return Err("No game is on".into());
            }
            let key = clip(key, 40);
            let name = clip(name, 24);
            match s.players.iter_mut().find(|p| p.connection == connection || (!key.is_empty() && p.key == key)) {
                Some(p) => {
                    p.connection = connection;
                    p.name = name;
                    p.n
                }
                None => {
                    let free = (0..PLAYERS).find(|n| s.players.iter().all(|p| p.n != *n));
                    let n = free.ok_or("Both seats are taken")?;
                    s.players.push(Player { n, connection, key, name });
                    s.players.sort_by_key(|p| p.n);
                    n
                }
            }
        };
        self.changed();
        Ok(n)
    }

    pub fn leave(&self, connection: u64) {
        let left = {
            let mut s = self.state.lock().unwrap();
            let before = s.players.len();
            s.players.retain(|p| p.connection != connection);
            s.players.len() != before
        };
        if left {
            self.changed();
        }
    }

    pub fn pad(&self, connection: u64, x: f64, y: f64) {
        let n = self.state.lock().unwrap().players.iter().find(|p| p.connection == connection).map(|p| p.n);
        if let Some(n) = n.filter(|_| x.is_finite() && y.is_finite()) {
            let v = json!({"ev": "pad", "p": n, "x": x.clamp(-1.0, 1.0), "y": y.clamp(-1.0, 1.0)});
            let _ = self.events.send(Some(v));
        }
    }

    fn say(&self, text: &str, ring: bool) {
        let v = json!({"ev": "say", "text": text, "ring": ring});
        {
            // Over an app the note shows it, so it isn't repeated on the home screen.
            let mut s = self.state.lock().unwrap();
            let on_app = matches!(s.screen, Screen::App { .. });
            s.last_say = (!on_app).then(|| (Instant::now(), v.clone()));
        }
        let _ = self.events.send(Some(v));
        self.note(text);
    }

    pub fn cast_volume(&self) -> (u8, bool) {
        self.state.lock().unwrap().volume
    }

    pub fn set_cast_volume(&self, level: Option<u8>, mute: Option<bool>) {
        {
            let v = &mut self.state.lock().unwrap().volume;
            *v = (level.unwrap_or(v.0), mute.unwrap_or(v.1));
        }
        self.changed();
    }

    pub async fn show_phone(&self, id: &str) -> Result<(), String> {
        let f = self.phones.get(id).ok_or("Choose that file again")?;
        self.phones.fetch_ahead(&f);
        self.show(Screen::Phone { id: f.id.clone() }).await;
        Ok(())
    }

    async fn play(&self, item: Item) {
        {
            let mut s = self.state.lock().unwrap();
            s.now = Some(item);
            s.progress = None;
        }
        self.show(Screen::Queue).await;
    }

    async fn next(&self) {
        let item = self.state.lock().unwrap().queue.pop_front();
        match item {
            Some(i) => self.play(i).await,
            None => {
                {
                    let mut s = self.state.lock().unwrap();
                    s.now = None;
                    s.progress = None;
                }
                self.changed();
            }
        }
    }

    fn item(&self, video: String, by: &str) -> Item {
        let mut s = self.state.lock().unwrap();
        let id = s.next_id;
        s.next_id += 1;
        Item { id, video, title: "YouTube video".into(), by: clip(by, 24) }
    }

    /// Look the title up in the background, so adding a video never waits.
    fn fetch_title(self: &Arc<Self>, id: u64, video: String) {
        let hub = self.clone();
        tokio::spawn(async move {
            let Ok(Some(title)) = tokio::task::spawn_blocking(move || youtube::title(&video)).await else { return };
            {
                let mut s = hub.state.lock().unwrap();
                let State { queue, now, .. } = &mut *s;
                if let Some(i) = queue.iter_mut().chain(now.iter_mut()).find(|i| i.id == id) {
                    i.title = title;
                }
            }
            hub.changed();
        });
    }

    fn edit_config(&self, f: impl FnOnce(&mut Config)) {
        let cfg = {
            let mut s = self.state.lock().unwrap();
            f(&mut s.config);
            s.config.clone()
        };
        if let Err(e) = config::save(&self.dir, &cfg) {
            eprintln!("can't save settings: {e:#}");
        }
        self.changed();
    }

    fn save_resume(&self) {
        let data = serde_json::to_vec(&self.state.lock().unwrap().resume).unwrap_or_default();
        if let Err(e) = config::write_private(&self.dir.join("resume.json"), &data) {
            eprintln!("can't save watch progress: {e:#}");
        }
    }

    /// Act on one message. An `Err` is a sentence to show the person who sent it.
    pub async fn handle(self: &Arc<Self>, role: Role, msg: Msg) -> Result<(), String> {
        let allowed = match role {
            Role::Host => {
                !matches!(msg, Msg::Progress { .. } | Msg::Ended { .. } | Msg::Failed { .. } | Msg::Feel { .. })
            }
            Role::Guest => matches!(msg, Msg::Add { .. }),
            Role::Tv => true,
        };
        if !allowed {
            return Err("Only the host can do that".into());
        }
        // Something else is on the screen, so the remote works on the computer itself.
        if role == Role::Host && self.is_program() {
            let act = |d: Do| if self.quiet { Ok(()) } else { input::send(d) };
            let tidy = |n: f64| if n.is_finite() { n.clamp(-2000.0, 2000.0) } else { 0.0 };
            match &msg {
                Msg::Key { k } => return Key::parse(k).map_or(Ok(()), |k| act(Do::Key(k))),
                Msg::Text { s } => return clip_text(s).chars().try_for_each(|c| act(Do::Char(c))),
                Msg::Backspace => return act(Do::Backspace),
                Msg::Click => return act(Do::Click),
                // These come many times a second, so one complaint for a click will do.
                Msg::Move { x, y } => {
                    let _ = act(Do::Move(tidy(*x), tidy(*y)));
                    return Ok(());
                }
                Msg::Scroll { y } => {
                    let _ = act(Do::Scroll(tidy(*y)));
                    return Ok(());
                }
                _ => {}
            }
        }
        match msg {
            Msg::Key { k } => {
                let Some(k) = Key::parse(&k) else { return Ok(()) };
                let asleep = self.state.lock().unwrap().screen == Screen::Sleep;
                if asleep {
                    self.show(Screen::Home).await;
                } else {
                    self.send(Cmd::Key(k)).await;
                }
            }
            Msg::Text { s } => self.send(Cmd::Text(clip_text(&s))).await,
            Msg::Backspace => self.send(Cmd::Backspace).await,
            Msg::Field { step } => self.send(Cmd::Field(step.signum())).await,
            Msg::Move { x, y } if x.is_finite() && y.is_finite() => {
                self.send(Cmd::Move(x.clamp(-2000.0, 2000.0), y.clamp(-2000.0, 2000.0))).await
            }
            Msg::Move { .. } => {}
            Msg::Click => self.send(Cmd::Click).await,
            Msg::Tap { x, y } => {
                if (0.0..=1.0).contains(&x) && (0.0..=1.0).contains(&y) {
                    self.send(Cmd::Tap(x, y)).await;
                }
            }
            Msg::Say { text, minutes } => {
                let text = clip(&text, 140);
                if text.is_empty() {
                    return Ok(());
                }
                if minutes == 0 {
                    self.say(&text, false);
                } else {
                    {
                        let mut s = self.state.lock().unwrap();
                        if s.later.len() >= 20 {
                            return Err("There are 20 messages waiting already".into());
                        }
                        let id = s.next_id;
                        s.next_id += 1;
                        s.later.push((unix() + 60 * u64::from(minutes.min(1440)), id, text));
                        s.later.sort();
                    }
                    self.changed();
                }
            }
            Msg::CancelSay { id } => {
                self.state.lock().unwrap().later.retain(|l| l.1 != id);
                self.changed();
            }
            Msg::Search { q } => {
                let q = clip(&q, 100);
                if !q.is_empty() {
                    let q = percent_encoding::utf8_percent_encode(&q, percent_encoding::NON_ALPHANUMERIC);
                    self.open(App {
                        id: "youtube".into(),
                        name: "YouTube".into(),
                        url: format!("https://www.youtube.com/tv#/search?q={q}"),
                        color: String::new(),
                        nav: Nav::Keys,
                        tv: true,
                    })
                    .await;
                }
            }
            Msg::City { name } => {
                let name = clip(&name, 60);
                let place = if name.is_empty() {
                    Default::default()
                } else {
                    tokio::task::spawn_blocking(move || weather::find(&name)).await.map_err(|_| "Try that again")??
                };
                self.edit_config(|c| c.place = place);
                self.new_place.notify_one();
            }
            Msg::Channels { from } => {
                let from = clip(&from, 1000);
                let check = from.clone();
                // Only keep a list that works.
                let list =
                    tokio::task::spawn_blocking(move || live::load(&check)).await.map_err(|_| "Try that again")??;
                self.state.lock().unwrap().channels = Arc::new(list);
                self.edit_config(|c| c.channels = from);
            }
            Msg::PlayChannel { id } => {
                if !self.channels().iter().any(|c| c.id == id) {
                    return Err("That channel is gone".into());
                }
                self.state.lock().unwrap().progress = None;
                self.show(Screen::Live { id }).await;
            }
            Msg::StepChannel { by } => {
                let Screen::Live { id } = self.state.lock().unwrap().screen.clone() else { return Ok(()) };
                let list = self.channels();
                if let Some(i) = list.iter().position(|c| c.id == id) {
                    let n = (i as i64 + i64::from(by.signum())).rem_euclid(list.len() as i64);
                    self.show(Screen::Live { id: list[n as usize].id.clone() }).await;
                }
            }
            Msg::Power { what } => {
                if !self.quiet && !tokio::task::spawn_blocking(move || power::go(what)).await.unwrap_or(false) {
                    return Err("The computer didn't allow that".into());
                }
            }
            Msg::Subtitles => self.player("subs", 0.0),
            Msg::NextVideo => {
                let next = {
                    let s = self.state.lock().unwrap();
                    let Screen::Video { id } = &s.screen else { return Ok(()) };
                    media::next(&s.videos, id).map(|v| (v.id.clone(), v.title.clone()))
                };
                match next {
                    Some((id, title)) => {
                        self.state.lock().unwrap().progress = None;
                        self.show(Screen::Video { id }).await;
                        self.toast(&format!("Next: {title}"));
                    }
                    None => self.show(Screen::Home).await,
                }
            }
            Msg::Scroll { y } if y.is_finite() => self.send(Cmd::Scroll(y.clamp(-3000.0, 3000.0))).await,
            Msg::Scroll { .. } => {}
            Msg::Home => {
                self.state.lock().unwrap().choosing = false;
                self.show(Screen::Home).await;
            }
            Msg::Volume { v } if matches!(self.state.lock().unwrap().screen, Screen::Program { .. }) => {
                let how = match v.as_str() {
                    "up" => volume::Turn::Up,
                    "down" => volume::Turn::Down,
                    _ => volume::Turn::Mute,
                };
                if !self.quiet {
                    tokio::task::spawn_blocking(move || volume::turn(how));
                }
            }
            Msg::Volume { v } => {
                let ((level, mute), full) = {
                    let now = &mut self.state.lock().unwrap().volume;
                    let full = v == "up" && *now == (100, false);
                    *now = match v.as_str() {
                        "up" => ((now.0 + 5).min(100), false),
                        "down" => (now.0.saturating_sub(5), now.1),
                        _ => (now.0, !now.1),
                    };
                    (*now, full)
                };
                self.changed();
                self.send(Cmd::Volume(level, mute)).await;
                // What is playing can't go higher, so turn the computer up instead.
                if full && !self.quiet {
                    let _ = tokio::task::spawn_blocking(|| volume::turn(volume::Turn::Up)).await;
                }
            }
            Msg::OpenApp { id } => {
                let app = self.state.lock().unwrap().config.apps.iter().find(|a| a.id == id).cloned();
                self.open(app.ok_or("That app isn't on the TV any more")?).await;
            }
            Msg::OpenLink { url, title } => {
                if let Some(v) = youtube::video_id(&url) {
                    let mut item = self.item(v.clone(), "");
                    let title = clip(&title, 140);
                    if title.is_empty() {
                        self.fetch_title(item.id, v)
                    } else {
                        item.title = title
                    }
                    self.play(item).await;
                } else {
                    let url = config::web_url(&url).ok_or("That isn't a web link")?;
                    let host = url.split('/').nth(2).unwrap_or("Page").trim_start_matches("www.").to_string();
                    self.open(App {
                        id: String::new(),
                        name: host,
                        url,
                        color: String::new(),
                        nav: Nav::Spatial,
                        tv: false,
                    })
                    .await;
                }
            }
            Msg::Add { url, by, title } => {
                let video = youtube::video_id(&url).ok_or("Paste a YouTube link")?;
                let by = clip(&by, 24);
                {
                    let s = self.state.lock().unwrap();
                    if s.queue.len() >= MAX_QUEUE {
                        return Err("The queue is full".into());
                    }
                    if s.queue.iter().any(|i| i.video == video) {
                        return Err("That one is already in the queue".into());
                    }
                    if role == Role::Guest && s.queue.iter().filter(|i| i.by == by).count() >= MAX_PER_GUEST {
                        return Err("You have 5 waiting. Let a few play first".into());
                    }
                }
                let mut item = self.item(video.clone(), &by);
                // A guest could call a video anything, so theirs is always looked up.
                let title = if role == Role::Guest { String::new() } else { clip(&title, 140) };
                if title.is_empty() {
                    self.fetch_title(item.id, video)
                } else {
                    item.title = title
                }
                self.toast(&if by.is_empty() { "Added to the queue".into() } else { format!("{by} added a video") });
                // Start straight away only if the TV is already on the queue screen,
                // so a guest can't interrupt what is playing.
                let idle = {
                    let s = self.state.lock().unwrap();
                    s.now.is_none() && s.screen == Screen::Queue
                };
                if idle {
                    self.play(item).await;
                } else {
                    self.state.lock().unwrap().queue.push_back(item);
                    self.changed();
                }
            }
            Msg::Remove { id } => {
                self.state.lock().unwrap().queue.retain(|i| i.id != id);
                self.changed();
            }
            Msg::PlayItem { id } => {
                let item = {
                    let mut s = self.state.lock().unwrap();
                    let i = s.queue.iter().position(|i| i.id == id);
                    i.and_then(|i| s.queue.remove(i))
                };
                self.play(item.ok_or("That one is gone")?).await;
            }
            Msg::Next => self.next().await,
            Msg::PlayQueue => {
                let idle = self.state.lock().unwrap().now.is_none();
                if idle {
                    self.next().await;
                }
                self.show(Screen::Queue).await;
            }
            Msg::PlayVideo { id } => {
                self.video_path(&id).ok_or("That video is gone")?;
                self.state.lock().unwrap().progress = None;
                self.show(Screen::Video { id }).await;
            }
            // The server takes this one, because it knows which phone is asking.
            Msg::Offer { .. } => {}
            Msg::ShowPhone { id } => self.show_phone(&id).await?,
            Msg::StepPhone { by } => {
                let Screen::Phone { id } = self.state.lock().unwrap().screen.clone() else { return Ok(()) };
                let files = self.phones.list();
                let now = files.iter().position(|f| f.id == id).unwrap_or(0) as i32;
                match files.get((now + by.signum()).max(0) as usize) {
                    Some(f) => self.show_phone(&f.id).await?,
                    None => self.show(Screen::Home).await,
                }
            }
            Msg::Seek { at } if at.is_finite() => self.player("seek", at.max(0.0)),
            Msg::Seek { .. } => {}
            Msg::Speed { x } if (0.25..=3.0).contains(&x) => self.player("speed", x),
            Msg::Speed { .. } => {}
            Msg::KeepPhone { id } => {
                let f = self.phones.get(&id).ok_or("Choose that file again")?;
                let cfg = self.config();
                let dir = if f.kind == "photo" { cfg.photo_dir } else { cfg.media_dirs.first().cloned() };
                let dir = match dir {
                    Some(d) => d,
                    None => dirs::picture_dir().ok_or("There is no folder to save it in")?.join("Sofa"),
                };
                // It can take minutes, and this phone's other messages shouldn't wait.
                let hub = self.clone();
                tokio::spawn(async move {
                    match hub.phones.keep(&id, &dir).await {
                        Ok(to) => {
                            let name = to.file_name().unwrap_or_default().to_string_lossy().into_owned();
                            hub.toast(&format!("Saved {name}"));
                            hub.rescan().await;
                        }
                        Err(e) => hub.toast(&e),
                    }
                });
            }
            Msg::StopPhone => {
                self.phones.clear();
                self.show(Screen::Home).await;
            }
            Msg::Sleep { minutes } => {
                self.state.lock().unwrap().sleep_at = (minutes > 0).then(|| unix() + 60 * u64::from(minutes.min(600)));
                self.changed();
            }
            Msg::Settings { name, accent, idle_minutes } => {
                if !config::is_color(&accent) {
                    return Err("That isn't a colour".into());
                }
                self.edit_config(|c| {
                    c.name = clip(&name, 24);
                    c.accent = accent;
                    c.idle_minutes = idle_minutes.min(240);
                });
            }
            Msg::Autostart { how } => {
                // Tests must never change what this computer does at login.
                if !self.quiet {
                    crate::autostart::set(how).map_err(|e| format!("{e:#}"))?;
                }
                self.edit_config(|c| c.autostart = how);
            }
            Msg::Sounds { on } => self.edit_config(|c| c.sounds = on),
            Msg::Look { how } => {
                self.state.lock().unwrap().choosing = false;
                self.edit_config(|c| c.look = how);
            }
            Msg::OpenGame { id } => {
                if !GAMES.contains(&id.as_str()) {
                    return Err("That game isn't here".into());
                }
                let game = Screen::Game { id };
                {
                    let mut s = self.state.lock().unwrap();
                    if s.screen != game {
                        s.players.clear();
                    }
                }
                self.show(game).await;
            }
            Msg::OpenSettings { what } => {
                let g =
                    Game { id: "settings".into(), name: what.name().into(), open: what.open(), ..Default::default() };
                self.open_installed(g).await;
            }
            Msg::OpenInstalled { id } => {
                let game = self.game(&id).ok_or("That game isn't here any more")?;
                self.open_installed(game).await;
            }
            Msg::AddGame { id } => {
                let g = {
                    let s = self.state.lock().unwrap();
                    s.programs.iter().find(|g| g.id == id).cloned().ok_or("That isn't here any more")?
                };
                self.edit_config(|c| {
                    if c.hidden_games.contains(&id) {
                        c.hidden_games.retain(|h| *h != id);
                    } else if c.games.iter().all(|p| p.open != g.open) {
                        c.games.push(installed::Picked { name: g.name, open: g.open, folder: g.folder });
                    }
                });
                self.new_games.notify_one();
            }
            Msg::GetGame { id } => {
                let game = store::find(&id).ok_or("That game isn't on offer")?;
                let first = {
                    let mut s = self.state.lock().unwrap();
                    if s.getting.contains(&id) {
                        return Ok(());
                    }
                    s.getting.push_back(id);
                    s.getting.len() == 1
                };
                self.toast(&format!("Downloading {}", game.name));
                self.changed();
                // One at a time, because the libraries refuse to do two.
                if first {
                    let hub = self.clone();
                    tokio::spawn(async move { hub.get_games().await });
                }
            }
            Msg::RemoveGame { id } => {
                let game = self.game(&id).ok_or("That game isn't here any more")?;
                self.edit_config(|c| {
                    let n = c.games.len();
                    c.games.retain(|p| p.open != game.open);
                    if c.games.len() == n && !c.hidden_games.contains(&id) {
                        c.hidden_games.push(id.clone());
                    }
                });
                self.state.lock().unwrap().games.retain(|g| g.id != id);
                self.changed();
                self.new_games.notify_one();
            }
            Msg::Feel { p, bump, text } => {
                let to = self.state.lock().unwrap().players.iter().find(|x| x.n == p).map(|x| x.connection);
                if let Some(to) = to {
                    let v = json!({"ev": "feel", "to": to, "bump": bump.min(400), "text": clip(&text, 24)});
                    let _ = self.events.send(Some(v));
                }
            }
            Msg::Join { .. } | Msg::Leave | Msg::Pad { .. } => {}
            Msg::AddApp { name, url } => {
                let (name, url) = (clip(&name, 24), config::web_url(&url).ok_or("That isn't a web link")?);
                if name.is_empty() {
                    return Err("Give it a name".into());
                }
                if self.config().apps.len() >= 40 {
                    return Err("The home screen is full".into());
                }
                let colors = ["#2f5d50", "#6b4a2b", "#33506e", "#6a3340", "#4b5320", "#5a4a63"];
                let color = colors[name.len() % colors.len()].to_string();
                self.edit_config(|c| {
                    c.apps.push(App { id: config::token()[..8].into(), name, url, color, nav: Nav::Spatial, tv: false })
                });
            }
            Msg::RemoveApp { id } => self.edit_config(|c| c.apps.retain(|a| a.id != id)),
            Msg::MoveApp { id, up } => self.edit_config(|c| {
                if let Some(i) = c.apps.iter().position(|a| a.id == id) {
                    let j = if up { i.saturating_sub(1) } else { (i + 1).min(c.apps.len() - 1) };
                    c.apps.swap(i, j);
                }
            }),
            Msg::NewGuestCode => {
                self.edit_config(|c| c.guest_token = config::token());
                // Every open socket checks its token again when it sees this.
                let _ = self.events.send(Some(json!({"ev": "recheck"})));
            }
            Msg::Rescan => {
                self.new_games.notify_one();
                self.rescan().await
            }
            Msg::Progress { id, at, length, playing } => {
                let tidy = |n: f64| if n.is_finite() { n.max(0.0) } else { 0.0 };
                let (at, length) = (tidy(at), tidy(length));
                let is_file = {
                    let mut s = self.state.lock().unwrap();
                    // A last report from something that was just closed isn't news.
                    let current = match &s.screen {
                        Screen::Video { id: on } | Screen::Phone { id: on } | Screen::Cast { id: on } => *on == id,
                        Screen::Queue => id == "queue",
                        _ => false,
                    };
                    if current {
                        s.progress = Some((at, length, playing));
                    }
                    let is_file = s.videos.iter().any(|v| v.id == id);
                    if is_file {
                        // Finished, or barely started: begin from the top next time.
                        let keep = if at < 10.0 || (length > 0.0 && at > length * 0.96) { 0.0 } else { at };
                        s.resume.insert(id.clone(), (keep, length));
                        if let Some(v) = s.videos.iter_mut().find(|v| v.id == id) {
                            (v.at, v.length) = (keep, length);
                        }
                    }
                    is_file
                };
                if is_file {
                    self.save_resume();
                }
                self.changed();
            }
            Msg::Ended { id } | Msg::Failed { id } => {
                // Ignore a late report about a video that was already skipped.
                let (current, on_screen) = {
                    let s = self.state.lock().unwrap();
                    (s.now.as_ref().is_some_and(|n| n.id == id), s.screen == Screen::Queue)
                };
                if current && on_screen {
                    if matches!(msg, Msg::Failed { .. }) {
                        self.toast("That video can't play here, so it was skipped");
                    }
                    self.next().await;
                }
            }
        }
        Ok(())
    }

    pub async fn open(&self, app: App) {
        self.state.lock().unwrap().screen = Screen::App { name: app.name.clone() };
        self.changed();
        self.send(Cmd::Open(app)).await;
    }

    pub async fn watch_sleep_timer(self: Arc<Self>) {
        loop {
            tokio::time::sleep(Duration::from_secs(1)).await;
            let said: Vec<_> = {
                let mut s = self.state.lock().unwrap();
                let now = unix();
                let n = s.later.partition_point(|l| l.0 <= now);
                s.later.drain(..n).collect()
            };
            for (_, _, text) in &said {
                self.say(text, true);
            }
            if !said.is_empty() {
                self.changed();
            }
            let due = {
                let mut s = self.state.lock().unwrap();
                let due = s.sleep_at.is_some_and(|t| unix() >= t);
                if due {
                    s.sleep_at = None;
                }
                due
            };
            if due {
                self.show(Screen::Sleep).await;
            }
        }
    }
}

/// Like `clip`, but keeps the spaces someone is typing.
fn clip_text(s: &str) -> String {
    s.chars().filter(|c| !c.is_control()).take(300).collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn hub() -> (Arc<Hub>, mpsc::Receiver<Cmd>, PathBuf) {
        let dir = std::env::temp_dir().join(format!("sofa-{}", config::token()));
        std::fs::create_dir_all(&dir).unwrap();
        let (tx, rx) = mpsc::channel(64);
        (Arc::new(Hub::new(dir.clone(), Config::default(), "http://10.0.0.2:4040".into(), tx, true)), rx, dir)
    }
    fn add(n: usize, by: &str) -> Msg {
        Msg::Add { url: format!("https://youtu.be/aaaaaaaaa{n:02}"), by: by.into(), title: String::new() }
    }

    #[tokio::test]
    async fn a_phone_pairs_with_the_digits_on_the_tv() {
        let (h, _rx, dir) = hub();
        assert_eq!(h.finish_pairing("0000"), None, "nobody asked yet");
        assert!(h.start_pairing());
        let code = h.view(Role::Tv)["code"].as_str().unwrap().to_string();
        assert!(h.view(Role::Host).get("code").is_none() && h.view(Role::Guest).get("code").is_none());
        assert!(h.start_pairing());
        assert_eq!(h.view(Role::Tv)["code"], code.as_str(), "asking again is not a new code");
        assert_eq!(h.finish_pairing("x"), None);
        assert_eq!(h.finish_pairing(&code), Some(h.config().host_token));
        assert_eq!(h.finish_pairing(&code), None, "it works once");
        h.start_pairing();
        let code = h.view(Role::Tv)["code"].as_str().unwrap().to_string();
        for _ in 0..5 {
            h.finish_pairing("x");
        }
        assert_eq!(h.finish_pairing(&code), None, "too many guesses");
        assert!(!h.start_pairing(), "and a wait before the next try");
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn two_phones_take_the_two_seats() {
        let (h, _rx, dir) = hub();
        assert!(h.join(1, "asha", "a").is_err(), "no game is on");
        assert!(
            h.handle(Role::Guest, Msg::OpenGame { id: "hairpin".into() }).await.is_err(),
            "a guest can't start one"
        );
        assert!(h.handle(Role::Host, Msg::OpenGame { id: "nope".into() }).await.is_err());
        h.handle(Role::Host, Msg::OpenGame { id: "hairpin".into() }).await.unwrap();
        assert_eq!((h.join(1, "asha", "a"), h.join(2, "ravi", "b")), (Ok(0), Ok(1)));
        assert!(h.join(3, "meera", "c").is_err(), "both seats are taken");
        assert_eq!(h.join(4, "asha", "a"), Ok(0), "a phone that dropped off gets its seat back");
        h.leave(1);
        assert_eq!(
            h.view(Role::Guest)["players"].as_array().unwrap().len(),
            2,
            "its old connection closing changes nothing"
        );
        let mut events = h.events.subscribe();
        h.pad(4, 7.0, f64::NAN);
        h.pad(9, 1.0, 1.0);
        h.pad(4, 7.0, -0.5);
        let v = events.try_recv().unwrap().unwrap();
        assert_eq!((&v["p"], &v["x"], &v["y"]), (&json!(0), &json!(1.0), &json!(-0.5)));
        assert!(events.try_recv().is_err(), "nothing from a phone that isn't playing");
        h.leave(4);
        assert_eq!(h.join(3, "meera", "c"), Ok(0));
        h.handle(Role::Host, Msg::Home).await.unwrap();
        assert!(h.view(Role::Guest).get("game").is_none());
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn guests_can_only_add() {
        let (h, mut rx, dir) = hub();
        for m in [
            Msg::Next,
            Msg::Home,
            Msg::Key { k: "ok".into() },
            Msg::NewGuestCode,
            Msg::OpenLink { url: "https://a.b".into(), title: String::new() },
            Msg::Ended { id: 1 },
        ] {
            assert!(h.handle(Role::Guest, m).await.is_err());
        }
        assert!(rx.try_recv().is_err(), "nothing reached the browser");
        for n in 0..5 {
            h.handle(Role::Guest, add(n, "ravi")).await.unwrap();
        }
        assert!(h.handle(Role::Guest, add(6, "ravi")).await.is_err(), "five each");
        assert!(h.handle(Role::Guest, add(0, "asha")).await.is_err(), "no doubles");
        let v = h.view(Role::Guest).to_string();
        assert!(!v.contains(&h.config().host_token) && !v.contains("guest_link") && !v.contains("videos"));
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn queue_moves_on_once_per_video() {
        let (h, _rx, dir) = hub();
        for n in 0..3 {
            h.handle(Role::Host, add(n, "")).await.unwrap();
        }
        h.handle(Role::Host, Msg::PlayQueue).await.unwrap();
        let now = |h: &Hub| h.state.lock().unwrap().now.as_ref().map(|i| i.id);
        assert_eq!(now(&h), Some(1));
        h.handle(Role::Tv, Msg::Ended { id: 1 }).await.unwrap();
        h.handle(Role::Tv, Msg::Ended { id: 1 }).await.unwrap();
        assert_eq!(now(&h), Some(2), "a repeated report is ignored");
        h.handle(Role::Host, Msg::Home).await.unwrap();
        h.handle(Role::Tv, Msg::Ended { id: 2 }).await.unwrap();
        assert_eq!(h.state.lock().unwrap().screen, Screen::Home, "never pulls the TV off another screen");
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn new_guest_code_ends_the_old_one() {
        let (h, _rx, dir) = hub();
        let old = h.config().guest_token;
        assert_eq!(h.role(&old), Some(Role::Guest));
        h.handle(Role::Host, Msg::NewGuestCode).await.unwrap();
        assert_eq!(h.role(&old), None);
        assert_eq!(h.role(""), None);
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn strange_messages_are_refused() {
        for s in ["{}", "[]", r#"{"t":"nope"}"#, r#"{"t":"key"}"#, r#"{"t":"sleep","minutes":-1}"#] {
            assert!(serde_json::from_str::<Msg>(s).is_err(), "{s}");
        }
    }
}
