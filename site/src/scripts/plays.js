// Shows how often each icon has been played: every press by every visitor, added together.
// Presses are gathered and sent in one go. Without a database, nothing is shown.
let counts = null, waiting = {}, timer;

// The server's answer can be a few seconds old. So this browser remembers the totals it has shown
// for icons pressed here, and for two minutes after a press a page never shows less.
const KEY = "kerincing-totals", FRESH = 120000;
const recent = () => { try { return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(KEY)) ?? {}).filter(([, [, at]]) => Date.now() - at < FRESH)); } catch { return {}; } };
const keep = (name) => { try { localStorage.setItem(KEY, JSON.stringify({ ...recent(), [name]: [counts[name], Date.now()] })); } catch { /* private window */ } };

const shown = new Set();
const redraw = () => { for (const fn of shown) fn(); };
export const onPlays = (fn) => { shown.add(fn); if (counts) fn(); };
export const totals = () => counts;
export const playsOf = (name) => (counts ? counts[name] ?? 0 : null);
export const words = (n) => `${n.toLocaleString("en")} total ${n === 1 ? "play" : "plays"}`;

async function load() {
  try {
    const r = await fetch("/api/plays");
    if (!r.ok) return;
    const now = await r.json(), first = !counts, before = counts ?? {};
    // The answer can be a few seconds old, so a number here never goes down.
    counts = now;
    for (const k in before) counts[k] = Math.max(before[k], now[k] ?? 0);
    for (const [k, [n]] of Object.entries(recent())) counts[k] = Math.max(counts[k] ?? 0, n);
    if (first) for (const k in waiting) counts[k] = (counts[k] ?? 0) + waiting[k]; // pressed before the first answer came
    redraw();
  } catch { /* no counts today */ }
}
load();
setInterval(() => { if (counts && document.visibilityState === "visible") load(); }, 30000); // other visitors' plays

function send() {
  clearTimeout(timer);
  timer = undefined;
  if (!Object.keys(waiting).length) return;
  navigator.sendBeacon("/api/plays", JSON.stringify(waiting));
  waiting = {};
  if (counts && document.visibilityState === "visible") setTimeout(load, 1500); // and see what the others did
}
export function tally(name) {
  if (navigator.webdriver) return; // an automated browser, not a visitor
  waiting[name] = (waiting[name] ?? 0) + 1;
  timer ??= setTimeout(send, 5000);
  if (counts) { counts[name] = (counts[name] ?? 0) + 1; keep(name); redraw(); }
}
addEventListener("pagehide", send);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") send(); });
