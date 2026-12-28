import { solid } from "./kit.js";
const C = { base: "#5B6577", shade: "#3E4655", light: "#EEF1F6", glow: "#FFC23D", well: "#2F3644" };
const PANEL = "M18 4 H30 A7 7 0 0 1 37 11 V37 A7 7 0 0 1 30 44 H18 A7 7 0 0 1 11 37 V11 A7 7 0 0 1 18 4 Z";
export default {
  name: "elevator", label: "Elevator button", story: "Pressed in, lights up, dings", color: "#F2A81D",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PANEL, C)}
  <circle cx="24" cy="17.5" r="7" fill="${C.well}"/>
  <g data-part="up">
    <circle cx="24" cy="16" r="7" fill="${C.light}"/>
    <circle data-part="upGlow" cx="24" cy="16" r="7" fill="${C.glow}" opacity="0"/>
    <path d="M24 12.8 L27.8 18.2 H20.2 Z" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.4" stroke-linejoin="round"/></g>
  <circle cx="24" cy="32.5" r="7" fill="${C.well}"/>
  <circle cx="24" cy="31" r="7" fill="${C.light}"/>
  <path d="M24 34.2 L27.8 28.8 H20.2 Z" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
  parts: { up: null, upGlow: "up" },
  motion: [{ verb: "press", part: "up", depth: 1.5, glow: "upGlow", ding: 1318 }],
};
