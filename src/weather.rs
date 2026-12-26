//! Weather for one city, from Open-Meteo. Nothing is sent until a city is set.
use crate::hub::Hub;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::sync::Arc;
use std::time::Duration;

#[derive(Clone, Debug, Default, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct Place {
    pub name: String,
    pub lat: f64,
    pub lon: f64,
}

#[derive(Clone, Debug, PartialEq, Serialize)]
pub struct Weather {
    pub now: i64,
    pub high: i64,
    pub low: i64,
    pub text: &'static str,
}

fn describe(code: u64) -> &'static str {
    match code {
        0 => "Clear",
        1 => "Mostly clear",
        2 => "Partly cloudy",
        3 => "Cloudy",
        45 | 48 => "Fog",
        51..=57 => "Drizzle",
        61..=67 => "Rain",
        71..=77 => "Snow",
        80..=82 => "Showers",
        85 | 86 => "Snow showers",
        95..=99 => "Thunderstorm",
        _ => "",
    }
}

/// Tests point these somewhere else.
fn server(real: &str) -> String {
    std::env::var("SOFA_WEATHER").unwrap_or_else(|_| real.into())
}

pub fn find(city: &str) -> Result<Place, String> {
    let q = percent_encoding::utf8_percent_encode(city, percent_encoding::NON_ALPHANUMERIC);
    let url = format!(
        "{}/v1/search?name={q}&count=1&language=en&format=json",
        server("https://geocoding-api.open-meteo.com")
    );
    let v = crate::live::get(&url, 200_000).ok_or("Can't look up the weather right now")?;
    let v: Value = serde_json::from_str(&v).map_err(|_| "Can't look up the weather right now")?;
    let r = &v["results"][0];
    match (r["name"].as_str(), r["latitude"].as_f64(), r["longitude"].as_f64()) {
        // Two decimals is about a kilometre, which is all a forecast needs.
        (Some(n), Some(a), Some(b)) => Ok(Place {
            name: n.chars().take(40).collect(),
            lat: (a * 100.0).round() / 100.0,
            lon: (b * 100.0).round() / 100.0,
        }),
        _ => Err("Can't find that city".into()),
    }
}

fn parse(v: &Value) -> Option<Weather> {
    let n = |v: &Value| v.as_f64().map(|n| n.round() as i64);
    Some(Weather {
        now: n(&v["current"]["temperature_2m"])?,
        high: n(&v["daily"]["temperature_2m_max"][0])?,
        low: n(&v["daily"]["temperature_2m_min"][0])?,
        text: describe(v["current"]["weather_code"].as_u64()?),
    })
}

fn fetch(p: &Place) -> Option<Weather> {
    let url = format!(
        "{}/v1/forecast?latitude={}&longitude={}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1",
        server("https://api.open-meteo.com"),
        p.lat,
        p.lon
    );
    parse(&serde_json::from_str(&crate::live::get(&url, 200_000)?).ok()?)
}

pub async fn run(hub: Arc<Hub>) {
    loop {
        let place = hub.config().place;
        let mut wait = Duration::from_secs(1800);
        if place.name.is_empty() {
            hub.set_weather(None);
        } else {
            let r = tokio::task::spawn_blocking(move || fetch(&place)).await.ok().flatten();
            if r.is_none() {
                wait = Duration::from_secs(120);
            }
            hub.set_weather(r);
        }
        tokio::select! {
            _ = tokio::time::sleep(wait) => {}
            _ = hub.new_place.notified() => {}
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_a_forecast() {
        let v = serde_json::json!({"current": {"temperature_2m": 23.6, "weather_code": 2},
            "daily": {"temperature_2m_max": [28.4], "temperature_2m_min": [-0.4]}});
        assert_eq!(parse(&v), Some(Weather { now: 24, high: 28, low: 0, text: "Partly cloudy" }));
        assert_eq!(parse(&serde_json::json!({"error": true})), None);
    }
}
