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

## What it does

- **A TV home screen** you move around with a d-pad.
- **YouTube's own TV interface**, not the desktop site.
- **Any website with a d-pad.** Sofa adds a focus ring to ordinary sites, and the phone turns into a trackpad for the rest.
- **Typing from the phone**, straight into whatever is on the TV.
- **A shared queue.** Guests scan their own code and add YouTube videos. They can't touch anything else, and you can sign them all out with one button.
- **Photos and videos from your phone**, picked in the remote and played over your Wi-Fi.
- **Videos on the computer**, which carry on from where you stopped.
- **A clock and your photos** when nobody is using it, and a sleep timer.

## Settings

Most are on the phone. The rest are in the file that `sofa config` prints:

| Setting | What it is |
|---|---|
| `media_dirs` | Folders to look for videos in |
| `photo_dir` | Photos for the idle screen |
| `browser`, `browser_args` | Use a certain browser, or pass it extra options |
| `port` | 4040 unless you change it |
| `listen` | `0.0.0.0` lets phones connect, `127.0.0.1` stops them |
| `apps[].nav` | `spatial` adds the focus ring, `keys` sends plain arrow keys |

## Good to know

- Everything between the phone and the TV stays on your Wi-Fi. Only the streaming apps and YouTube need the internet.
- Files from a phone are copied to the TV computer while they play, and deleted when you stop, pick others or restart Sofa.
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
