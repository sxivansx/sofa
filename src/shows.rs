//! What is new on streaming, from TVmaze, so the home screen has something to show.
//! Pictures are kept on this computer and the TV page only ever loads them from here.
use crate::hub::Hub;
use serde::Serialize;
use serde_json::Value;
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::Duration;

const MAX_SHOWS: usize = 18;
const MAX_PICTURE: u64 = 8 << 20;
/// Services with a site that plays in a browser, so a tile leads somewhere useful.
const SERVICES: &[&str] = &[
    "netflix",
    "prime video",
    "apple tv",
    "jiohotstar",
    "disney+ hotstar",
    "crunchyroll",
    "sony liv",
    "sonyliv",
    "zee5",
    "mubi",
    "disney+",
    "hbo max",
    "hulu",
    "paramount+",
];

#[derive(Clone, Debug, PartialEq, Serialize)]
pub struct Show {
    pub id: u64,
    pub name: String,
    /// The service it is on.
    pub on: String,
    pub about: String,
    /// "Drama, 2025"
    pub kind: String,
    pub url: String,
}

pub fn server() -> String {
    std::env::var("SOFA_SHOWS").unwrap_or_else(|_| "https://api.tvmaze.com".into())
}

pub fn picture(id: u64) -> PathBuf {
    crate::config::home().join("cache/shows").join(format!("{id}.jpg"))
}

/// TVmaze summaries are HTML. The page sets text, but tags would still show.
fn plain(html: &str) -> String {
    let (mut out, mut tag) = (String::new(), false);
    for c in html.chars() {
        match c {
            '<' => tag = true,
            '>' => tag = false,
            c if !tag => out.push(c),
            _ => {}
        }
    }
    let out = out.replace("&amp;", "&").replace("&quot;", "\"").replace("&#39;", "'").replace("&nbsp;", " ");
    out.split_whitespace().collect::<Vec<_>>().join(" ").chars().take(260).collect()
}

pub fn show(s: &Value) -> Option<(usize, u64, Show)> {
    let on = s["webChannel"]["name"].as_str()?;
    let low = on.to_lowercase();
    let rank = SERVICES.iter().position(|n| low.starts_with(n))?;
    let url = s["officialSite"].as_str().and_then(crate::config::web_url)?;
    let kind = [s["genres"][0].as_str(), s["premiered"].as_str().and_then(|d| d.get(..4))];
    Some((
        rank,
        s["weight"].as_u64().unwrap_or(0),
        Show {
            id: s["id"].as_u64()?,
            name: s["name"].as_str()?.chars().take(80).collect(),
            on: on.chars().take(30).collect(),
            about: plain(s["summary"].as_str().unwrap_or_default()),
            kind: kind.into_iter().flatten().collect::<Vec<_>>().join(", "),
            url,
        },
    ))
}

/// The best known shows with an episode out in these schedules.
fn pick(days: &[Value]) -> Vec<Show> {
    let mut all: HashMap<u64, (usize, u64, Show)> = HashMap::new();
    for e in days.iter().filter_map(|d| d.as_array()).flatten() {
        if let Some(s) = show(&e["_embedded"]["show"]) {
            all.insert(s.2.id, s);
        }
    }
    let mut all: Vec<_> = all.into_values().collect();
    // The first five or so are on nearly every home screen in India, so they go first.
    all.sort_by_key(|(rank, weight, s)| (*rank > 8, std::cmp::Reverse(*weight), s.id));
    all.into_iter().map(|a| a.2).collect()
}

/// A wide picture, no bigger than the screen when there is a choice.
fn wide(images: &Value) -> Option<String> {
    let mut found: Vec<(bool, i64, &str)> = images
        .as_array()?
        .iter()
        .filter(|i| i["type"] == "background")
        .filter_map(|i| {
            let o = &i["resolutions"]["original"];
            let w = o["width"].as_i64()?;
            (w >= 1000).then_some((w > 1920, (w - 1920).abs(), o["url"].as_str()?))
        })
        .collect();
    found.sort();
    found.first().map(|f| f.2.to_string())
}

pub fn save(url: &str, to: &Path) -> Option<()> {
    let url = crate::config::web_url(url)?;
    let agent: ureq::Agent = ureq::Agent::config_builder().timeout_global(Some(Duration::from_secs(20))).build().into();
    let body = agent.get(&url).call().ok()?.body_mut().with_config().limit(MAX_PICTURE).read_to_vec().ok()?;
    // Only pictures: JPEG or PNG.
    if !(body.starts_with(&[0xff, 0xd8]) || body.starts_with(b"\x89PNG")) {
        return None;
    }
    std::fs::create_dir_all(to.parent()?).ok()?;
    let part = to.with_extension("part");
    std::fs::write(&part, body).ok()?;
    std::fs::rename(part, to).ok()
}

