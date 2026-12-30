const C = { base: "#A6CE39", shade: "#7A9E1F", light: "#EEF8CC", straw: "#FF7BAC", leaf: "#5E8A12" };
const FRONT = "M14 14 H30 A2 2 0 0 1 32 16 V41 A2 2 0 0 1 30 43 H14 A2 2 0 0 1 12 41 V16 A2 2 0 0 1 14 14 Z";
const APPLE = "M22 25.5 C19 23.5 16 25 16 29 C16 33 19 36.2 22 35.2 C25 36.2 28 33 28 29 C28 25 25 23.5 22 25.5 Z";
const TOPF = "M12.5 14.2 L17 11 H36 L31.5 14.2 Z";
const SIDE = "M31 14 L36 11 V40 L31 43 Z";
export default {
  name: "juice-box", label: "Juice box", group: "Food & drink", story: "Straw pokes in, box gets a squeeze", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="box">
    <g data-part="straw"><path d="M27 20 V8.5 L31 4.8" fill="none" stroke="${C.straw}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-part="pack">
      <path class="sh" d="M31 14 L36 11 V40 L31 43 Z" fill="${C.shade}"/>
      <path class="sh" d="M12.5 14.2 L17 11 H36 L31.5 14.2 Z" fill="${C.light}"/>
      <path d="${FRONT}" fill="${C.base}"/>
      <path d="${APPLE}" fill="${C.light}"/>
      <path class="dt" d="M22 25 C22 23 23.5 21.6 25.5 21.6 C25.5 23.6 24 25 22 25 Z" fill="${C.leaf}"/>
      <rect class="hl" x="14.5" y="17" width="1.8" height="20" rx=".9" fill="#fff" opacity=".35"/></g></g>
</svg>`,
  glyph: `
  <g data-part="box">
    <g data-part="straw"><path d="M25.5 20 V7.9 L29.9 3.7 A1.5 1.5 0 0 1 32.1 5.9 L28.5 9.1 V20 Z"/></g>
    <g data-part="pack">
      <path class="t2" d="${SIDE}"/>
      <path class="gap" d="${TOPF}"/><path class="t2" d="${TOPF}"/>
      <path class="gap" d="${FRONT}"/><path d="${FRONT}"/>
      <path class="ko" d="${APPLE}"/>
      <path class="ko dt" d="M22 24.6 C22 22.6 23.5 21.2 25.5 21.2 C25.5 23.2 24 24.6 22 24.6 Z"/></g></g>`,
  line: `
  <g data-part="box">
    <g data-part="straw"><path d="M27 20 V8.5 L31 4.8"/></g>
    <g data-part="pack">
      <path class="s" d="${SIDE}"/>
      <path class="s lt" d="${TOPF}"/>
      <path class="s" d="${FRONT}"/>
      <path class="s lt" d="${APPLE}"/></g></g>`,
  parts: { box: null, straw: "box", pack: "box" },
  motion: [
    { verb: "slide", part: "straw", by: [0, 3], hold: 260, material: "switch" },
    { verb: "press", part: "box", depth: 0.8, squash: "pack", delay: 520 },
  ],
  pen: { 1: "M33.5 12.3 L33.5 41.7", 2: "M13.8 12.6 L34.7 12.6", 3: [51.2, 6.7] },
};
