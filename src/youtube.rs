//! Turning whatever someone pastes into a YouTube video.

/// The video id in a YouTube link, or `None` if it isn't one.
pub fn video_id(input: &str) -> Option<String> {
    let s = input.split_whitespace().find(|w| w.contains("youtu"))?;
    let s = s.split_once("://").map_or(s, |(_, r)| r);
    let (host, rest) = s.split_once('/')?;
    let host = host.trim_start_matches("www.").trim_start_matches("m.").trim_start_matches("music.");
    let first = |p: &str| p.split(['?', '&', '/', '#']).next().unwrap_or("").to_string();
    let id = match host {
        "youtu.be" => first(rest),
        "youtube.com" | "youtube-nocookie.com" => {
            if let Some(p) = ["shorts/", "live/", "embed/"].iter().find_map(|p| rest.strip_prefix(p)) {
                first(p)
            } else {
                let q = rest.strip_prefix("watch")?.split_once('?')?.1;
                first(q.split('&').find_map(|kv| kv.strip_prefix("v="))?)
            }
        }
        _ => return None,
    };
    let ok = id.len() == 11 && id.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_' || b == b'-');
    ok.then_some(id)
}

/// Title from YouTube's public oEmbed endpoint. Blocking.
pub fn title(id: &str) -> Option<String> {
    let url = format!("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v={id}");
    let agent: ureq::Agent =
        ureq::Agent::config_builder().timeout_global(Some(std::time::Duration::from_secs(6))).build().into();
    let body = agent.get(&url).call().ok()?.body_mut().read_to_string().ok()?;
    let v: serde_json::Value = serde_json::from_str(&body).ok()?;
    Some(v["title"].as_str()?.chars().take(140).collect())
}

#[cfg(test)]
mod tests {
    use super::video_id;

    #[test]
    fn reads_every_link_shape() {
        for s in [
            "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "https://m.youtube.com/watch?app=desktop&v=dQw4w9WgXcQ&t=3",
            "https://youtu.be/dQw4w9WgXcQ?si=abc",
            "youtube.com/shorts/dQw4w9WgXcQ",
            "https://www.youtube.com/live/dQw4w9WgXcQ?feature=share",
            "https://music.youtube.com/watch?v=dQw4w9WgXcQ&list=x",
            "look at this https://youtu.be/dQw4w9WgXcQ",
        ] {
            assert_eq!(video_id(s).as_deref(), Some("dQw4w9WgXcQ"), "{s}");
        }
    }

    #[test]
    fn rejects_everything_else() {
        for s in [
            "https://youtube.com.evil.io/watch?v=dQw4w9WgXcQ",
            "https://youtu.be/short",
            "https://youtu.be/<script>abc",
            "https://vimeo.com/1",
            "https://www.youtube.com/@someone",
            "",
        ] {
            assert_eq!(video_id(s), None, "{s}");
        }
    }
}
