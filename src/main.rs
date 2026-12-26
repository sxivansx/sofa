// Without this, Windows opens a black console window behind the TV.
#![cfg_attr(all(windows, not(debug_assertions)), windows_subsystem = "windows")]

mod autostart;
mod browser;
mod cast;
mod cdp;
mod config;
mod hub;
mod input;
mod installed;
mod live;
mod media;
mod phone;
mod power;
mod screens;
mod search;
mod server;
mod shows;
mod store;
mod volume;
mod weather;
mod youtube;

use autostart::Autostart;

use anyhow::{Context, Result, bail};
use std::net::{IpAddr, Ipv4Addr, SocketAddr, UdpSocket};
use std::sync::Arc;

const HELP: &str = "sofa: turn a computer and a screen into a TV, with your phone as the remote

  sofa                  start the TV
  sofa autostart on     open Sofa when this computer logs in
  sofa autostart ask    ask to open when a screen is plugged in
  sofa autostart off    stop doing either
  sofa config           print where the settings file is

  --headless            run without a window, for tests";

/// The address phones can reach. Nothing is sent: this only asks the system
/// which network card it would use.
fn lan_ip() -> IpAddr {
    let ask = || -> std::io::Result<IpAddr> {
        let s = UdpSocket::bind("0.0.0.0:0")?;
        s.connect("192.0.2.1:9")?;
        Ok(s.local_addr()?.ip())
    };
    ask().unwrap_or(IpAddr::V4(Ipv4Addr::LOCALHOST))
}

/// Windows gives a double-clicked program no console, which is what a TV wants.
/// Started from a terminal, borrow that one so `sofa help` still prints.
#[cfg(all(windows, not(debug_assertions)))]
fn borrow_console() {
    #[link(name = "kernel32")]
    unsafe extern "system" {
        fn AttachConsole(process: u32) -> i32;
    }
    // SAFETY: takes a number. Failing only means there is no terminal.
    unsafe { AttachConsole(u32::MAX) };
}

fn main() -> std::process::ExitCode {
    #[cfg(all(windows, not(debug_assertions)))]
    borrow_console();
    match start() {
        Ok(()) => std::process::ExitCode::SUCCESS,
        Err(e) => {
            eprintln!("{e:#}");
            let tested = std::env::args().any(|a| a == "--headless");
            if !tested && !std::io::IsTerminal::is_terminal(&std::io::stderr()) {
                screens::complain(&format!("{e:#}"));
            }
            std::process::ExitCode::FAILURE
        }
    }
}

fn start() -> Result<()> {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let args: Vec<&str> = args.iter().map(String::as_str).collect();
    let (headless, on_tv) = match args[..] {
        [] => (false, false),
        ["--headless"] => (true, false),
        ["--on-tv"] => (false, true),
        ["--wait"] => screens::wait_for_tv(config::load(&config::home())?.port),
        ["autostart", how @ ("on" | "off" | "ask")] => {
            let how = match how {
                "on" => Autostart::On,
                "ask" => Autostart::Ask,
                _ => Autostart::Off,
            };
            autostart::set(how)?;
            println!(
                "{}",
                match how {
                    Autostart::On => "Sofa will open when this computer logs in",
                    Autostart::Ask => "Sofa will ask when a screen is plugged in, from the next login",
                    Autostart::Off => "Sofa won't open by itself any more",
                }
            );
            return Ok(());
        }
        ["config"] => {
            println!("{}", config::home().join("config.toml").display());
            return Ok(());
        }
        ["help" | "--help" | "-h"] => {
            println!("{HELP}");
            return Ok(());
        }
        _ => bail!("{HELP}"),
    };
    tokio::runtime::Builder::new_multi_thread().enable_all().build()?.block_on(run(headless, on_tv))
}

async fn run(headless: bool, on_tv: bool) -> Result<()> {
    let dir = config::home();
    let cfg = config::load(&dir)?;
    let exe = browser::find(cfg.browser.as_deref())?;
    let port = cfg.port;
    let listener = tokio::net::TcpListener::bind((cfg.listen, port))
        .await
        .with_context(|| format!("port {port} is taken. Is Sofa already running?"))?;
    let base = format!("http://{}:{port}", lan_ip());
    let (tx, rx) = tokio::sync::mpsc::channel(256);
    let hub = Arc::new(hub::Hub::new(dir, cfg, base.clone(), tx, headless));
    println!("Sofa is on. Scan the code on the TV, or see it at {base}");

    let app = server::router(hub.clone()).into_make_service_with_connect_info::<SocketAddr>();
    let web = tokio::spawn(async move { axum::serve(listener, app).await });
    tokio::spawn({
        let hub = hub.clone();
        async move { hub.rescan().await }
    });
    tokio::spawn(hub.clone().watch_sleep_timer());
    tokio::spawn(weather::run(hub.clone()));
    tokio::spawn(shows::run(hub.clone()));
    tokio::spawn(installed::run(hub.clone()));
    tokio::spawn({
        let hub = hub.clone();
        async move {
            if let Err(e) = hub.load_channels().await {
                eprintln!("live TV: {e}");
            }
        }
    });
    let cfg = hub.config();
    // Kept to this computer, there is nobody to announce anything to.
    if cfg.cast && !cfg.listen.is_loopback() {
        tokio::spawn(cast::announce(hub.clone()));
    }

    tokio::spawn({
        let hub = hub.clone();
        async move {
            asked_to_stop().await;
            hub.quit().await;
        }
    });

    tokio::select! {
        r = browser::run(hub, rx, exe, headless, on_tv) => r,
        r = web => r?.context("the web server stopped"),
    }
}

async fn asked_to_stop() {
    #[cfg(unix)]
    {
        use tokio::signal::unix::{SignalKind, signal};
        if let Ok(mut term) = signal(SignalKind::terminate()) {
            tokio::select! { _ = term.recv() => {}, _ = tokio::signal::ctrl_c() => {} }
            return;
        }
    }
    let _ = tokio::signal::ctrl_c().await;
}
