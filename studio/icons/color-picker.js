const C = { base: "#0EA5E9", shade: "#0A7DB3", light: "#D2EEFB" };
const BULB = { base: "#FF6B9A", shade: "#DB4777" };
// An eyedropper drawn upright, tilted 45deg (tip down-left) and lifted up-right to leave room for the drop.
const TILT = `transform="translate(3.5 -4.5) rotate(45 24 24)"`;
const SQUEEZE = "M18 15 V8 A6 6 0 0 1 30 8 V15 Z";
const COLLAR = "M15.5 14.5 H32.5 A1.5 1.5 0 0 1 34 16 V18.5 A1.5 1.5 0 0 1 32.5 20 H15.5 A1.5 1.5 0 0 1 14 18.5 V16 A1.5 1.5 0 0 1 15.5 14.5 Z";
const TUBE = "M19 20 H29 V34 L25.6 42.6 Q24 45.4 22.4 42.6 L19 34 Z";
const LIQUID = "M21.5 28 H26.5 V34.5 L24 40.8 L21.5 34.5 Z";
// The picked color, falling from the tip (tip rests near x 12.4, y 34.6).
const DROP = "M12.4 34.8 C14.6 37.9 16.4 39.7 16.4 41.3 A4 4 0 0 1 8.4 41.3 C8.4 39.7 10.2 37.9 12.4 34.8 Z";
export default {
  name: "color-picker", label: "Color picker", group: "Editing & text", story: "Bulb squeezes, a drop of color falls", color: C.base, accent: BULB.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="drop" d="${DROP}" fill="${C.base}" opacity="0"/>
  <g ${TILT}>
    <path d="${TUBE}" fill="#EAF6FC"/><path d="${LIQUID}" fill="${C.base}"/>
    <rect class="hl" x="20.6" y="22" width="1.5" height="9" rx=".75" fill="#fff" opacity=".8"/>
    <g data-part="bulb"><path class="sh" d="${SQUEEZE}" fill="${BULB.shade}" transform="translate(0 1.2)"/><path d="${SQUEEZE}" fill="${BULB.base}"/>
      <rect class="hl" x="20.5" y="6" width="1.6" height="6" rx=".8" fill="#fff" opacity=".45"/></g>
    <path d="${COLLAR}" fill="${C.base}"/><rect class="dt" x="14" y="17.8" width="20" height="1.4" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <path data-part="drop" d="${DROP}" opacity="0"/>
  <g ${TILT}>
    <path d="${TUBE}"/><path class="ko" d="M21.4 22 H26.6 V27 H21.4 Z"/>
    <g data-part="bulb"><path d="${SQUEEZE}"/></g>
    <path class="gap" d="${COLLAR}"/><path d="${COLLAR}"/></g>`,
  line: `
  <path data-part="drop" class="s" d="${DROP}" opacity="0"/>
  <g ${TILT}>
    <path class="s" d="${TUBE}"/>
    <g data-part="bulb"><path class="s ac" d="${SQUEEZE}"/></g>
    <path class="s lt" d="${COLLAR}"/></g>`,
  parts: { drop: null, bulb: null },
  motion: [
    // A squeeze is a pop that shrinks: the bulb pinches in and springs back.
    { verb: "pop", sfx: "squish", part: "bulb", scale: 0.8, origin: "50% 100%" , tone: "none" },
    { verb: "light", glow: "drop", delay: 140, hold: 260, tone: "none" },
    { verb: "slide", part: "drop", by: [0, 2], hold: 200, material: "none", delay: 140 },
  ],
  pen: { 1: [14, 5.6], 2: [14.6, 5.6], 3: "M15.3 17.25 L32.7 17.25" },
};
