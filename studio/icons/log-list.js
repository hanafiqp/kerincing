import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFF8E8" };
// A log panel: each line has a level mark and its message.
const PANEL = "M11.5 4.5 H36.5 A6.5 6.5 0 0 1 43 11 V37 A6.5 6.5 0 0 1 36.5 43.5 H11.5 A6.5 6.5 0 0 1 5 37 V11 A6.5 6.5 0 0 1 11.5 4.5 Z";
export default {
  name: "log-list", label: "Log list", group: "Build & deploy", story: "New lines print one by one", color: C.base,
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PANEL, C, 1.6)}
  <g data-part="row1" fill="${C.light}"><circle cx="13.5" cy="13" r="2.8"/><rect x="19.5" y="10.4" width="18" height="5.2" rx="2.6"/></g>
  <g data-part="row2" fill="${C.light}"><circle cx="13.5" cy="24" r="2.8"/><rect x="19.5" y="21.4" width="14" height="5.2" rx="2.6"/></g>
  <g data-part="row3" fill="${C.light}"><circle cx="13.5" cy="35" r="2.8"/><rect x="19.5" y="32.4" width="16.5" height="5.2" rx="2.6"/></g>
</svg>`,
  glyph: `
  <path d="${PANEL}"/>
  <g data-part="row1"><circle class="ko" cx="13.5" cy="13" r="2.8"/><rect class="ko" x="19.5" y="10.6" width="18" height="4.8" rx="2.4"/></g>
  <g data-part="row2"><circle class="ko" cx="13.5" cy="24" r="2.8"/><rect class="ko" x="19.5" y="21.6" width="14" height="4.8" rx="2.4"/></g>
  <g data-part="row3"><circle class="ko" cx="13.5" cy="35" r="2.8"/><rect class="ko" x="19.5" y="32.6" width="16.5" height="4.8" rx="2.4"/></g>`,
  line: `
  <path class="s" d="${PANEL}"/>
  <g data-part="row1"><circle class="dot" cx="13" cy="13" r="2"/><rect class="s lt" x="18.5" y="10.2" width="19" height="5.6" rx="2.8"/></g>
  <g data-part="row2"><circle class="dot" cx="13" cy="24" r="2"/><rect class="s lt" x="18.5" y="21.2" width="14" height="5.6" rx="2.8"/></g>
  <g data-part="row3"><circle class="dot" cx="13" cy="35" r="2"/><rect class="s lt" x="18.5" y="32.2" width="17" height="5.6" rx="2.8"/></g>`,
  parts: { row1: null, row2: null, row3: null },
  motion: [
    { verb: "pop", part: "row1", scale: 0.5, origin: "0% 50%", tone: "none", sfx: "typing" },
    { verb: "pop", part: "row2", scale: 0.5, origin: "0% 50%", tone: "none", sfx: "none", delay: 130 },
    { verb: "pop", part: "row3", scale: 0.5, origin: "0% 50%", tone: "none", sfx: "click", delay: 260 },
  ],
  pen: { 0: [36.8, 7.4], 2: "M36.2 13 L19.8 13", 4: "M31.2 24 L19.8 24", 6: "M34.2 35 L19.8 35" },
};
