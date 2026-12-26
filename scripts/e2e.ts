// Drives a real Sofa with a real browser, headless, away from your settings.
//   bun scripts/e2e.ts            everything that works offline
//   bun scripts/e2e.ts --games    the console look, two phones racing and installed games
//   bun scripts/e2e.ts --more     casting, subtitles, seeing the TV on the phone and so on
//   bun scripts/e2e.ts --online   only the YouTube parts
// They are independent, so run them at the same time.
//   WINDOW=1                      in a real full-screen window
//   SHOTS=dir                     save screenshots there
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "fs";
import { tmpdir, networkInterfaces } from "os";
import { join } from "path";

const online = process.argv.includes("--online"), more = process.argv.includes("--more"), games = process.argv.includes("--games");
const shots = process.env.SHOTS;
if (shots) mkdirSync(shots, { recursive: true });
const home = mkdtempSync(join(tmpdir(), "sofa-e2e-"));
const port = 4600 + Math.floor(Math.random() * 3000);
const HOST = "a".repeat(32), GUEST = "b".repeat(32);
mkdirSync(join(home, "films"));
const ff = Bun.spawnSync(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "testsrc=s=320x180:d=60:r=5", "-c:v", "libvpx", "-b:v", "200k", "-deadline", "realtime", join(home, "films/Goa.Trip.2024.1080p.webm")]);
if (ff.exitCode) throw new Error("the test needs ffmpeg");

if (more) {
  const film = join(home, "films/Goa.Trip.2024.1080p.webm");
  for (const e of ["Dark.S01E01", "Dark.S01E02"]) copyFileSync(film, join(home, `films/${e}.webm`));
  mkdirSync(join(home, "hls"));
  const h = Bun.spawnSync(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "testsrc2=s=320x180:d=12:r=10", "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p", "-g", "20", "-f", "hls", "-hls_time", "2", "-hls_list_size", "0", join(home, "hls/one.m3u8")]);
  if (h.exitCode) throw new Error("the test needs ffmpeg with x264");
  writeFileSync(join(home, "films/Dark.S01E01.en.srt"), "1\r\n00:00:00,000 --> 00:00:50,000\r\nHello from the subtitles\r\n");
}

// An ordinary website: a grid of links, a search box, a popup and a second page.
const told: string[] = [];
const site = Bun.serve({ port: 0, fetch(r) {
  const p = new URL(r.url).pathname;
  if (p === "/cast.webm") {
    const f = Bun.file(join(home, "films/Goa.Trip.2024.1080p.webm")), from = Number(r.headers.get("range")?.match(/bytes=(\d+)/)?.[1] ?? 0);
    return new Response(f.slice(from), { status: 206, headers: { "content-type": "video/webm", "accept-ranges": "bytes", "content-range": `bytes ${from}-${f.size - 1}/${f.size}` } });
  }
  if (p.startsWith("/hls/")) return new Response(Bun.file(join(home, p)), { headers: { "content-type": p.endsWith("m3u8") ? "application/vnd.apple.mpegurl" : "video/mp2t", "access-control-allow-origin": "*" } });
  if (p === "/list.m3u") return new Response(`#EXTM3U\n#EXTINF:-1 group-title="News",Channel One\n${base}/hls/one.m3u8\n#EXTINF:-1,Broken\n${base}/hls/none.m3u8\n`);
  if (p === "/v1/search") return Response.json(r.url.includes("Atlantis") ? {} : { results: [{ name: "Pune", latitude: 18.51957, longitude: 73.85535 }] });
  if (p === "/v1/forecast") return Response.json(r.url.includes("latitude=18.52&") ? { current: { temperature_2m: 23.6, weather_code: 2 }, daily: { temperature_2m_max: [28.4], temperature_2m_min: [14.1] } } : { error: true });
  if (more && p === "/schedule/web") return Response.json([["Harbour", "Netflix", 9], ["Unlisted", "Some Channel", 99], ["Kites", "Apple TV", 5]].map(([name, on, weight], i) => ({ _embedded: { show: { id: i + 1, name, weight, webChannel: { name: on }, officialSite: `${base}/title/${i + 1}`, genres: ["Drama"], premiered: "2026-01-02", summary: "<p>A <b>quiet</b> town.</p>" } } })));
  if (more && p.endsWith("/images")) return Response.json([{ type: "background", resolutions: { original: { url: `${base}/wide.jpg`, width: 1920 } } }]);
  if (p === "/complete/search") return Response.json(["lo", ["lofi", "lofi rain"]]);
  if (p === "/results") return new Response(`<script>var ytInitialData = ${JSON.stringify({ x: ["aqz-KE-bpKQ", "jNQXAC9IVRw"].map((videoId, i) => ({ videoRenderer: { videoId, title: { runs: [{ text: `Song ${i + 1}` }] }, ownerText: { runs: [{ text: "A band" }] }, lengthText: { simpleText: "3:21" } } })) })};</script>`);
  if (p === "/search/shows") return Response.json([{ show: { id: 9, name: "Lofi Nights", webChannel: { name: "Netflix" }, officialSite: `${base}/title/9` } }]);
  if (p.startsWith("/steam/apps/")) return p.includes("/271590/") ? new Response(Bun.file(join(import.meta.dir, "../ui/games/hairpin.jpg"))) : new Response("", { status: 404 });
  if (p.startsWith("/api/v2/appstream/")) return Response.json({ screenshots: [{ sizes: [{ width: "1920", src: `${base}/wide.jpg` }] }] });
  if (p === "/wide.jpg") return new Response(Bun.file(join(import.meta.dir, "../ui/img/earth.jpg")));
  if (p === "/events") return r.text().then((t) => { told.push(t); return new Response(""); });
  if (p === "/song") return new Response(`<!doctype html><title>song</title><video id=v src="/cast.webm" loop autoplay></video><video id=m src="/cast.webm" loop muted autoplay></video><script>window.hidden_ = new Audio("/cast.webm"); hidden_.loop = true; hidden_.play(); v.volume = .8;</script>`, { headers: { "content-type": "text/html" } });
  const html = (b: string) => new Response(`<!doctype html><title>${p}</title><body style="margin:40px;font:30px sans-serif">${b}`, { headers: { "content-type": "text/html" } });
  if (p === "/login") return html(`<form onsubmit="document.title='sent '+mail.value+' '+pass.value;return false"><label>Email<input id=mail type=email></label><label>Password<input id=pass type=password></label><button>Sign in</button></form>`);
  if (p === "/") return html(`<input id=q style="width:600px;height:50px"><div style="display:grid;grid-template-columns:repeat(4,300px);gap:30px;margin-top:40px">${[...Array(24)].map((_, i) => `<a href="/film/${i}" style="height:180px;background:#ccc">Film ${i}</a>`).join("")}</div><button onclick="window.open('/popup')" style="margin-top:30px">Popup</button><script>onkeydown=e=>{window.last=e.key}</script>`);
  return html(`<h1>${p}</h1><a href="/">Back to start</a>`);
} });
const base = `http://127.0.0.1:${site.port}`;
const inDocker = existsSync("/.dockerenv");
writeFileSync(join(home, "config.toml"), `name = "Shivansh"
port = ${port}
listen = "${inDocker ? "0.0.0.0" : "127.0.0.1"}"
host_token = "${HOST}"
guest_token = "${GUEST}"
media_dirs = [${JSON.stringify(join(home, "films"))}]
browser_args = ${inDocker ? '["--no-sandbox", "--disable-dev-shm-usage"]' : "[]"}
[[apps]]
id = "yt"
name = "YouTube"
url = "https://www.youtube.com/tv"
color = "#c4302b"
nav = "keys"
tv = true
[[apps]]
id = "site"
name = "Film site"
url = "${base}/"
color = "#17618f"
[[apps]]
id = "dead"
name = "Dead site"
url = "http://127.0.0.1:1/"
`);

