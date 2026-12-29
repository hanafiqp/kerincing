// Counts presses per icon and shows the totals. Presses are gathered and sent together, so a
// visitor who tries fifty icons costs a few requests. Without a database, nothing is shown.
let counts = null, waiting = {}, timer;
const shown = new Set();
const redraw = () => { for (const fn of shown) fn(); };
export const onPlays = (fn) => { shown.add(fn); if (counts) fn(); };
export const playsOf = (name) => (counts ? (counts[name] ?? 0) + (waiting[name] ?? 0) : null);
export const words = (n) => (n === 0 ? "Not pressed yet" : `Pressed ${n.toLocaleString("en")} ${n === 1 ? "time" : "times"}`);

fetch("/api/plays").then((r) => (r.ok ? r.json() : null)).then((c) => { if (c) { counts = c; redraw(); } }).catch(() => { /* no counts today */ });

function send() {
  clearTimeout(timer);
  timer = undefined;
  if (!Object.keys(waiting).length) return;
  navigator.sendBeacon("/api/plays", JSON.stringify(waiting));
  if (counts) for (const k in waiting) counts[k] = (counts[k] ?? 0) + waiting[k];
  waiting = {};
}
export function tally(name) {
  if (navigator.webdriver) return; // an automated browser, not a visitor
  waiting[name] = (waiting[name] ?? 0) + 1;
  timer ??= setTimeout(send, 8000);
  if (counts) redraw();
}
addEventListener("pagehide", send);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") send(); });
