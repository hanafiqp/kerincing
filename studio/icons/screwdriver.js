import { solid } from "./kit.js";
const C = { base: "#FF4D5A", shade: "#D12F3D", light: "#FFDDE0" };
const STEEL = { base: "#B4C3D8", shade: "#8798B0" };
const BRASS = { base: "#F5C451", shade: "#C9952A" };
// Flat-head screwdriver on the diagonal, its blade in the slot of a screw that lies on the same axis (bottom left).
// Drawn upright in a local frame, then turned 45deg. The screw head is drawn over the blade's end.
// Twisting shows as the grip groove sliding across the handle.
const TILT = `transform="rotate(45 24 24)"`;
const HANDLE = "M17.2 5 A6.8 6.8 0 0 1 30.8 5 V13 C30.8 16 29 17.5 27.5 18.5 H20.5 C19 17.5 17.2 16 17.2 13 Z";
const SHAFT = "M21.2 18 H26.8 V29 L28.2 32 V39 H19.8 V32 L21.2 29 Z";
const SCREW = "M18.5 37 H29.5 A1.5 1.5 0 0 1 31 38.5 V41.5 H26.9 V47 L24 52 L21.1 47 V41.5 H17 V38.5 A1.5 1.5 0 0 1 18.5 37 Z";
export default {
  name: "screwdriver", label: "Screwdriver", group: "Tools", story: "Driver twists twice, drives the screw in", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="driver"><g ${TILT}>
    <path d="${SHAFT}" fill="${STEEL.base}"/><rect class="sh" x="25" y="18" width="1.8" height="11" fill="${STEEL.shade}"/>
    ${solid(SCREW, BRASS, 0)}<path class="dt" d="M21.1 44.6 L26.9 43 V44.8 L21.1 46.4 Z" fill="${BRASS.shade}"/>
    ${solid(HANDLE, C, 0)}<path class="dt" d="M20.5 18.5 H27.5 L28.8 16.2 H19.2 Z" fill="${C.shade}"/>
    <rect data-part="groove" x="20.3" y="2.5" width="2.6" height="10" rx="1.3" fill="${C.shade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="driver"><g ${TILT}>
    <path d="${SHAFT}"/><path class="gap" d="${SCREW}"/><path d="${SCREW}"/><path d="${HANDLE}"/>
    <rect data-part="groove" class="ko" x="20.3" y="2.5" width="2.6" height="10" rx="1.3"/></g></g>`,
  line: `
  <g data-part="driver"><g ${TILT}>
    <path class="s ac" d="${SHAFT}"/><path class="s lt" d="${SCREW}"/><path class="s" d="${HANDLE}"/>
    <path data-part="groove" d="M21.6 4.5 V11.5"/></g></g>`,
  parts: { driver: null, groove: "driver" },
  motion: [
    // Two twists: the groove runs across the handle (300 ms) and comes back as the hand re-grips; the thread rasps on each.
    { verb: "slide", part: "groove", by: [4.8, 0], material: "none", hold: 80, sfx: "rasp" },
    { verb: "slide", part: "groove", by: [4.8, 0], material: "none", hold: 80, sfx: "rasp", delay: 700 },
    // The driver pushes the screw along its own axis for the whole turn.
    { verb: "slide", part: "driver", by: [-2, 2], material: "none", hold: 780 },
  ],
  pen: { 0: [11.6, 5.6], 2: [9.8, 5.6] },
};