const bin = process.env.SOFA ?? "target/debug/sofa";
const sofa = Bun.spawn(process.env.WINDOW ? [bin] : [bin, "--headless"], { env: { ...process.env, SOFA_HOME: home, SOFA_WEATHER: base, SOFA_SHOWS: base, SOFA_GAMES: join(home, "steam"), SOFA_SHOP: base, ...(online ? {} : { SOFA_SEARCH: base }) }, stderr: "inherit", stdout: "ignore" });
let failed = 0, passed = 0;
const limit = Number(process.env.LIMIT ?? 75);
setTimeout(() => { console.log(`FAIL took longer than ${limit} seconds`); sofa.kill(); setTimeout(() => process.exit(1), 5000); }, limit * 1000);
const cleanup = async () => { sofa.kill(); await Promise.race([sofa.exited, Bun.sleep(6000)]); site.stop(true); try { rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* Windows can hold on to a file */ } };

// Chrome sometimes never answers a question about a page it is replacing.
const soon = <T>(p: T | Promise<T>) => Promise.race([p, Bun.sleep(1500).then(() => { throw new Error("no answer"); })]) as Promise<T>;
async function until<T>(what: () => T | Promise<T>, ms = 8000): Promise<T | undefined> {
  const end = Date.now() + ms;
  while (Date.now() < end) { try { const v = await soon(what()); if (v) return v; } catch {} await Bun.sleep(60); }
}
async function check(name: string, what: () => any, ms?: number) {
  const ok = await until(what, ms);
  ok ? passed++ : failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  if (!ok) try { console.log("     last value:", JSON.stringify(await soon(what()))); } catch (e) { console.log("     ", String(e)); }
}

function phone(token: string, host = "127.0.0.1") {
  const ws = new WebSocket(`ws://${host}:${port}/ws`);
  const p: any = { ws, state: null, errors: [], denied: false, send: (m: any) => ws.send(JSON.stringify(m)), key: (k: string) => p.send({ t: "key", k }) };
  ws.onopen = () => ws.send(token);
  ws.onmessage = (e) => { const m = JSON.parse(e.data as string); if (m.ev === "state") p.state = m; if (m.ev === "error") p.errors.push(m.text); if (m.ev === "denied") p.denied = true; };
  return p;
}

