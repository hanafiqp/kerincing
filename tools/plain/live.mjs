// A page that shows the simple icons while they are being made: new and changed icons appear by themselves.
//   node tools/plain/live.mjs [port]      then open http://127.0.0.1:4393
// Icons play as they do for a visitor. "Redraw" writes a note to tools/plain/redo.json (not in git).
import { createServer } from "node:http";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../../", import.meta.url)), port = +(process.argv[2] ?? 4393), redo = `${root}tools/plain/redo.json`, wanted = `${root}tools/plain/wanted.json`;
const notes = () => (existsSync(redo) ? JSON.parse(readFileSync(redo, "utf8")) : {});
const state = () => {
  const has = {}; for (const f of readdirSync(`${root}studio/icons`)) if (f.endsWith("-simple.js")) has[f.slice(0, -10)] = statSync(`${root}studio/icons/${f}`).mtimeMs;
  const sets = existsSync(wanted) ? JSON.parse(readFileSync(wanted, "utf8")) : {}, listed = new Set(Object.values(sets).flat()), rest = Object.keys(has).filter((n) => !listed.has(n));
  return { sets: rest.length ? { ...sets, signs: rest } : sets, has, notes: notes() };
};
const TYPES = { js: "text/javascript", json: "application/json" };
createServer((req, res) => {
  const send = (code, type, body) => { res.writeHead(code, { "Content-Type": `${type}; charset=utf-8`, "Cache-Control": "no-store" }); res.end(body); };
  if (![`127.0.0.1:${port}`, `localhost:${port}`].includes(req.headers.host)) return send(403, "text/plain", "local only");
  const path = new URL(req.url, "http://x").pathname;
  if (req.method === "POST" && path === "/redo") {
    if (req.headers.origin !== `http://${req.headers.host}`) return send(403, "text/plain", "other page");
    let body = ""; req.on("data", (d) => { body += d; if (body.length > 4000) req.destroy(); });
    req.on("end", () => { try { const { name, note } = JSON.parse(body); if (!/^[a-z0-9-]{1,60}$/.test(name)) throw 0; const all = notes(); if (note == null) delete all[name]; else all[name] = String(note).slice(0, 300); writeFileSync(redo, JSON.stringify(all, null, 1) + "\n"); send(200, TYPES.json, "{}"); } catch { send(400, "text/plain", "bad note"); } });
    return;
  }
  if (path === "/state") return send(200, TYPES.json, JSON.stringify(state()));
  if (path === "/") return send(200, "text/html", readFileSync(new URL("live.html", import.meta.url)));
  if (/^\/studio\/(?:(?:icons|samples)\/)?[\w-]+\.js$/.test(path) && existsSync(root + path.slice(1))) return send(200, TYPES.js, readFileSync(root + path.slice(1)));
  send(404, "text/plain", "not here");
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}`));
