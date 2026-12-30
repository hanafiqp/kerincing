import { solid } from "./kit.js";
const C = { base: "#84CC16", shade: "#5E9A0A", light: "#EEFAD6", glass: "#CFE6FF", lamp: "#FF3B4E", mount: "#B8C2CF", mountShade: "#8592A3" };
// A wall-mounted security camera: a long box camera with a glass front, on a neck and arm from a wall plate.
// It pans down and up on its neck, ticking, while the red record lamp blinks.
const BODY = "M8.5 18.5 H30 A4 4 0 0 1 34 22.5 V28 A4 4 0 0 1 30 32 H8.5 A3.5 3.5 0 0 1 5 28.5 V22 A3.5 3.5 0 0 1 8.5 18.5 Z";
const GLASS = "M7.5 18.5 H10.5 V32 H7.5 A2.5 2.5 0 0 1 5 29.5 V21 A2.5 2.5 0 0 1 7.5 18.5 Z";
// Bracket: a wall plate on the right, an arm reaching left over the camera, and a short neck down into it.
const MOUNT = "M39.5 7 H41 A3 3 0 0 1 44 10 V27 A3 3 0 0 1 41 30 H39.5 A3 3 0 0 1 36.5 27 V17 H28.5 V20 H23.5 V15 A3 3 0 0 1 26.5 12 H36.5 V10 A3 3 0 0 1 39.5 7 Z";
const LAMP = `cx="29" cy="25.2" r="2"`;
export default {
  name: "cctv", label: "CCTV camera", group: "Security", story: "Camera pans, red lamp blinks", color: C.base, glowColor: C.lamp,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(MOUNT, { base: C.mount, shade: C.mountShade }, 1.2)}
  <g data-part="camera">${solid(BODY, C, 1.6)}
    <path d="${GLASS}" fill="${C.glass}"/>
    <rect class="dt" x="14" y="27.5" width="10" height="1.8" rx=".9" fill="${C.shade}"/>
    <rect class="hl" x="13" y="20.5" width="10" height="1.6" rx=".8" fill="#fff" opacity=".4"/>
    <circle ${LAMP} fill="${C.shade}"/>
    <circle data-part="lamp" ${LAMP} fill="${C.lamp}" opacity="0"/></g>
</svg>`,
  glyph: `
  <path d="${MOUNT}"/>
  <g data-part="camera"><path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="M8 21.5 H10.5 V29 H8 Z"/>
    <circle data-part="lamp" class="lit" ${LAMP} opacity="0"/></g>`,
  line: `
  <path class="s" d="${MOUNT}"/>
  <g data-part="camera"><path class="s" d="${BODY}"/><path class="s lt" d="${GLASS}"/>
    <circle data-part="lamp" class="lit" ${LAMP} opacity="0"/></g>`,
  parts: { camera: null, lamp: "camera" },
  motion: [
    { verb: "ring", part: "camera", pivot: [26, 19], style: "swing", amp: 9, cycles: 2, tone: "tick" },
    { verb: "light", sfx: "beep", glow: "lamp", blink: 2, hold: 250, delay: 150 },
  ],
  pen: { 0: "M40.26 8.32 L40.24 28.68 M40.25 15.87 L24.85 16.02", 1: [28.4, 5.9], 2: "M7.75 19.8 L7.75 30.7" },
};
