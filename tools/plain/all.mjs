// Every simple drawing by the name of its icon. One file per theme in sets/; a name is drawn once.
// PARTS are drawn for others to use (cloud-check, the clock of a sign): those icons are simple already, so their simple version would be the same picture.
import { readdirSync } from "node:fs";
export const PARTS = new Set(`file-text document file-code file-chart stairs chat-bubble eye-open gamepad heart life-buoy message-question rows-3 user-circle
  discount-percent message-text message-check message-plus message-x message-heart video-camera speaker face-smile face-sad heart-rate badge-check star columns-3
  server cloud-check cloud-x terminal shield-check shield-x shield-lock shield-warning zap settings-gear filter-funnel columns-2 rows-2 toggle-on checkbox clock
  volume pause rewind record-circle film-reel parking-sign droplet`.split(/\s+/));
export const from = new Map(); // icon name -> set
export const plain = {};
for (const f of readdirSync(new URL("sets/", import.meta.url)).filter((f) => f.endsWith(".mjs")).sort()) {
  const set = f.slice(0, -4), { default: icons } = await import(new URL(`sets/${f}`, import.meta.url));
  for (const [name, v] of Array.isArray(icons) ? icons.map((n) => [n, true]) : Object.entries(icons)) {
    if (PARTS.has(name)) continue;
    if (plain[name]) throw new Error(`"${name}" is drawn in sets/${from.get(name)}.mjs and in sets/${f}`);
    if (v === true) { plain[name] = { draw: true }; from.set(name, set); continue; } // its line drawing will do
    const { draw, motion, say, pair } = Array.isArray(v) ? { draw: v } : v;
    plain[name] = { draw: [draw].flat(2).join(""), motion, say, pair }; from.set(name, set);
  }
}
