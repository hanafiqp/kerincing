// Shows how many visitors have played each icon, everyone together. This browser counts once per
// icon, however often it is pressed. Without a database, nothing is shown.
let counts = null, waiting = [], timer;
const KEY = "kerincing-played", mine = new Set();
try { for (const name of JSON.parse(localStorage.getItem(KEY)) ?? []) mine.add(name); } catch { /* starts empty */ }

const shown = new Set();
const redraw = () => { for (const fn of shown) fn(); };
export const onPlays = (fn) => { shown.add(fn); if (counts) fn(); };
export const playsOf = (name) => (counts ? counts[name] ?? 0 : null);
export const words = (n) => (n === 0 ? "No visitors have played it yet" : `Played by ${n.toLocaleString("en")} ${n === 1 ? "visitor" : "visitors"}`);

async function load() {
  try {
    const r = await fetch("/api/plays");
    if (!r.ok) return;
    const now = await r.json(), first = !counts, before = counts ?? {};
    // The answer can be a few seconds old, so a number here never goes down.
    counts = now;
    for (const k in before) counts[k] = Math.max(before[k], now[k] ?? 0);
    if (first) for (const k of waiting) counts[k] = (counts[k] ?? 0) + 1; // pressed before the first answer came
    redraw();
  } catch { /* no counts today */ }
}
load();
setInterval(() => { if (counts && document.visibilityState === "visible") load(); }, 30000); // other visitors' plays

function send() {
  clearTimeout(timer);
  timer = undefined;
  if (!waiting.length) return;
  navigator.sendBeacon("/api/plays", JSON.stringify(waiting));
  waiting = [];
}
export function tally(name) {
  if (navigator.webdriver || mine.has(name)) return; // an automated browser, or counted before
  mine.add(name);
  try { localStorage.setItem(KEY, JSON.stringify([...mine])); } catch { /* counts again next visit */ }
  waiting.push(name);
  timer ??= setTimeout(send, 3000);
  if (counts) { counts[name] = (counts[name] ?? 0) + 1; redraw(); }
}
addEventListener("pagehide", send);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") send(); });
