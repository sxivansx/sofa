//! Searching from the phone: videos on YouTube, and shows with the page they play on.
use serde_json::{Value, json};
use std::time::Duration;

fn youtube() -> String {
    std::env::var("SOFA_SEARCH").unwrap_or_else(|_| "https://www.youtube.com".into())
}

fn suggestions() -> String {
    std::env::var("SOFA_SEARCH").unwrap_or_else(|_| "https://suggestqueries.google.com".into())
}

fn get(url: &str) -> Option<String> {
    let agent: ureq::Agent = ureq::Agent::config_builder().timeout_global(Some(Duration::from_secs(10))).build().into();
    // Without a browser's name YouTube sends a page with no results in it.
    let ask = agent
        .get(url)
        .header("user-agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36");
    let mut r = ask.header("accept-language", "en").call().ok()?;
    r.body_mut().with_config().limit(8 << 20).lossy_utf8(true).read_to_string().ok()
}

fn quote(q: &str) -> String {
    percent_encoding::utf8_percent_encode(q, percent_encoding::NON_ALPHANUMERIC).to_string()
}

fn text(v: &Value) -> String {
    let runs = v["runs"].as_array().into_iter().flatten().filter_map(|r| r["text"].as_str()).collect::<String>();
    let all = if runs.is_empty() { v["simpleText"].as_str().unwrap_or_default().to_string() } else { runs };
    all.chars().take(140).collect()
}

fn collect(v: &Value, out: &mut Vec<Value>) {
    match v {
        Value::Object(o) => {
            if let Some(r) = o.get("videoRenderer") {
                let id = r["videoId"].as_str().unwrap_or_default();
                let known = out.iter().any(|v| v["id"] == id);
                let link = format!("https://youtu.be/{id}");
                if !known && crate::youtube::video_id(&link).is_some() {
                    out.push(json!({
                        "id": id,
                        "title": text(&r["title"]),
                        "by": text(&r["ownerText"]),
                        "length": text(&r["lengthText"]),
                    }));
                }
            } else {
                o.values().for_each(|v| collect(v, out));
            }
        }
        Value::Array(a) => a.iter().for_each(|v| collect(v, out)),
        _ => {}
    }
}

/// YouTube's results page carries its results as one JSON value.
fn videos(page: &str) -> Vec<Value> {
    let mut out = vec![];
    if let Some((_, rest)) = page.split_once("ytInitialData = ")
        && let Some(Ok(v)) = serde_json::Deserializer::from_str(rest).into_iter::<Value>().next()
    {
        collect(&v, &mut out);
    }
    out.truncate(20);
    out
}

/// Only shows whose name has what was typed, or a song search fills up with them.
fn shows(q: &str, found: &Value) -> Vec<Value> {
    let q = q.to_lowercase();
    let all = found.as_array().into_iter().flatten().map(|r| &r["show"]);
    all.filter(|s| s["name"].as_str().is_some_and(|n| n.to_lowercase().contains(&q)))
        .filter_map(|s| {
            let show = crate::shows::show(s)?.2;
            let image = s["image"]["medium"].as_str().filter(|i| i.starts_with("https://static.tvmaze.com/"));
            Some(json!({ "name": show.name, "on": show.on, "url": show.url, "image": image }))
        })
        .take(3)
        .collect()
}

/// Blocking.
pub fn find(q: &str) -> Value {
    let words = quote(q);
    std::thread::scope(|s| {
        let v = s.spawn(|| get(&format!("{}/results?search_query={words}", youtube())).map(|p| videos(&p)));
        let shown = get(&format!("{}/search/shows?q={words}", crate::shows::server()))
            .and_then(|t| serde_json::from_str(&t).ok())
            .map(|f| shows(q, &f));
        json!({ "videos": v.join().ok().flatten().unwrap_or_default(), "shows": shown.unwrap_or_default() })
    })
}

/// What YouTube would finish the words with. Blocking.
pub fn suggest(q: &str) -> Value {
    let url = format!("{}/complete/search?client=firefox&ds=yt&q={}", suggestions(), quote(q));
    let all: Option<Value> = get(&url).and_then(|t| serde_json::from_str(&t).ok());
    let all = all.and_then(|v| v[1].as_array().cloned()).unwrap_or_default();
    json!(all.iter().filter_map(|s| s.as_str()).take(6).collect::<Vec<_>>())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_a_results_page() {
        let page = r#"<script>var ytInitialData = {"a":[{"videoRenderer":{"videoId":"dQw4w9WgXcQ","title":{"runs":[{"text":"One "},{"text":"}; two"}]},"ownerText":{"runs":[{"text":"Someone"}]},"lengthText":{"simpleText":"3:33"}}},{"videoRenderer":{"videoId":"dQw4w9WgXcQ"}},{"videoRenderer":{"videoId":"<bad>"}}]};</script>"#;
        assert_eq!(videos(page), vec![json!({"id":"dQw4w9WgXcQ","title":"One }; two","by":"Someone","length":"3:33"})]);
        assert!(videos("<html>consent</html>").is_empty());
    }

    #[test]
    fn keeps_shows_that_play_somewhere() {
        let s = |id: u64, name: &str, on: Option<&str>| json!({"show": {"id": id, "name": name, "webChannel": on.map(|n| json!({"name": n})), "officialSite": "https://www.netflix.com/title/1"}});
        let all =
            json!([s(1, "Stranger", None), s(2, "Stranger Things", Some("Netflix")), s(3, "Other", Some("Netflix"))]);
        let got = shows("stranger", &all);
        assert_eq!(got.len(), 1);
        assert_eq!(got[0]["name"], "Stranger Things");
    }
}
