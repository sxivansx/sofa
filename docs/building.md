# Building Sofa

```bash
cargo run --release
```

`sofa` is one Rust program. It serves two web pages, the TV and the phone, and passes messages between them. It opens the browser you already have, full screen with its own profile, and drives it over the DevTools protocol.

| File | Job |
|---|---|
| `src/hub.rs` | What the TV is doing, and what each phone may ask for |
| `src/browser.rs`, `src/cdp.rs` | Start the browser and drive it |
| `src/search.rs`, `src/shows.rs` | Search from the phone, and what is new on streaming |
| `src/cast.rs` | Being found by other phone apps, and playing for them |
| `src/phone.rs` | Pull files from a phone while they play |
| `src/screens.rs` | Notice when a TV is plugged in |
| `src/inject.js` | The focus ring and pointer on ordinary websites |
| `src/server.rs` | Pages, files and sockets |
| `ui/tv`, `ui/remote` | The two pages, with no build step |

`sofa help` lists the commands, and `sofa config` prints where the settings file is.

## Tests

```bash
cargo test
```

```bash
bun scripts/e2e.ts
```

The second one runs the real program in a real browser, away from your settings. Add `--more` for the second half and `--online` for the parts that need YouTube. `scripts/linux.Dockerfile` runs them on Linux.

## Android app

```bash
sh android/build.sh dist/Sofa.apk
```

It needs the Android SDK and Java 17, and shows the same page the TV serves to phones.

## Releasing

Push a tag such as `v0.1.0`. GitHub builds every system and puts the downloads on the release.
