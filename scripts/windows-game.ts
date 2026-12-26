// Windows only: opens a stand-in GTA from Sofa on a real desktop, and checks what is in front.
//   powershell scripts/windows-game.ps1; bun scripts/windows-game.ts
import { dlopen, FFIType, ptr } from "bun:ffi";
import { mkdirSync, mkdtempSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

const user = dlopen("user32.dll", {
  GetForegroundWindow: { args: [], returns: FFIType.ptr },
  GetWindowTextW: { args: [FFIType.ptr, FFIType.ptr, FFIType.i32], returns: FFIType.i32 },
}).symbols;
const front = () => {
  const w = user.GetForegroundWindow(), b = new Uint16Array(256);
  return w ? String.fromCharCode(...b.subarray(0, user.GetWindowTextW(w, ptr(b), 256) && b.subarray(0, 256).indexOf(0))) : "(nothing)";
};
mkdirSync("shots", { recursive: true });
const picture = (name: string) => Bun.spawnSync(["powershell", "-NoProfile", "-Command", `Add-Type -A System.Windows.Forms,System.Drawing; $b=[Windows.Forms.Screen]::PrimaryScreen.Bounds; $i=New-Object Drawing.Bitmap $b.Width,$b.Height; [Drawing.Graphics]::FromImage($i).CopyFromScreen(0,0,0,0,$i.Size); $i.Save("$pwd\\shots\\${name}.png")`]);
const playing = () => Bun.spawnSync(["tasklist", "/fi", "imagename eq PlayGTAV.exe", "/fo", "csv", "/nh"]).stdout.toString().split("PlayGTAV.exe").length - 1;

const home = mkdtempSync(join(tmpdir(), "sofa-win-")), HOST = "a".repeat(32), port = 4711;
writeFileSync(join(home, "config.toml"), `port = ${port}\nlisten = "127.0.0.1"\nhost_token = "${HOST}"\nshows = false\nlook = "console"\npaired = true\n`);
const sofa = Bun.spawn([process.env.SOFA!], { env: { ...process.env, SOFA_HOME: home }, stdout: "inherit", stderr: "inherit" });
let failed = 0, state: any = null;
async function check(name: string, what: () => any, seconds = 15) {
  const from = Date.now();
  let ok = false;
  while (!(ok = !!what()) && Date.now() - from < seconds * 1000) await Bun.sleep(250);
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name} (${((Date.now() - from) / 1000).toFixed(1)}s, in front: ${front()})`);
}
await Bun.sleep(4000);
const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`);
ws.onopen = () => ws.send(HOST);
ws.onmessage = (e) => { const m = JSON.parse(e.data as string); if (m.ev === "state") state = m; };
const send = (m: any) => ws.send(JSON.stringify(m));
const gta = () => state?.installed.find((g: any) => g.name === "Grand Theft Auto V");

await check("Sofa fills the desktop", () => front().startsWith("Sofa"), 30);
await check("finds GTA where Rockstar put it", gta, 60);
console.log("     found:", state?.installed.map((g: any) => `${g.name} (${g.from})`).join(", ") || "nothing");
await check("gets its picture from Steam's shop", () => gta()?.art, 40);
send({ t: "look", how: "console" }); await Bun.sleep(1500); picture("1-home");
send({ t: "open_installed", id: gta()?.id });
await check("the game opens in front", () => front() === "Stand-in GTA", 20); const opened = Date.now();
await Bun.sleep(7000); await check("and stays there", () => front() === "Stand-in GTA", 1); picture("2-game");
send({ t: "home" }); await check("home brings Sofa in front of it", () => front().startsWith("Sofa")); await Bun.sleep(1500); picture("3-back");
send({ t: "open_installed", id: gta()?.id });
await check("opening it again goes back to it", () => front() === "Stand-in GTA", 20);
await check("without starting a second one", () => playing() === 1, 1);
await Bun.sleep(1500); send({ t: "key", k: "left" }); await check("the phone's arrows reach the game", () => front() === "Stand-in GTA got Left", 5);
send({ t: "text", s: "w" }); await Bun.sleep(300); send({ t: "key", k: "ok" }); await check("and OK", () => front() === "Stand-in GTA got Return", 5);
send({ t: "move", x: 30, y: 30 }); send({ t: "click" }); await check("and clicks", () => front() === "Stand-in GTA was clicked", 5);
await Bun.sleep(50000);
Bun.spawnSync(["taskkill", "/im", "PlayGTAV.exe"]);
await check("Sofa comes back by itself when the game closes", () => front().startsWith("Sofa") && state.screen.at === "home", 25); picture("4-closed");
// A real download, from Windows's own library, all the way to playing it.
await check("free games are on offer", () => state.free.length > 5, 5);
send({ t: "get_game", id: "supertux" }); await check("SuperTux starts downloading", () => state.free.find((g: any) => g.id === "supertux")?.busy, 5);
await check("and turns up with the installed games", () => state.installed.some((g: any) => g.name.startsWith("SuperTux")), 240);
const tux = () => state.installed.find((g: any) => g.name.startsWith("SuperTux"));
if (tux()) { send({ t: "open_installed", id: tux().id }); await check("it opens in front", () => /^SuperTux/.test(front()), 40); await Bun.sleep(4000); picture("5-supertux"); send({ t: "home" }); await check("and home still works", () => front().startsWith("Sofa")); }
send({ t: "open_settings", what: "display" }); await check("the computer's settings open", () => /^Settings/.test(front()), 30); await Bun.sleep(1500); picture("6-settings");
send({ t: "home" }); await check("and home leaves them", () => front().startsWith("Sofa"));
send({ t: "open_settings", what: "sound" }); await check("they open again", () => /^Settings/.test(front()), 30); send({ t: "home" }); await check("and home works straight away too", () => front().startsWith("Sofa")); await Bun.sleep(3000); await check("for good", () => front().startsWith("Sofa"), 1);
sofa.kill();
console.log(failed ? `${failed} failed` : "all good");
process.exit(failed ? 1 : 0);