fn fetch(some: impl Fn(Vec<Show>)) -> Option<Vec<Show>> {
    let now = crate::hub::unix() as i64;
    let days: Vec<Value> = (0..7)
        .filter_map(|n| {
            let url = format!("{}/schedule/web?date={}", server(), date(now - n * 86400));
            serde_json::from_str(&crate::live::get(&url, 8 << 20)?).ok()
        })
        .collect();
    if days.is_empty() {
        return None;
    }
    let mut out = vec![];
    for s in pick(&days).into_iter().take(45) {
        if out.len() >= MAX_SHOWS {
            break;
        }
        let file = picture(s.id);
        if !file.exists() {
            // They allow 20 requests in 10 seconds.
            if std::env::var_os("SOFA_SHOWS").is_none() {
                std::thread::sleep(Duration::from_millis(600));
            }
            let images = crate::live::get(&format!("{}/shows/{}/images", server(), s.id), 1 << 20);
            let images: Option<Value> = images.and_then(|i| serde_json::from_str(&i).ok());
            if images.and_then(|i| wide(&i)).and_then(|u| save(&u, &file)).is_none() {
                continue;
            }
        }
        out.push(s);
        // The first start has every picture to get, so show them as they arrive.
        if out.len() % 5 == 0 {
            some(out.clone());
        }
    }
    // Pictures of shows that have gone would pile up.
    let keep: Vec<_> = out.iter().map(|s| picture(s.id)).collect();
    for f in std::fs::read_dir(crate::config::home().join("cache/shows")).into_iter().flatten().flatten() {
        if !keep.contains(&f.path()) {
            let _ = std::fs::remove_file(f.path());
        }
    }
    Some(out)
}

/// Days since 1970 to a date (Howard Hinnant's civil_from_days).
fn date(unix: i64) -> String {
    let z = unix.div_euclid(86400) + 719468;
    let era = z.div_euclid(146097);
    let doe = z.rem_euclid(146097);
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    format!("{:04}-{m:02}-{:02}", yoe + era * 400 + i64::from(m <= 2), doy - (153 * mp + 2) / 5 + 1)
}

pub async fn run(hub: Arc<Hub>) {
    loop {
        let mut wait = 6 * 3600;
        if hub.config().shows {
            let early = hub.clone();
            let some = move |s: Vec<Show>| {
                if early.shows().len() < s.len() {
                    early.set_shows(s)
                }
            };
            match tokio::task::spawn_blocking(move || fetch(some)).await.ok().flatten() {
                Some(s) => hub.set_shows(s),
                None => wait = 300,
            }
        }
        tokio::time::sleep(Duration::from_secs(wait)).await;
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn dates() {
        assert_eq!(date(0), "1970-01-01");
        assert_eq!(date(1709164800), "2024-02-29");
        assert_eq!(date(1798243200), "2026-12-26");
    }

    #[test]
    fn picks_shows_people_can_open() {
        let s = |id, on: &str, weight, site| {
            json!({"_embedded": {"show": {"id": id, "name": "A", "weight": weight, "officialSite": site,
            "webChannel": {"name": on}, "genres": ["Drama"], "premiered": "2025-01-02", "summary": "<p>One &amp; <b>two</b></p>"}}})
        };
        let got = pick(&[
            json!([s(1, "Hulu", 99, "https://hulu.com/a"), s(2, "Netflix", 50, "https://netflix.com/a")]),
            json!([
                s(2, "Netflix", 50, "https://netflix.com/a"),
                s(3, "Some Blog", 99, "https://a.b"),
                s(4, "Netflix", 9, "javascript:1")
            ]),
        ]);
        assert_eq!(got.iter().map(|s| s.id).collect::<Vec<_>>(), [2, 1]);
        assert_eq!((got[0].about.as_str(), got[0].kind.as_str()), ("One & two", "Drama, 2025"));
    }

    #[test]
    fn prefers_a_picture_the_size_of_the_screen() {
        let i = |w, t| json!({"type": t, "resolutions": {"original": {"width": w, "url": format!("https://a/{w}")}}});
        assert_eq!(
            wide(&json!([i(3840, "background"), i(1920, "background"), i(700, "background")])).unwrap(),
            "https://a/1920"
        );
        assert_eq!(wide(&json!([i(3840, "poster")])), None);
    }
}
