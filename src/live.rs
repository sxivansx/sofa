//! Live TV, from an M3U channel list that the owner supplies.
use serde::Serialize;

const MAX_CHANNELS: usize = 3000;

#[derive(Clone, Debug, PartialEq, Serialize)]
pub struct Channel {
    pub id: String,
    pub name: String,
    pub group: String,
    pub logo: String,
    pub url: String,
}

/// Fetch a small text file from the internet.
pub fn get(url: &str, limit: u64) -> Option<String> {
    let agent: ureq::Agent =
        ureq::Agent::config_builder().timeout_global(Some(std::time::Duration::from_secs(12))).build().into();
    let mut r = agent.get(url).call().ok()?;
    r.body_mut().with_config().limit(limit).lossy_utf8(true).read_to_string().ok()
}

/// The list can be on the internet or a file on this computer.
pub fn load(from: &str) -> Result<Vec<Channel>, String> {
    if from.is_empty() {
        return Ok(vec![]);
    }
    let text = if from.contains("://") {
        crate::config::web_url(from).and_then(|u| get(&u, 10 << 20))
    } else {
        std::fs::read(from).ok().map(|b| String::from_utf8_lossy(&b).into_owned())
    };
    let list = parse(&text.ok_or("Can't open that channel list")?);
    if list.is_empty() { Err("There are no channels in that list".into()) } else { Ok(list) }
}

fn attribute(line: &str, name: &str) -> String {
    let at = line.find(&format!("{name}=\""));
    let rest = at.map(|i| &line[i + name.len() + 2..]).unwrap_or_default();
    rest.split('"').next().unwrap_or_default().trim().chars().take(400).collect()
}

/// The name comes after the first comma that isn't inside quotes.
fn name(line: &str) -> &str {
    let mut quoted = false;
    for (i, c) in line.char_indices() {
        match c {
            '"' => quoted = !quoted,
            ',' if !quoted => return line[i + 1..].trim(),
            _ => {}
        }
    }
    ""
}

fn parse(text: &str) -> Vec<Channel> {
    let mut out: Vec<Channel> = vec![];
    let mut info = "";
    for line in text.trim_start_matches('\u{feff}').lines().map(str::trim) {
        if line.starts_with("#EXTINF") {
            info = line;
        } else if !line.is_empty() && !line.starts_with('#') {
            if let Some(url) = line.contains("://").then(|| crate::config::web_url(line)).flatten() {
                let n = Some(name(info)).filter(|n| !n.is_empty()).unwrap_or("Channel");
                let logo = attribute(info, "tvg-logo");
                out.push(Channel {
                    id: format!("{:016x}", crate::media::hash(&url)),
                    name: n.chars().filter(|c| !c.is_control()).take(60).collect(),
                    group: attribute(info, "group-title").chars().take(40).collect(),
                    logo: if logo.starts_with("http") { logo } else { String::new() },
                    url,
                });
                if out.len() >= MAX_CHANNELS {
                    break;
                }
            }
            info = "";
        }
    }
    let mut seen = std::collections::HashSet::new();
    out.retain(|c| seen.insert(c.id.clone()));
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_a_channel_list() {
        let c = parse(
            "\u{feff}#EXTM3U\r\n#EXTINF:-1 tvg-logo=\"http://a/l.png\" group-title=\"News, world\",Channel One, HD\r\n#EXTVLCOPT:x\r\nhttp://a.tv/1.m3u8\r\n\
             #EXTINF:-1,Two\nrtsp://a.tv/2\nhttp://a.tv/1.m3u8\nhttp://a.tv/3.m3u8\nnonsense\n",
        );
        assert_eq!(c.len(), 2);
        assert_eq!(
            (c[0].name.as_str(), c[0].group.as_str(), c[0].logo.as_str()),
            ("Channel One, HD", "News, world", "http://a/l.png")
        );
        assert_eq!(c[1].name, "Channel", "the rtsp name doesn't leak onto the next one");
        assert!(parse("<html>").is_empty());
    }
}