try {
  const pf = join(home, "browser/DevToolsActivePort");
  await until(() => existsSync(pf) && readFileSync(pf, "utf8").includes("\n"), 20000);
  const [dp, path] = readFileSync(pf, "utf8").trim().split("\n");
  const cdp = new WebSocket(`ws://127.0.0.1:${dp}${path}`);
  await new Promise((r) => (cdp.onopen = r));
  let n = 0; const waits = new Map<number, (v: any) => void>();
  cdp.onmessage = (e) => { const m = JSON.parse(e.data as string); waits.get(m.id)?.(m.result ?? { error: m.error }); };
  const call = (method: string, params: any = {}, sessionId?: string) => new Promise<any>((r) => { waits.set(++n, r); cdp.send(JSON.stringify({ id: n, method, params, sessionId })); });
  const pages = async () => (await call("Target.getTargets")).targetInfos.filter((t: any) => t.type === "page");
  const attach = async (id: string) => (await call("Target.attachToTarget", { targetId: id, flatten: true })).sessionId as string;
  const run = async (s: string, expression: string) => (await call("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, s)).result?.value;
  const shot = async (s: string, name: string) => { if (shots) writeFileSync(join(shots, name + ".png"), Buffer.from((await call("Page.captureScreenshot", { format: "png" }, s)).data, "base64")); };

  const first = await until(async () => (await pages())[0]);
  const tvId = first.targetId, tv = await attach(tvId);
  const at = () => run(tv, "document.body.dataset.screen");
  const url = () => run(tv, "location.href");
  const on = () => run(tv, "document.querySelector('.tile.on')?.innerText || document.querySelector('.tile.on .face')?.innerText");

  await check("TV shows the home screen", async () => (await at()) === "home" && (await run(tv, "document.querySelectorAll('.tile').length")) >= 5);
  if (process.env.WINDOW) await check("the window fills the screen", () => run(tv, "innerWidth === screen.width && innerHeight === screen.height && screen.width === 1920"), 12000);
  await check("TV asks for a phone when none is connected", () => run(tv, "document.querySelector('#pair').classList.contains('on') && !!document.querySelector('#host-qr svg')"));
  await run(tv, "document.fonts.ready.then(()=>1)");
  await shot(tv, "tv-pairing");

  let me = phone(HOST);
  await check("phone connects as host", () => me.state?.role === "host");
  await check("the pairing panel goes away", () => run(tv, "!document.querySelector('#pair').classList.contains('on')"));
  await check("Sofa asks which home screen to show", () => me.state.choosing && run(tv, "document.querySelector('#choose.on .on')?.dataset.look === 'tv'")); await Bun.sleep(500); await shot(tv, "tv-choose");
  me.key("right"); await until(() => run(tv, "document.querySelector('#choose .on').dataset.look === 'console'")); me.key("ok");
  await check("Console can be picked right there", () => !me.state.choosing && me.state.look === "console" && run(tv, "document.body.dataset.look === 'console' && !document.querySelector('#choose.on')"));
  me.send({ t: "look", how: "tv" }); await until(() => run(tv, "document.body.dataset.look === 'tv'"));
  if (games) {
  // Two phones race each other.
  me.send({ t: "home" }); await until(async () => (await at()) === "home");
  me.send({ t: "look", how: "console" }); await check("the console look opens on games to get", () => run(tv, "document.body.dataset.look === 'console' && document.querySelector('#title').textContent === 'SuperTuxKart' && document.querySelector('#go').textContent === 'Get'")); await shot(tv, "tv-console");
  const mate = phone(GUEST); await until(() => mate.state);
  mate.send({ t: "look", how: "tv" }); mate.send({ t: "open_game", id: "hairpin" }); await Bun.sleep(400);
  await check("guests can't start a game or change the look", () => me.state.screen.at === "home" && me.state.look === "console");
  me.send({ t: "look", how: "tv" }); await check("the TV look comes back", () => run(tv, "document.body.dataset.look === 'tv'"));
  me.send({ t: "open_game", id: "nope" }); me.send({ t: "open_game", id: "hairpin" });
  await check("a game starts", () => run(tv, "!!game && game.look().phase === 'lobby'"), 20000);
  me.send({ t: "join", name: "Asha", key: "one" }); await until(() => me.state.players?.length === 1);
  mate.send({ t: "join", name: "Ben", key: "two" });
  await check("a friend takes the second seat", () => mate.state.game === "hairpin" && mate.state.players.map((p: any) => p.name).join() === "Asha,Ben");
  for (const p of [me, mate]) p.send({ t: "pad", x: 0, y: 1 });
  await check("holding the gas starts the race", () => run(tv, "game.look().phase === 'race' && game.look().racers.join() === '0,1'"), 25000);
  await check("both cars drive off", () => run(tv, "game.look().cars[0].v > 5 && game.look().cars[1].v > 5"), 20000);
  await run(tv, "game.skip(300, true)");
  await check("three laps end in results", () => run(tv, "game.look().phase === 'results' && document.querySelectorAll('.hp-board li').length === 4 && document.querySelectorAll('.hp-board .you').length === 2"), 15000);
  mate.ws.close(); await check("a phone that goes gives up its seat", () => me.state.players.length === 1);
  me.send({ t: "home" }); await check("home ends the game", async () => (await at()) === "home" && (await run(tv, "game === null")) && !me.state.game);

  // Games that are installed on the computer, from a pretend Steam.
  mkdirSync(join(home, "steam/steamapps"), { recursive: true });
  for (const [id, name] of [[271590, "Grand Theft Auto V"], [228980, "Steamworks Common Redistributables"], [7, "Zed's <b>Quest</b>"]] as const)
    writeFileSync(join(home, `steam/steamapps/appmanifest_${id}.acf`), `"AppState"\n{\n\t"appid"\t\t"${id}"\n\t"name"\t\t"${name}"\n\t"StateFlags"\t\t"4"\n\t"installdir"\t\t"${name.slice(0, 5)}"\n}`);
  me.send({ t: "rescan" });
  const names = () => me.state.installed.map((g: any) => g.name).join();
  await check("installed games turn up", () => names() === "Grand Theft Auto V,Zed's <b>Quest</b>");
  const gta = me.state.installed[0].id;
  await check("with a picture", () => me.state.installed[0].art && !me.state.installed[1].art);
  const art = (code: string) => fetch(`http://127.0.0.1:${port}/installed/${gta}?tile`, { headers: { "x-sofa": code } }).then((r) => r.status);
  await check("only for the owner", async () => (await art(HOST)) === 200 && (await art(GUEST)) === 404);
  me.send({ t: "look", how: "console" }); await check("the console look opens on them", () => run(tv, "document.querySelector('#title').textContent === 'Grand Theft Auto V' && document.querySelector('.tile.on .face').style.backgroundImage.includes('/installed/')")); await Bun.sleep(900); await shot(tv, "tv-installed");
  const friend = phone(GUEST); await until(() => friend.state); friend.send({ t: "open_installed", id: gta }); friend.send({ t: "remove_game", id: gta }); await Bun.sleep(300);
  await check("guests can't open or even see them", () => me.state.screen.at === "home" && names().startsWith("Grand") && !friend.state.installed);
  const state = async () => { const w = await call("Browser.getWindowForTarget", { targetId: tvId }); return w.bounds.windowState; };
  me.key("ok"); await check("OK opens one", async () => (await at()) === "program" && me.state.screen.name === "Grand Theft Auto V"); await Bun.sleep(500); await shot(tv, "tv-starting");
  await check("Sofa gets out of the way", async () => (await state()) === "minimized", 12000);
  me.send({ t: "home" }); await check("home brings Sofa back", async () => (await state()) === "fullscreen" && me.state.screen.at === "home" && (await at()) === "home");
  const kart = () => me.state.free.find((g: any) => g.id === "supertuxkart");
  await check("free games have pictures", () => kart()?.art, 15000);
  friend.send({ t: "get_game", id: "supertuxkart" }); me.send({ t: "get_game", id: "nope" }); await Bun.sleep(200); await check("a guest can't download one", () => !kart().busy);
  me.send({ t: "get_game", id: "supertuxkart" }); await check("getting one says so", () => kart().busy && run(tv, "!!document.querySelector('.tile.busy')"));
  await check("and says when it fails", async () => !kart().busy && (await run(tv, "document.querySelector('#toast').textContent")) === "SuperTuxKart didn't download");
  me.send({ t: "remove_game", id: gta }); await check("a game can be taken off", () => names() === "Zed's <b>Quest</b>");
  const more_ = async () => (await fetch(`http://127.0.0.1:${port}/programs`, { headers: { "x-sofa": HOST } })).json();
  await check("and is then offered with the other programs", async () => (await more_()).map((p: any) => p.name).join() === "Grand Theft Auto V,Extra program");
  for (const p of await more_()) me.send({ t: "add_game", id: p.id });
  await check("any program can be added", () => names() === "Grand Theft Auto V,Zed's <b>Quest</b>,Extra program");
  await check("the added one is remembered", () => readFileSync(join(home, "config.toml"), "utf8").includes('name = "Extra program"'));

  // How far a download is, and the computer's own settings.
  me.send({ t: "look", how: "console" }); me.send({ t: "get_game", id: "supertuxkart" });
  await check("a download shows how far it is", () => me.state.got[1] === 42 && run(tv, "[...document.querySelectorAll('[data-get]')].some((t) => t.dataset.get === 'supertuxkart' && t.querySelector('.seen i').style.width === '42%')"));
  await until(() => !kart().busy);
  await check("settings have their own row", () => run(tv, "grid.find((r) => r.key === 'setup').items.map((i) => i.name).join() === 'Wi-Fi,Bluetooth,Display,Sound,TV look'"));
  friend.send({ t: "open_settings", what: "wifi" }); await Bun.sleep(200); await check("guests can't open them", () => me.state.screen.at === "home");
  me.send({ t: "open_settings", what: "bluetooth" }); await check("Bluetooth settings open", async () => me.state.screen.name === "Bluetooth" && (await state()) === "minimized", 12000);
  me.key("down"); me.send({ t: "move", x: 5, y: 5 }); me.send({ t: "click" }); await Bun.sleep(200); await check("the remote is for the computer now", () => me.state.screen.at === "program" && !me.errors.some((e: string) => /computer|allow/.test(e)));
  me.send({ t: "home" }); await until(async () => (await at()) === "home");

  // Signing in, from a real phone page.
  const { targetId: phId } = await call("Target.createTarget", { url: `http://127.0.0.1:${port}/#${HOST}` }); const ph = await attach(phId);
  await call("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, ph);
  await until(() => run(ph, "!!S && S.role === 'host'"));
  await call("Target.activateTarget", { targetId: tvId });
  me.send({ t: "open_link", url: base + "/login" });
  await check("a page to sign in on starts in its first field", () => me.state.field?.name === "Email" && run(tv, "document.activeElement.id === 'mail'"));
  await check("the phone gets ready to type", () => run(ph, "document.body.dataset.tab === 'remote' && !document.querySelector('#typing').hidden && document.querySelector('#field-name').textContent === 'Email' && document.activeElement.id === 'text'")); await Bun.sleep(300); await shot(ph, "phone-typing");
  const type = (t: string) => run(ph, `(() => { const i = document.querySelector('#text'); i.value = ${JSON.stringify(t)}; i.dispatchEvent(new Event('input')); })()`);
  await type("a@b.c"); await run(ph, "document.querySelector('#enter').click()");
  await check("Enter goes on to the password", () => me.state.field?.secret && run(ph, "document.querySelector('#text').type === 'password' && document.querySelector('#text').value === ''"));
  await run(ph, "document.querySelector('#field-back').click()"); await check("Previous goes back", () => me.state.field?.name === "Email" && run(ph, "document.querySelector('#text').type === 'text'"));
  await run(ph, "document.querySelector('#field-next').click()"); await until(() => me.state.field?.secret);
  await type("hunter2"); await until(() => run(tv, "pass.value === 'hunter2'")); await check("what is typed stays on the page", () => !JSON.stringify(me.state).includes("hunter2") && !friend.state.field);
  await run(ph, "document.querySelector('#enter').click()"); await check("and then signs in", async () => (await run(tv, "document.title")) === "sent a@b.c hunter2");

  // A game controller, on a page that knows nothing about them.
  await call("Page.enable", {}, tv);
  await call("Page.addScriptToEvaluateOnNewDocument", { source: "Navigator.prototype.getGamepads = () => [{ buttons: [...Array(17)].map((_, i) => ({ pressed: i === window.press })), axes: [0, 0] }]" }, tv);
  me.send({ t: "open_link", url: base + "/film/3" }); await until(async () => (await url()) === base + "/film/3" && (await run(tv, "document.readyState")) === "complete");
  me.send({ t: "open_link", url: base + "/" }); await until(async () => (await url()) === base + "/" && (await run(tv, "document.readyState + typeof __sofaField")) === "completefunction"); await Bun.sleep(150);
  await run(tv, "window.press = 13; setTimeout(() => window.press = -1, 90)"); await check("a controller moves around a website", () => run(tv, "document.activeElement.id === 'q'"));
  await run(tv, "window.press = 8; setTimeout(() => window.press = -1, 90)"); await check("and goes home", async () => (await at()) === "home");
  } else if (more) {
  const web = `http://127.0.0.1:${port}`;
  const text = async (path: string, init?: any) => { const r = await fetch(web + path, init); return { status: r.status, body: await r.text(), head: r.headers }; };

  // YouTube's Cast button. The page itself needs the internet, so that is in --online.
  const dev = await text("/upnp/dial.xml");
  await check("a phone can read what the TV is", () => dev.head.get("application-url") === `${web}/apps` && dev.body.includes("<friendlyName>Sofa<"));
  const yt = await text("/apps/YouTube"); await check("YouTube is on offer and not running", () => yt.body.includes("<state>stopped</state>"));
  const other = await text("/apps/Netflix"); await check("other apps aren't", () => other.status === 404);
  const evil = await text("/apps/YouTube", { method: "POST", body: "v=1", headers: { origin: "https://evil.example" } }); await check("a website can't cast", () => evil.status === 403);
  const odd = await text("/apps/YouTube", { method: "POST", body: "a#b c" }); await check("an odd request is refused", () => odd.status === 400);

  // Being found on the network. Only the container listens there.
  if (inDocker) for (const [st, file] of [["urn:dial-multiscreen-org:service:dial:1", "dial.xml"], ["urn:schemas-upnp-org:device:MediaRenderer:1", "renderer.xml"]]) {
    let got = ""; const u = await Bun.udpSocket({ socket: { data: (_s, d) => { got += d.toString(); } } });
    u.send(`M-SEARCH * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nMAN: "ssdp:discover"\r\nMX: 1\r\nST: ${st}\r\n\r\n`, 1900, "239.255.255.250");
    await check(`a phone finds ${file} on the network`, async () => { const l = got.match(/LOCATION: (\S+)/)?.[1]; return !!l && l.endsWith(file) && (await fetch(l)).ok; }); u.close();
  }

  // DLNA, the way a gallery app does it.
  const soap = async (svc: string, name: string, args: any = {}, extra: any = {}) => { const esc = (v: any) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return text(`/upnp/control/${svc}`, { method: "POST", headers: { soapaction: `"urn:schemas-upnp-org:service:X:1#${name}"`, ...extra }, body: `<?xml version="1.0"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body><u:${name} xmlns:u="x">${Object.entries(args).map(([k, v]) => `<${k}>${esc(v)}</${k}>`).join("")}</u:${name}></s:Body></s:Envelope>` }); };
  const ren = await text("/upnp/renderer.xml"), avt = await text("/upnp/avt.xml");
  await check("the player describes itself", () => ren.body.includes("MediaRenderer:1") && avt.body.includes("SetAVTransportURI"));
  for (const [name, x] of [["renderer", ren], ["avt", avt], ["dial", dev]] as const) { const bad = await run(tv, `new DOMParser().parseFromString(${JSON.stringify(x.body)}, "text/xml").querySelectorAll("parsererror").length`); await check(`${name} description is valid`, () => bad === 0); }
  const sub = await text("/upnp/event/avt", { method: "SUBSCRIBE", headers: { callback: `<${base}/events>`, nt: "upnp:event" } }); await check("an app can follow along", () => sub.status === 200 && !!sub.head.get("sid") && told.some((t) => t.includes("NO_MEDIA_PRESENT")));
  const stolen = await text("/upnp/event/avt", { method: "SUBSCRIBE", headers: { callback: "<http://10.1.2.3/x>", nt: "upnp:event" } }); await check("but not send news elsewhere", () => stolen.status === 412);
  const early = await soap("avt", "Play", { InstanceID: 0 }); await check("nothing to play yet", () => early.status === 500 && early.body.includes("<errorCode>701<"));
  const js = await soap("avt", "SetAVTransportURI", { InstanceID: 0, CurrentURI: "javascript:alert(1)" }); await check("a script address is refused", () => js.status === 500);
  await soap("avt", "SetAVTransportURI", { InstanceID: 0, CurrentURI: `${base}/cast.webm`, CurrentURIMetaData: "<DIDL-Lite><item><dc:title>Tom &amp; Jerry</dc:title><upnp:class>object.item.videoItem</upnp:class></item></DIDL-Lite>" });
  await soap("avt", "Play", { InstanceID: 0, Speed: 1 });
  await check("a cast video plays", async () => (await at()) === "cast" && (await run(tv, "player.currentTime")) > 0.2 && (await run(tv, "$('#video-title').textContent")) === "Tom & Jerry");
  const info = async (n: string, k: string) => (await soap("avt", n, { InstanceID: 0 })).body.match(new RegExp(`<${k}>(.*?)<`))?.[1];
  await check("the app sees it playing", async () => (await info("GetTransportInfo", "CurrentTransportState")) === "PLAYING" && (await info("GetPositionInfo", "TrackDuration")) === "0:01:00");
  await soap("avt", "Seek", { InstanceID: 0, Unit: "REL_TIME", Target: "0:00:30" }); await check("the app can seek", async () => (await run(tv, "player.currentTime")) >= 30 && (await info("GetPositionInfo", "RelTime"))! >= "0:00:30");
  await soap("avt", "Pause", { InstanceID: 0 }); await check("and pause", async () => (await run(tv, "player.paused")) && (await info("GetTransportInfo", "CurrentTransportState")) === "PAUSED_PLAYBACK");
  await check("news reached the app", () => told.some((t) => t.includes("PAUSED_PLAYBACK")));
  await soap("rc", "SetVolume", { InstanceID: 0, Channel: "Master", DesiredVolume: 40 }); await check("and set the volume", async () => Math.abs((await run(tv, "player.volume")) - 0.4) < 0.01);
  await soap("avt", "Stop", { InstanceID: 0 }); await check("and stop", async () => (await at()) === "home" && (await info("GetTransportInfo", "CurrentTransportState")) === "STOPPED");

  // Subtitles and episodes.
  const dark = me.state.videos.find((v: any) => v.title === "Dark S01E01");
  me.send({ t: "play_video", id: dark.id });
  await check("subtitles show", () => run(tv, "player.textTracks[0]?.mode === 'showing' && player.textTracks[0].activeCues?.[0]?.text === 'Hello from the subtitles'"));
  await shot(tv, "tv-subtitles");
  me.send({ t: "subtitles" }); await check("and can be turned off", () => run(tv, "player.textTracks[0].mode === 'hidden'"));
  me.send({ t: "seek", at: 59 }); await check("the next episode starts by itself", async () => (await run(tv, "$('#video-title').textContent")) === "Dark S01E02" && (await run(tv, "player.currentTime")) > 0.1);
  me.send({ t: "seek", at: 20 }); await check("the phone can seek", async () => (await run(tv, "player.currentTime")) >= 20 && me.state.progress[0] >= 20);

  // Live TV and weather.
  me.send({ t: "channels", from: base + "/" }); await check("a list without channels is refused", () => me.errors.some((e: string) => e.includes("no channels")));
  me.send({ t: "channels", from: base + "/list.m3u" }); await check("channels load", () => me.state.channels[0] === 2);
  const chans = await (await fetch(web + "/channels", { headers: { "x-sofa": HOST } })).json(); const noChans = await text("/channels", { headers: { "x-sofa": GUEST } }); await check("guests can't list them", () => noChans.status === 403 && chans[0].name === "Channel One");
  me.send({ t: "home" }); await check("Live TV has its own row", () => run(tv, "grid.some((r) => r.key === 'live' && r.items.length === 2)"));
  me.send({ t: "play_channel", id: chans[0].id }); await check("a channel plays", async () => (await at()) === "live" && (await run(tv, "player.currentTime")) > 0.3, 8000);
  me.key("down"); await check("a broken channel says so and goes home", async () => (await at()) === "home" && (await run(tv, "$('#toast').textContent")) === "That channel isn't working", 8000);
  me.send({ t: "city", name: "Atlantis" }); await check("an unknown city is refused", () => me.errors.some((e: string) => e.includes("find that city")));
  me.send({ t: "city", name: "Pune" }); await check("the weather shows", () => run(tv, "$('#sky').textContent === '24° Partly cloudy'")); await shot(tv, "tv-weather");
  await run(tv, "lastKey = 0"); await until(async () => (await at()) === "ambient"); await Bun.sleep(300); await shot(tv, "tv-ambient-weather"); me.key("ok");
  me.send({ t: "say", text: "Take the rice off", minutes: 5 }); await check("a message can wait", () => me.state.later.length === 1);
  me.send({ t: "cancel_say", id: me.state.later[0].id ?? me.state.later[0][1] }); await check("and be cancelled", () => me.state.later.length === 0);
  me.send({ t: "play_video", id: me.state.videos.find((v: any) => v.title === "Dark S01E02").id }); await until(async () => (await at()) === "video"); me.send({ t: "seek", at: 20 }); await until(() => me.state.progress?.[0] >= 20);

  // Seeing the TV on the phone.
  const noShot = await text("/screen", { headers: { "x-sofa": GUEST } }); await check("a guest can't look at the TV", () => noShot.status === 403);
  const pic = await fetch(web + "/screen", { headers: { "x-sofa": HOST } }); const jpeg = new Uint8Array(await pic.arrayBuffer()); await check("the owner can", () => pic.status === 200 && jpeg[0] === 0xff && jpeg.length > 2000);
  const { targetId } = await call("Target.createTarget", { url: "about:blank" }); const ph = await attach(targetId);
  await call("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, ph);
  await call("Page.navigate", { url: `${web}/#${HOST}` }, ph); await until(() => run(ph, "!app.hidden"));
  const fits = () => run(ph, "document.documentElement.scrollWidth <= innerWidth");
  await check("the seek bar shows on the phone", () => run(ph, "!playing.hidden && $('#len').textContent === '1:00' && +seek.value >= 20")); await check("and fits", fits); await shot(ph, "phone-playing");
  me.send({ t: "home" }); await until(async () => (await at()) === "home");
  await check("the phone opens on Watch, with real logos", () => run(ph, "(() => { const known = S.apps.filter((a) => (brand(a.url) || {}).logo).length, drawn = [...document.querySelectorAll('#apps img.brand')].filter((i) => i.naturalWidth).length; return document.body.dataset.tab === 'apps' && known > 0 && drawn === known; })()"));
  await check("the phone lists new shows with pictures", () => run(ph, "[...document.querySelectorAll('#shows button')].map((b) => b.textContent).join() === 'Harbour,Kites' && [...document.querySelectorAll('#shows button')].every((b) => b.style.background.includes('blob:'))")); await shot(ph, "phone-watch");
  await check("so does the TV", () => run(tv, "[...document.querySelectorAll('.row h3')].some((h) => h.textContent === 'New on streaming')"));
  me.send({ t: "autostart", how: "ask" }); await check("the start option is kept", () => me.state.autostart === "ask");
  me.send({ t: "sounds", on: false }); await check("TV sounds can be turned off", () => me.state.sounds === false); me.send({ t: "sounds", on: true });
  const pair = (body: string, app = "app") => fetch(`http://127.0.0.1:${port}/pair`, { method: "POST", headers: { "x-sofa": app }, body });
  await check("a phone can tell this is a TV", async () => (await (await fetch(`http://127.0.0.1:${port}/hello`)).text()) === "sofa-tv");
  await check("the Home Screen icon is there", async () => { const r = await fetch(`http://127.0.0.1:${port}/icon.png`); return r.status === 200 && r.headers.get("content-type") === "image/png"; });
  await check("pairing is for the app only", async () => (await pair("", "")).status === 403); await pair("");
  await check("the TV shows a code for a new phone", () => run(tv, "/^\\d{4}$/.test($('#code p').textContent) && $('#code').classList.contains('on')")); await shot(tv, "tv-code");
  await check("the right digits pair it, once", async () => { const c = await run(tv, "$('#code p').textContent"); return (await (await pair(c)).text()) === HOST && (await pair(c)).status === 403; });
  await check("and the code goes away", () => run(tv, "!$('#code').classList.contains('on')"));
  const type = (sel: string, text: string) => run(ph, `(()=>{const i=document.querySelector('${sel} input'); i.value=${JSON.stringify(text)}; i.dispatchEvent(new Event('input'));})()`);
  await type("#link", "lo"); await check("typing on the phone suggests searches", () => run(ph, "[...document.querySelectorAll('#results .hints b')].map((b) => b.textContent).join() === 'lofi,lofi rain' && $('#browse').hidden"));
  await run(ph, "document.querySelector('#results .hints .row').click()"); await check("a search lists shows, then videos", () => run(ph, "[...document.querySelectorAll('#results .row b')].map((b) => b.textContent).join() === 'Lofi Nights,Song 1,Song 2'")); await check("and fits", fits); await shot(ph, "phone-search");
  await run(ph, "document.querySelectorAll('#results .plus')[1].click()"); await check("the plus adds it to the queue", () => me.state.queue.some((i: any) => i.video === "jNQXAC9IVRw"));
  await run(ph, "document.querySelectorAll('#results .row')[1].click()"); await check("a tap plays it on the TV, under its own name", async () => (await at()) === "queue" && me.state.now.video === "aqz-KE-bpKQ" && me.state.now.title === "Song 1"); await check("behind its picture until it moves", () => run(tv, "$('#cover').src.includes('aqz-KE-bpKQ')")); await check("and the phone stays on the results", () => run(ph, "document.body.dataset.tab === 'apps' && !$('#results').hidden && !$('#pp').hidden"));
  await run(ph, "document.querySelector('#link .clear').click()"); await check("clearing the search brings the apps back", () => run(ph, "!$('#browse').hidden && $('#results').hidden"));
  const search = (code?: string) => fetch(`http://127.0.0.1:${port}/find?q=x`, { headers: code ? { "x-sofa": code } : {} }).then((r) => r.status);
  await check("searching needs a code", async () => (await search()) === 403 && (await search(GUEST)) === 200);
  me.send({ t: "home" }); await until(async () => (await at()) === "home"); for (const i of me.state.queue) me.send({ t: "remove", id: i.id }); await Bun.sleep(900);
  await run(ph, "tab('remote')"); await run(ph, "$('#see').click()"); await check("the phone shows the TV", async () => { const w = await run(tv, "innerWidth / 2"); return Math.abs((await run(ph, "$('#tv-picture').naturalWidth")) - w) <= 1; }); await shot(ph, "phone-see");
  // Rows slide, and nobody taps where a tile used to be.
  let was = ""; await until(async () => { const now = await run(tv, "JSON.stringify([...document.querySelectorAll('.tile')].map((t) => t.getBoundingClientRect().x))"); const same = now === was; was = now; return same; });
  const spot = JSON.parse(await run(tv, "(()=>{const b=[...document.querySelectorAll('.tile')].find(t=>t.innerText==='Film site').getBoundingClientRect();return JSON.stringify([(b.x+b.width/2)/innerWidth,(b.y+b.height/2)/innerHeight])})()"));
  me.send({ t: "tap", x: spot[0], y: spot[1] }); await check("tapping the picture opens what is there", async () => (await url()) === base + "/");
  me.send({ t: "say", text: "Dinner <b>is</b> ready" }); await check("a message shows on top of an app", () => run(tv, "document.getElementById('__sofa_note')?.textContent === 'Dinner <b>is</b> ready'")); await shot(tv, "tv-note");
  me.send({ t: "home" }); await until(async () => (await at()) === "home");
  me.send({ t: "say", text: "Dinner is ready" }); await check("and on the home screen", () => run(tv, "$('#say').classList.contains('on') && $('#say').textContent === 'Dinner is ready'")); await Bun.sleep(400); await shot(tv, "tv-say");
  await call("Page.reload", {}, tv); me.send({ t: "say", text: "Tea is ready" }); await check("a message sent while the TV loads still shows", () => run(tv, "document.readyState === 'complete' && $('#say').classList.contains('on') && $('#say').textContent === 'Tea is ready'"));
  for (const t of ["apps", "more"]) { await run(ph, `tab('${t}')`); await check(`${t} still fits`, fits); }
  const pal = phone(GUEST); await until(() => pal.state); for (const m of [{ t: "say", text: "x" }, { t: "tap", x: 0, y: 0 }, { t: "power", what: "off" }, { t: "seek", at: 1 }]) pal.send(m);
  await check("guests can do none of this", () => pal.errors.length === 4);
  await call("Target.activateTarget", { targetId: tvId });
  // A game controller, as the browser reports one.
  await run(tv, "navigator.getGamepads = () => [{ buttons: [...Array(16)].map((_, i) => ({ pressed: i === 15 && window.press })), axes: [0, 0] }]; focus.row = grid.findIndex((r) => r.key === 'apps'); focus.cols = {}; place(); dispatchEvent(new Event('gamepadconnected')); window.press = true; setTimeout(() => (window.press = false), 120)");
  await check("a game controller moves the focus once", async () => (await run(tv, "focus.cols.apps")) === 1);
  } else {
  if (!online) {
  const bad = phone("c".repeat(32)); await check("a wrong code is refused", () => bad.denied && !bad.state);
  const res = await fetch(`http://127.0.0.1:${port}/media/${me.state.videos[0].id}?k=${HOST}`, { signal: AbortSignal.timeout(5000) });
  await check("a phone's code can't download files", () => res.status === 404);
  const cross = await fetch(`http://127.0.0.1:${port}/ws`, { headers: { origin: "http://evil.example", connection: "Upgrade", upgrade: "websocket", "sec-websocket-version": "13", "sec-websocket-key": "dGhlIHNhbXBsZSBub25jZQ==" } });
  await check("another website can't connect", () => cross.status === 403);
  // Listening on the network makes macOS ask for permission, so only the container does.
  const lan = inDocker && Object.values(networkInterfaces()).flat().find((i) => i && i.family === "IPv4" && !i.internal)?.address;
  if (lan) { const r = await fetch(`http://${lan}:${port}/tv`); await check("the TV page isn't served to the network", () => r.status === 404); }

  await check("starts on the first app", async () => (await on()) === "YouTube");
  await shot(tv, "tv-home");
  me.key("right"); await check("right moves the focus", async () => (await on()) === "Film site");
  me.key("ok"); await check("OK opens the app", async () => (await url()) === base + "/" && me.state.screen.name === "Film site");

  const box = () => run(tv, "document.activeElement.innerText || document.activeElement.id");
  await until(() => run(tv, "document.readyState==='complete'"));
  me.key("down"); await check("d-pad finds the first thing on a website", async () => (await box()) === "q");
  me.send({ t: "text", s: "héllo 1" }); await check("typing reaches the page", async () => (await run(tv, "q.value")) === "héllo 1");
  me.send({ t: "backspace" }); await check("backspace works", async () => (await run(tv, "q.value")) === "héllo ");
  me.key("down"); await check("d-pad down", async () => (await box()) === "Film 0");
  me.key("right"); me.key("right"); await check("d-pad right twice", async () => (await box()) === "Film 2");
  me.key("down"); await check("d-pad keeps its column", async () => (await box()) === "Film 6");
  await shot(tv, "tv-website");
  me.key("down"); me.key("down"); me.key("down"); me.key("down");
  await check("d-pad scrolls to things off screen", async () => (await box()) === "Film 22" && (await run(tv, "scrollY")) > 0);
  me.key("ok"); await check("OK follows a link", async () => (await url()).endsWith("/film/22"));
  me.key("back"); await check("back returns to the site", async () => (await url()) === base + "/");
  await until(() => run(tv, "document.readyState==='complete'"));
  await run(tv, "scrollTo(0,0)");
  me.send({ t: "move", x: -5000, y: -5000 }); me.send({ t: "move", x: 100, y: 200 });
  await check("trackpad moves a pointer", () => run(tv, "[...document.querySelectorAll('div[aria-hidden]')].some(d=>d.style.left==='87px'&&d.style.top==='187px')"));
  me.send({ t: "click" }); await check("trackpad clicks", async () => (await url()).endsWith("/film/0"));
  me.key("back"); await until(async () => (await url()) === base + "/" && run(tv, "document.readyState==='complete'"));
  await call("Runtime.evaluate", { expression: "document.querySelector('button').click()", userGesture: true }, tv);
  await check("a popup opens", async () => (await pages()).length === 2);
  await Bun.sleep(300);
  me.key("back"); await check("back closes the popup", async () => (await pages()).length === 1 && (await url()) === base + "/");
  me.key("back"); await check("back from the first page goes home", async () => (await at()) === "home" && me.state.screen.at === "home");

  me.send({ t: "open_app", id: "dead" }); await check("an app that won't open returns home and says so", async () => (await at()) === "home" && (await run(tv, "document.querySelector('#toast').textContent")).includes("Dead site"));
  me.send({ t: "open_link", url: "javascript:alert(1)" }); await check("a script link is refused", () => me.errors.some((e: string) => e.includes("web link")));
  me.send({ t: "open_link", url: base + "/film/3" }); await check("a pasted link opens", async () => (await url()) === base + "/film/3");
  me.send({ t: "home" }); await check("home button", async () => (await at()) === "home");

  const film = me.state.videos[0];
  await check("finds videos with tidy names", () => film.title === "Goa Trip 2024");
  await check("takes a still from each video", () => run(tv, "!!document.querySelector('.face.pic')"));
  me.key("down"); me.key("down"); me.key("down"); await check("the artwork follows the focus", async () => (await run(tv, "title.textContent")) === "Goa Trip 2024" && run(tv, "document.querySelector('#art .on').style.backgroundImage.includes('data:')"));
  await Bun.sleep(600); await shot(tv, "tv-home-video");
  for (let i = 0; i < 3; i++) me.key("up"); await check("up goes back to the apps", async () => (await on()) === "YouTube");
  me.send({ t: "play_video", id: film.id });
  await check("plays a local video", async () => (await at()) === "video" && (await run(tv, "player.currentTime")) > 0.3);
  me.key("right"); me.key("right"); await check("skips ahead", async () => (await run(tv, "player.currentTime")) > 19);
  me.key("play"); await check("pauses", () => run(tv, "player.paused"));
  await shot(tv, "tv-video");
  me.key("back"); await check("back leaves the video and remembers the spot", async () => (await at()) === "home" && me.state.videos[0].at > 19);
  await check("a new row doesn't move the focus", async () => (await run(tv, "document.querySelectorAll('.row').length")) === 6 && (await on()) === "YouTube");
  await check("offers to carry on", () => run(tv, "document.querySelector('.row h3').textContent === 'Keep watching'"));
  me.send({ t: "play_video", id: film.id }); await check("resumes where it stopped", async () => (await run(tv, "player.currentTime")) > 19);
  me.send({ t: "home" });

  }
  const pal = phone(GUEST); await check("guest connects and sees only the queue", () => pal.state?.role === "guest" && !pal.state.apps && !pal.state.videos);
  pal.key("ok"); await check("a guest can't use the remote", () => pal.errors.length === 1);
  pal.send({ t: "add", url: "https://youtu.be/jNQXAC9IVRw", by: "Ravi" }); await check("a guest adds a video", () => me.state.queue.length === 1 && me.state.queue[0].by === "Ravi");
  pal.send({ t: "add", url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", by: "Asha" });
  await check("the TV says who added it", async () => (await run(tv, "document.querySelector('#toast').textContent")).includes("Asha"));
  if (online) { await check("titles are looked up", () => me.state.queue[0].title === "Me at the zoo"); me.key("down"); me.key("right"); me.key("right"); await Bun.sleep(1200); await shot(tv, "tv-home-queue"); }

  if (!online) {
  // The phone page itself, at phone size.
  const { targetId } = await call("Target.createTarget", { url: "about:blank" }); const ph = await attach(targetId);
  await call("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, ph);
  await call("Page.navigate", { url: `http://127.0.0.1:${port}/#${HOST}` }, ph);
  await check("the phone page connects and hides its code", () => run(ph, "!app.hidden && location.hash === ''"));
  const fits = () => run(ph, "document.documentElement.scrollWidth <= innerWidth");
  await run(ph, "tab('remote')"); await check("remote fits the phone", fits); await shot(ph, "phone-remote");
  const tap = async (sel: string) => { const [x, y] = await run(ph, `(()=>{const b=document.querySelector(${JSON.stringify(sel)});b.scrollIntoView({block:"nearest"});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (const type of ["mousePressed", "mouseReleased"]) await call("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }, ph); };
  me.key("back"); await until(async () => (await on()).startsWith("Goa"));
  await tap("[data-k=down]"); await check("tapping the phone moves the TV once", async () => (await on()) === "YouTube"); if (failed) console.log("     focus:", await on(), await run(tv, "JSON.stringify([focus, pairing, ambient, S.screen])"), "phone:", await run(ph, "ws.readyState+' '+$('#toast').textContent"));
  for (const t of ["apps", "queue", "more"]) { await tap(`[data-tab=${t}]`); await Bun.sleep(150); await check(`${t} tab fits the phone`, fits); await shot(ph, "phone-" + t); }

  // Files that are on the phone.
  const photoFile = join(home, "beach.png"), clip = join(home, "films/Goa.Trip.2024.1080p.webm");
  Bun.spawnSync(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "color=teal:s=640x360", "-frames:v", "1", photoFile]);
  await call("DOM.enable", {}, ph);
  const root = (await call("DOM.getDocument", {}, ph)).root.nodeId;
  const { nodeId } = await call("DOM.querySelector", { nodeId: root, selector: "#files" }, ph);
  await call("DOM.setFileInputFiles", { files: [photoFile, clip], nodeId }, ph);
  await check("a photo on the phone shows on the TV", async () => (await at()) === "phone" && (await run(tv, "$('#photo').naturalWidth")) === 640);
  await tap("[data-tab=apps]"); await shot(ph, "phone-files"); await check("phone files fit the phone", fits);
  // Chromium holds back video in a tab that is behind another.
  await call("Target.activateTarget", { targetId: tvId });
  me.key("right"); await check("right moves on to the phone's video", async () => (await run(tv, "player.currentTime")) > 0.2 && (await run(tv, "player.duration")) > 59);
  me.key("right"); me.key("right"); await check("it can skip ahead", async () => (await run(tv, "player.currentTime")) > 19);
  me.send({ t: "speed", x: 1.5 }); await check("speed changes", () => run(tv, "player.playbackRate === 1.5"));
  me.send({ t: "keep_phone", id: me.state.screen.id }); await check("a phone file can be kept on the computer", () => existsSync(join(home, "films/Goa.Trip.2024.1080p 2.webm")) && me.state.videos.length === 2);
  const spare = await fetch(`http://127.0.0.1:${port}/phone/${me.state.screen.id}?k=${HOST}`); await check("other devices can't fetch it", () => spare.status === 404);
  const post = await fetch(`http://127.0.0.1:${port}/piece/x`, { method: "POST", body: "x", headers: { "x-sofa": GUEST } }); await check("a guest can't send files", () => post.status === 403);
  await run(ph, "ws.close()"); await check("it keeps playing when the phone drops off", async () => { const a = await run(tv, "player.currentTime"); await Bun.sleep(400); return (await run(tv, "player.currentTime")) > a; });
  await until(() => run(ph, "ws.readyState === 1 && !app.hidden"));
  await check("reconnecting doesn't restart it", async () => (await run(tv, "player.currentTime")) > 19 && me.state.phone.length === 2);
  await call("Target.activateTarget", { targetId });
  await tap("#stop-phone"); await check("stopping returns home and deletes the copy", async () => (await at()) === "home" && me.state.phone.length === 0 && new Bun.Glob("*").scanSync(join(home, "from-phone")).next().done);
  await call("Page.navigate", { url: `http://127.0.0.1:${port}/#${GUEST}` }, ph);
  await check("scanning the guest code keeps the owner's remote", () => run(ph, "S && S.role === 'host' && location.hash === ''"));
  await run(ph, "localStorage.clear()"); await call("Page.navigate", { url: "about:blank" }, ph);
  await call("Page.navigate", { url: `http://127.0.0.1:${port}/#${GUEST}` }, ph);
  await check("a guest sees no remote or settings", () => run(ph, "S?.role === 'guest' && [...document.querySelectorAll('header .cap')].every((b) => !b.offsetParent)"));
  await check("guest page shows only the queue", () => run(ph, "S && S.role === 'guest' && getComputedStyle(document.querySelector('nav')).display === 'none'")); await shot(ph, "phone-guest");

  }
  if (online) {
    me.send({ t: "play_queue" });
    await check("the queue plays YouTube", () => me.state.now?.by === "Ravi" && me.state.progress?.[2] === true, 20000); await shot(tv, "tv-queue");
    me.send({ t: "volume", v: "down" }); await check("the volume keys turn YouTube down", () => run(tv, "yt.getVolume() === 95 && !yt.isMuted()"));
    me.send({ t: "volume", v: "up" }); await check("and back up", () => run(tv, "yt.getVolume() === 100"));
    await run(tv, "yt.seekTo(18.5, true)");
    await check("the next video starts by itself", () => me.state.now?.by === "Asha" && me.state.progress?.[2] === true, 20000);
    await shot(tv, "tv-queue-next");
    me.send({ t: "home" });
    me.send({ t: "open_app", id: "yt" });
    await check("YouTube opens as a TV app", async () => (await url()).startsWith("https://www.youtube.com/tv") && (await run(tv, "document.title")) === "YouTube on TV" && (await run(tv, "document.body.innerText.length")) > 50, 20000);
    await shot(tv, "tv-youtube");
    me.send({ t: "home" }); await until(async () => (await at()) === "home");
    const ask = async (what: string) => (await fetch(`http://127.0.0.1:${port}/${what}`, { headers: { "x-sofa": HOST } })).json();
    const found = await ask("find?q=big%20buck%20bunny"); await check("a phone search finds real videos", () => found.videos.length > 5 && found.videos.every((v: any) => v.title && v.by));
    const hints = await ask("suggest?q=big%20buck"); await check("and real suggestions", () => hints.length > 2);
    me.send({ t: "search", q: "lofi beats & rain" }); await check("a search from the phone shows on YouTube", async () => (await url()).includes("q=lofi%20beats") && (await run(tv, "document.body.innerText")).includes("Search results for lofi beats & rain"), 20000);
    me.send({ t: "search", q: "me at the zoo" }); await check("and so does the next one", async () => (await run(tv, "document.body.innerText")).includes("Search results for me at the zoo"), 15000); await shot(tv, "tv-search");
    const web = `http://127.0.0.1:${port}/apps/YouTube`;
    const cast = await fetch(web, { method: "POST", body: "pairingCode=0b7e7d6c-1111-2222-3333-444455556666&theme=cl", headers: { "content-type": "text/plain" } });
    await check("YouTube's Cast button opens the TV app", async () => cast.status === 200 && (await url()).startsWith("https://www.youtube.com/tv") && (await run(tv, "document.title")) === "YouTube on TV" && (await (await fetch(web)).text()).includes("<state>running<"), 20000);
    await fetch(web + "/run", { method: "DELETE" });
    await check("home puts the normal browser identity back", async () => (await at()) === "home" && (await run(tv, "navigator.userAgent")).includes("Chrome"));
  } else { me.send({ t: "remove", id: me.state.queue[0].id }); me.send({ t: "remove", id: me.state.queue[1].id }); me.send({ t: "play_queue" }); await check("empty queue shows the guest code", async () => (await at()) === "queue" && (await run(tv, "!!document.querySelector('#empty .qr svg')"))); await shot(tv, "tv-queue-empty"); me.send({ t: "home" }); }

  if (!online) {
  me.send({ t: "settings", name: "Shiv", accent: "#5fa8d3", idle_minutes: 7 });
  await check("settings change the TV and are saved", async () => (await run(tv, "greeting.textContent")).endsWith("Shiv") && readFileSync(join(home, "config.toml"), "utf8").includes("#5fa8d3"));
  await run(tv, "lastKey = 0"); await check("the clock takes over when idle", async () => (await at()) === "ambient"); await Bun.sleep(400); await shot(tv, "tv-ambient");
  me.key("ok"); await check("any key wakes it without pressing anything", async () => (await at()) === "home" && me.state.screen.at === "home");
  me.ws.close(); await Bun.sleep(300);
  await check("a phone that locks doesn't bring the code back", () => run(tv, "!document.querySelector('#pair').classList.contains('on')"));
  me = phone(HOST); await until(() => me.state);
  me.send({ t: "new_guest_code" }); await check("a new code signs guests out", () => pal.denied); await check("and leaves the host connected", () => me.ws.readyState === 1 && me.state);

  // The volume keys move whatever is playing.
  me.send({ t: "volume", v: "down" }); await check("the volume shows on the TV", () => run(tv, "document.querySelector('#__sofa_volume')?.style.opacity === '1'")); await shot(tv, "tv-volume");
  me.send({ t: "open_link", url: base + "/song" }); await until(async () => (await url()) === base + "/song");
  const vols = (want: number) => run(tv, `[v, hidden_].every((m) => Math.abs(m.volume - ${want}) < .01)`);
  await check("a website starts as loud as the TV", () => vols(0.95));
  for (let i = 0; i < 4; i++) me.send({ t: "volume", v: "down" });
  await check("the volume keys turn a website down, hidden players too", () => vols(0.75)); await shot(tv, "tv-volume-site");
  await run(tv, "v.volume = 1"); await check("a site can't turn itself back up", () => vols(0.75));
  me.send({ t: "volume", v: "mute" }); await check("mute works on a website", () => run(tv, "v.muted && hidden_.muted && m.muted"));
  me.send({ t: "volume", v: "up" }); await check("louder ends mute, but not for silent previews", async () => (await vols(0.8)) && (await run(tv, "!v.muted && !hidden_.muted && m.muted")));
  me.send({ t: "home" }); await until(async () => (await at()) === "home"); await check("Sofa's own videos follow", () => run(tv, "Math.abs(player.volume - .8) < .01"));

  // Kill the browser's page the way a crash would.
  me.send({ t: "open_app", id: "site" }); await until(async () => (await url()) === base + "/");
  call("Page.crash", {}, tv);
  await check("a crash brings up a fresh browser at home", async () => {
    if (me.state.screen.at !== "home") return false;
    const now = readFileSync(pf, "utf8").trim().split("\n")[0];
    const list = now !== dp && await (await fetch(`http://127.0.0.1:${now}/json`)).json();
    return list && list.some((t: any) => t.url.includes("/tv"));
  }, 15000);
}
  }
  } catch (e) { failed++; console.log("FAIL", e); }
await cleanup();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
