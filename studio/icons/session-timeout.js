import { solid } from "./kit.js";
const C = { base: "#F0743E", shade: "#BC4F1E", light: "#FFF4EC", rule: "#F6C3A8", clock: "#FFC93C", clockShade: "#D99A1A", hand: "#7A3412" };
// A signed-in window whose time is running out: a big clock over the browser frame.
const FRAME = "M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z";
const PAGE = "M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z";
const CLOCK = `cx="33" cy="32.5" r="11"`;
export default {
  name: "session-timeout", label: "Session timeout", group: "Access", story: "Clock ticks down, time is up", color: C.base, accent: C.clock,
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="window">${solid(FRAME, C, 1.6)}<path d="${PAGE}" fill="${C.light}"/>
  <circle cx="10.2" cy="12.5" r="1.7" fill="${C.light}"/><circle cx="15.8" cy="12.5" r="1.7" fill="${C.light}"/>
  <rect x="8.5" y="23" width="9.5" height="3" rx="1.5" fill="${C.rule}"/><rect class="dt" x="8.5" y="30" width="7" height="3" rx="1.5" fill="${C.rule}"/></g>
  <g data-part="clock"><circle class="sh" cx="33" cy="33.9" r="11" fill="${C.clockShade}"/><circle ${CLOCK} fill="${C.clock}"/>
    <path d="M33 32.5 H37.5" stroke="${C.hand}" stroke-width="2.6" stroke-linecap="round"/>
    <g data-part="hand"><path d="M33 32.5 V25.6" stroke="${C.hand}" stroke-width="2.6" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="window"><path d="${FRAME}"/><circle class="ko" cx="10.2" cy="12.5" r="1.7"/><circle class="ko" cx="15.8" cy="12.5" r="1.7"/>
  <rect class="ko" x="4" y="16.2" width="40" height="2.2"/>
    <rect class="ko" x="9" y="23" width="9.5" height="3" rx="1.5"/><rect class="ko dt" x="9" y="30" width="7" height="3" rx="1.5"/></g>
  <g data-part="clock"><circle class="gap" ${CLOCK}/><circle ${CLOCK}/><rect class="ko" x="31.6" y="31.1" width="7" height="2.8" rx="1.4"/>
    <g data-part="hand"><rect class="ko" x="31.6" y="24.6" width="2.8" height="9.3" rx="1.4"/></g></g>`,
  line: `
  <g data-part="window"><path class="s" d="${FRAME}"/><path class="s lt" d="${PAGE}"/><circle class="dot" cx="10.2" cy="12.6" r="1.6"/><circle class="dot" cx="15.8" cy="12.6" r="1.6"/>
  <path d="M10 24 H17"/><path class="dt" d="M10 31 H15"/></g>
  <g data-part="clock"><circle class="s ac" ${CLOCK}/><path d="M33 32.5 H37.5"/><g data-part="hand"><path d="M33 32.5 V26"/></g></g>`,
  parts: { window: null, clock: null, hand: "clock" },
  glass: { front: ["clock"], back: ["window"] },
  motion: [
    { verb: "spin", part: "hand", pivot: [33, 32.5], style: "tick", step: 90, steps: 3 },
    { verb: "pop", sfx: "alert", part: "clock", scale: 1.12, delay: 900, tone: "none" },
  ],
  pen: { 0: [20.6, 7.4] },
};
