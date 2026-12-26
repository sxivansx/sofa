# Sofa

Screen Operated From Afar. Turns any computer and a spare screen into a TV, with your phone as the remote.

One small Rust program for Windows, macOS and Linux. It uses the Chrome, Edge, Brave or Chromium you already have as the screen, and your phone needs nothing installed.

## Start

```bash
cargo run --release
```

Scan the code on the TV with your phone, on the same Wi-Fi. To open Sofa whenever the computer logs in:

```bash
sofa autostart on
```

On a Debian, Ubuntu or Mint computer, `sh scripts/setup-linux.sh` does all of it: browser, screen mirroring, no screen lock, and opening at login.

## What it does

- **A TV home screen** you move around with a d-pad.
- **YouTube's own TV interface**, not the desktop site. Search from the phone, or tap Cast in the YouTube app and pick Sofa.
- **Casting from other apps** that use DLNA, such as many Android gallery and video apps.
- **See the TV on your phone** and tap the picture to click there.
- **Live TV** from your own M3U channel list. Needs Chrome 142 or newer.
- **Any website with a d-pad.** Sofa adds a focus ring to ordinary sites, and the phone turns into a trackpad for the rest.
- **Typing from the phone**, straight into whatever is on the TV.
- **A shared queue.** Guests scan their own code and add YouTube videos. They can't touch anything else, and you can sign them all out with one button.
- **Photos, videos and music from your phone**, picked in the remote and played over your Wi-Fi.
- **Videos on the computer**, which carry on from where you stopped, with subtitles from an `.srt` or `.vtt` file next to them. Episodes named like `Show S01E02` play one after another.
- **A clock and your photos** when nobody is using it, with the weather for your city, and a sleep timer.
- **Messages on the TV**, now or in a while, so it works as a kitchen timer.
- **A game controller** works on Sofa's own screens.
- **Sleep, restart or turn off** the computer from the phone.

## Settings

Most are on the phone. The rest are in the file that `sofa config` prints:

| Setting | What it is |
|---|---|
| `media_dirs` | Folders to look for videos in |
| `cast` | `false` hides the TV from Cast buttons |
| `photo_dir` | Photos for the idle screen |
| `browser`, `browser_args` | Use a certain browser, or pass it extra options |
| `port` | 4040 unless you change it |
| `listen` | `0.0.0.0` lets phones connect, `127.0.0.1` stops them |
| `apps[].nav` | `spatial` adds the focus ring, `keys` sends plain arrow keys |

## Mirroring a phone

Uses the phone's own button, with nothing to install on the phone.

**iPhone and iPad:** install [UxPlay](https://github.com/FDH2/UxPlay) on the TV computer and restart Sofa, which finds it and keeps it running. Then open Control Centre, tap Screen Mirroring and pick Sofa. Pressing Home on the remote closes it.

- Debian and Ubuntu: `sudo apt install uxplay avahi-daemon gstreamer1.0-plugins-bad gstreamer1.0-libav`
- Windows and macOS: UxPlay has to be built from source, see its readme. If it isn't on the PATH, set `uxplay = "/full/path"` in Sofa's config. On Windows, Sofa hears late that a phone has connected, so pause what's playing first.
- With a firewall on, allow ports 7100 to 7102 (TCP and UDP) and UDP 5353.
- Anyone on your Wi-Fi can mirror to the TV. `mirror = false` in the config turns it off.

**Android:** phones with Miracast (Samsung's Smart View, for example) can mirror to Windows' own Wireless Display app. Sofa doesn't receive Miracast itself, so this doesn't work on Linux or macOS. Pixel phones only mirror over Google Cast, which Sofa can't receive.

## Good to know

- Everything between the phone and the TV stays on your Wi-Fi. Only the streaming apps and YouTube need the internet.
- Files from a phone are copied to the TV computer while they play, and deleted when you stop, pick others or restart Sofa.
- Anyone on your Wi-Fi can cast to the TV, like on any smart TV.
- Setting a city sends it to Open-Meteo to look up the weather. Nothing is sent without one.
- On Linux it needs a desktop, or at least a window manager, to go full screen.
- The first start asks to accept incoming connections on macOS and Windows. The phone can't connect without it.
- Anyone with the host code can control the TV. Traffic is plain HTTP, so use it on a home network you trust.
- YouTube's TV interface opens because Sofa tells YouTube it is a TV. YouTube could stop that at any time. The queue uses the official embedded player and doesn't depend on it.
- Streaming services decide what quality a PC browser gets, and it is often lower than on a real TV.
- Which video files play depends on the browser. MP4 (H.264) and WebM are safe, and many MKV files aren't.

## How it works

`sofa` serves two web pages, the TV and the remote, and passes messages between them. It starts the browser full screen with its own profile and drives it over the DevTools protocol, so it needs no accessibility permission and works the same on every system.

| File | Job |
|---|---|
| `src/hub.rs` | What the TV is doing, and what each phone may ask for |
| `src/browser.rs`, `src/cdp.rs` | Start the browser and drive it |
| `src/cast.rs` | Being found by, and playing for, other phone apps |
| `src/mirror.rs` | Run UxPlay and follow what it says |
| `src/phone.rs` | Pull files from a phone while they play |
| `src/inject.js` | The focus ring and pointer on ordinary websites |
| `src/server.rs` | Pages, files and sockets |
| `ui/tv`, `ui/remote` | The two pages, with no build step |

## Tests

```bash
cargo test
```

```bash
bun scripts/e2e.ts
```

The second one runs the real program with a real browser, headless and away from your settings. Add `--online` for the YouTube parts. `scripts/linux.Dockerfile` runs it on Linux.
