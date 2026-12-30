import { solid, gloss } from "./kit.js";
const C = { base: "#6A63E8", shade: "#4B44C0", light: "#DCDAFB", card: "#F5B83D", ok: "#3DD68C" };
const BODY = "M15 4 H33 A4 4 0 0 1 37 8 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V8 A4 4 0 0 1 15 4 Z";
const keys = [15.5, 22, 28.5].flatMap((x) => [21.5, 25.5, 29.5].map((y) => `<rect class="dt" x="${x}" y="${y}" width="4" height="2.6" rx="1.2" fill="${C.light}" opacity=".85"/>`)).join("");
export default {
  name: "card-terminal", label: "Card terminal", group: "Front desk", story: "Card goes in, screen shows a tick", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="card"><rect x="15" y="24" width="18" height="20" rx="2" fill="${C.card}"/>
    <rect class="dt" x="15" y="37.5" width="18" height="2.4" fill="#D69419"/></g>
  ${solid(BODY, C)}${gloss(15, 6, 8)}
  <rect x="15" y="8.5" width="18" height="9.5" rx="2" fill="${C.light}"/>
  <g data-part="ok" opacity="0"><rect x="15" y="8.5" width="18" height="9.5" rx="2" fill="${C.ok}"/>
    <path d="M20.5 13.3 L23 15.7 L27.5 10.9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>
  ${keys}
</svg>`,
  glyph: `
  <g data-part="card"><rect x="15" y="24" width="18" height="20" rx="3"/><rect class="ko dt" x="15" y="37.5" width="18" height="2.4"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><rect class="ko" x="15" y="8.5" width="18" height="9.5" rx="3"/>
  <g data-part="ok" opacity="0"><path d="M19.6 13.6 L21.2 12 L23 13.8 L26.8 10 L28.4 11.6 L23 17 Z"/></g>
  ${[15.5, 22, 28.5].flatMap((x) => [21.5, 25.5, 29.5].map((y) => `<rect class="ko dt" x="${x}" y="${y}" width="4" height="2.6" rx="1.2"/>`)).join("")}`,
  line: `
  <g data-part="card"><rect class="s" x="15" y="24" width="18" height="20" rx="3"/><path class="dt" d="M16 39 H32"/></g>
  <path class="s" d="${BODY}"/><rect class="s lt" x="15.5" y="8.5" width="17" height="9.5" rx="3"/>
  <g data-part="ok" opacity="0"><path d="M20.5 13.3 L23 15.7 L27.5 10.9"/></g>
  <path class="dt" d="M17 23 H31 M17 27 H31"/>`,
  parts: { card: null, ok: null },
  motion: [
    { verb: "slide", sfx: "success", part: "card", by: [0, -5], hold: 700, material: "switch" },
    { verb: "light", glow: "ok", delay: 110, hold: 520, tone: "ping" },
  ],
  pen: { 0: [36.8, 5.6], 2: [26, 7.3] },
};
