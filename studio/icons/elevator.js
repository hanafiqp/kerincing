import { solid } from "./kit.js";
const C = { base: "#5B6577", shade: "#3E4655", light: "#EEF1F6", glow: "#FFC23D", well: "#2F3644" };
const PANEL = "M18 4 H30 A7 7 0 0 1 37 11 V37 A7 7 0 0 1 30 44 H18 A7 7 0 0 1 11 37 V11 A7 7 0 0 1 18 4 Z";
export default {
  name: "elevator", label: "Elevator button", group: "Room", story: "Pressed in, lights up, dings", color: "#F2A81D",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PANEL, C)}
  <circle class="sh" cx="24" cy="15.5" r="6" fill="${C.well}"/>
  <g data-part="up">
    <circle cx="24" cy="14" r="6" fill="${C.light}"/>
    <circle data-part="upGlow" cx="24" cy="14" r="6" fill="${C.glow}" opacity="0"/>
    <path d="M24 11.4 L27 15.8 H21 Z" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.4" stroke-linejoin="round"/></g>
  <circle class="sh" cx="24" cy="35.5" r="6" fill="${C.well}"/>
  <circle cx="24" cy="34" r="6" fill="${C.light}"/>
  <path d="M24 36.6 L27 32.2 H21 Z" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
  glyph: `
  <path d="${PANEL}"/>
  <g data-part="up"><circle class="ko" cx="24" cy="14" r="6.2"/>
    <path d="M23 11 Q24 9.8 25 11 L27.6 15.1 Q28.2 16.3 26.8 16.3 H21.2 Q19.8 16.3 20.4 15.1 Z"/>
    <g data-part="upGlow" opacity="0"><circle cx="24" cy="14" r="4.4"/>
      <path class="ko" d="M23.4 11.9 Q24 11.1 24.6 11.9 L26.2 14.6 Q26.6 15.4 25.7 15.4 H22.3 Q21.4 15.4 21.8 14.6 Z"/></g></g>
  <circle class="ko" cx="24" cy="34" r="6.2"/>
  <path d="M23 37 Q24 38.2 25 37 L27.6 32.9 Q28.2 31.7 26.8 31.7 H21.2 Q19.8 31.7 20.4 32.9 Z"/>`,
  line: `
  <path class="s" d="${PANEL}"/>
  <g data-part="up"><circle class="s lt" cx="24" cy="14" r="5.8"/>
    <g data-part="upGlow" opacity="0"><circle class="s" cx="24" cy="14" r="5.8"/><path d="M13.8 14 H15.2 M32.8 14 H34.2"/></g>
    <path class="dot" d="M24 11.6 L26.8 15.6 H21.2 Z"/></g>
  <circle class="s lt" cx="24" cy="34" r="5.8"/><path class="dot" d="M24 36.4 L26.8 32.4 H21.2 Z"/>`,
  parts: { up: null, upGlow: "up" },
  motion: [{ verb: "press", part: "up", depth: 1.5, glow: "upGlow", ding: 1318 }],
  pen: { 0: [24.8, 7.4] },
};
