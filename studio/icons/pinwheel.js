const C = { base: "#F6BE2B", shade: "#E58E1A", light: "#FFF0C2", stick: "#4F9BD9" };
// Four sails around a pin; each sail runs from the centre out to a tip and curls back.
const VANE = "M24 18 V3.5 A10 10 0 0 1 34 13.5 Z";
// Line layer: pointed sails that share their inner edge with the next sail (small notches instead of
// wide gaps for the shadow to fill), all within 15 units of the pin so the spin never clips; a bigger
// pin cap covers where the sail edges meet (less navy in fun).
const VANE_L = "M24 18 V3.5 Q34 3.5 37 10.5 Q32 12.5 31 18 Z";
const vane = (a, fill) => `<path d="${VANE}" fill="${fill}" transform="rotate(${a} 24 18)"/>`;
export default {
  name: "pinwheel", label: "Pinwheel", group: "Leisure", story: "Breeze catches it, the sails spin", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="22.4" y="18" width="3.2" height="26" rx="1.6" fill="${C.stick}"/>
  <g data-part="blades">
    ${vane(0, C.base)}${vane(90, C.shade)}${vane(180, C.base)}${vane(270, C.shade)}
    <path class="dt" d="M24 18 V6.5 A7 7 0 0 1 28.5 9.5 Z" fill="${C.light}" opacity=".6"/>
    <path class="dt" d="M24 18 V6.5 A7 7 0 0 1 28.5 9.5 Z" fill="${C.light}" opacity=".6" transform="rotate(180 24 18)"/>
    <circle cx="24" cy="18" r="3.4" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <rect x="22.4" y="18" width="3.2" height="26" rx="1.6"/>
  <g data-part="blades">${[0, 90, 180, 270].map((a) => `<path d="${VANE}" transform="rotate(${a} 24 18)"/>`).join("")}
    <circle class="ko" cx="24" cy="18" r="1.8"/></g>`,
  line: `
  <path d="M24 22 V43"/>
  <g data-part="blades">${[0, 90, 180, 270].map((a) => `<path class="s${a % 180 ? " lt" : ""}" d="${VANE_L}" transform="rotate(${a} 24 18)"/>`).join("")}
    <circle class="s lt" cx="24" cy="18" r="3.8"/></g>`,
  parts: { blades: null },
  motion: [{ verb: "spin", sfx: "wind", part: "blades", pivot: [24, 18], turns: 2, duration: 1200, sound: "whoosh" }],
  pen: { 1: [22.4, 6.2], 2: [16.4, 6.2] },
};
