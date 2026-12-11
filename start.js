// Launcher: unpacks app.pack (the whole platform) next to this file, then starts it.
// Files under data/ are NEVER overwritten once they exist (your saved settings/records are safe).
// update 185: the saved autopilot setup (and every other file under app/data) can now survive Render redeploys:
//   * PERSIST_DIR=/var/data (a Render Disk mount path; /var/data is detected by itself when it exists) links app/data to <PERSIST_DIR>/data.
//   * Without a disk, the setup file you commit next to this file (data/autopilot-setup.json) is read as the starting setup.
import fs from "fs"; import path from "path"; import zlib from "zlib"; import crypto from "crypto";
import os from "os"; import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PACK = path.join(ROOT, "app.pack");

function readPack() {
  const raw = zlib.brotliDecompressSync(fs.readFileSync(PACK));
  const mlen = raw.readUInt32BE(0);
  const manifest = JSON.parse(raw.subarray(4, 4 + mlen).toString("utf8"));
  let off = 4 + mlen; const items = [];
  for (const m of manifest) { items.push({ name: m.n, buf: raw.subarray(off, off + m.s) }); off += m.s; }
  return items;
}
function isMine(dir) { try { fs.mkdirSync(dir, { recursive: true }); fs.accessSync(dir, fs.constants.W_OK); return true; } catch { return false; } }

function unpack(target) {
  const hash = crypto.createHash("sha256").update(fs.readFileSync(PACK)).digest("hex");
  const stamp = path.join(target, ".packhash"), listFile = path.join(target, ".packfiles.json");
  const items = readPack();
  if (fs.existsSync(stamp) && fs.readFileSync(stamp, "utf8") === hash && fs.existsSync(path.join(target, "server.js"))) {
    // verify nothing is missing (code files only)
    if (items.every(i => i.name.startsWith("data/") || fs.existsSync(path.join(target, i.name)))) return;
  }
  // remove code files that belonged to an older pack but not this one
  try { for (const old of JSON.parse(fs.readFileSync(listFile, "utf8"))) {
    if (!old.startsWith("data/") && !items.some(i => i.name === old)) { try { fs.unlinkSync(path.join(target, old)); } catch {} } } } catch {}
  for (const it of items) {
    const dest = path.join(target, it.name);
    if (it.name.startsWith("data/") && fs.existsSync(dest)) continue; // keep user data
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, it.buf);
  }
  fs.writeFileSync(listFile, JSON.stringify(items.map(i => i.name)));
  fs.writeFileSync(stamp, hash);
  console.log(`[launcher] unpacked ${items.length} files into ${target}`);
}

let APP = path.join(ROOT, "app");
if (!isMine(APP)) { // read-only install folder: fall back to temp dir, link node_modules so imports still resolve
  APP = path.join(os.tmpdir(), "craft-app");
  fs.mkdirSync(APP, { recursive: true });
  const nm = path.join(APP, "node_modules");
  if (!fs.existsSync(nm)) { try { fs.symlinkSync(path.join(ROOT, "node_modules"), nm, "junction"); } catch {} }
  try { fs.copyFileSync(path.join(ROOT, "package.json"), path.join(APP, "package.json")); } catch {}
}
// ---- update 185: where do the saved files live? -------------------------------------------------------------------------------
// 1) A setup file you ship in the repository (data/autopilot-setup.json next to this file) is the starting setup of a fresh server.
//    (Before 185 the server only looked INSIDE the unpacked app/ folder, so this file was never found.)
if (!process.env.AUTOPILOT_SETUP_FILE) process.env.AUTOPILOT_SETUP_FILE = path.join(ROOT, "data", "autopilot-setup.json");
// 2) A persistent disk: app/data becomes a link to <PERSIST_DIR>/data, so settings, records and the autopilot setup survive a redeploy.
function setupPersistence(appDir) {
  let dir = process.env.PERSIST_DIR;
  if (dir === undefined || dir === "") { try { if (fs.statSync("/var/data").isDirectory()) dir = "/var/data"; } catch { /* no disk mounted */ } }
  if (!dir || /^(off|no|false|0)$/i.test(dir)) { console.log("[launcher] No persistent disk configured (PERSIST_DIR). Saved settings are lost at every redeploy; the setup file shipped in the repository data/ folder is used as the starting setup."); return; }
  try {
    const dataDir = path.join(path.resolve(dir), "data");
    fs.mkdirSync(dataDir, { recursive: true }); fs.accessSync(dataDir, fs.constants.W_OK);
    const link = path.join(appDir, "data");
    let st = null; try { st = fs.lstatSync(link); } catch { /* not there yet */ }
    if (st && st.isSymbolicLink()) {
      let cur = ""; try { cur = path.resolve(path.dirname(link), fs.readlinkSync(link)); } catch { /* broken link */ }
      if (cur === dataDir) st = "linked"; else { fs.unlinkSync(link); st = null; }
    } else if (st && st.isDirectory()) { // a real data folder from an earlier run on this same disk: move its files across (never overwriting), then link
      fs.cpSync(link, dataDir, { recursive: true, force: false, errorOnExist: false });
      fs.rmSync(link, { recursive: true, force: true }); st = null;
    }
    if (st !== "linked") fs.symlinkSync(dataDir, link, "junction");
    process.env.CRAFT_PERSISTENT = "1";
    console.log(`[launcher] Persistent disk in use: ${dataDir} (app/data is linked to it - saved settings survive redeploys).`);
  } catch (e) {
    console.warn(`[launcher] PERSIST_DIR=${dir} could not be used (${(e && e.message) || e}) - continuing WITHOUT a persistent disk.`);
  }
}
setupPersistence(APP);
unpack(APP);
await import(pathToFileURL(path.join(APP, "server.js")).href);
