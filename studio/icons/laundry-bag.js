import { solid } from "./kit.js";
const C = { base: "#38A3F1", shade: "#1F7CC4", light: "#D6EEFF", cord: "#FFFFFF", toggle: "#FF8A3D" };
// Drawstring sack: frilled top, cinched neck, a shirt badge on the front, cord ends through a toggle.
const RUFFLE = "M15 12 C14.5 7.5 17.5 5.5 19.5 7.6 C20.8 5 23 4.6 24 6.8 C25 4.6 27.2 5 28.5 7.6 C30.5 5.5 33.5 7.5 33 12 Z";
const SACK = "M18 14 C12 18 7 25 7 33 C7 39.5 12 43.5 18 43.5 H30 C36 43.5 41 39.5 41 33 C41 25 36 18 30 14 Z";
const NECK = "M18.5 10.5 H29.5 A2 2 0 0 1 29.5 14.5 H18.5 A2 2 0 0 1 18.5 10.5 Z";
const SHIRT = "M19.5 30.5 L22 29 H26 L28.5 30.5 L31 33.8 L28.5 35.2 V40 A1 1 0 0 1 27.5 41 H20.5 A1 1 0 0 1 19.5 40 V35.2 L17 33.8 Z";
export default {
  name: "laundry-bag", label: "Laundry bag", group: "Concierge", story: "Cord toggle cinches, bag puffs up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bag">
    <path d="${RUFFLE}" fill="${C.shade}"/>
    ${solid(SACK, C, 1.5)}
    <path d="${NECK}" fill="${C.shade}"/>
    <path d="${SHIRT}" fill="${C.light}"/>
    <path d="M22.5 14 L23 21 M25.5 14 L25 21" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="M23 26 L22.2 28 M25 26 L25.8 28" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="toggle"><rect x="21" y="20.5" width="6" height="5.5" rx="2.2" fill="${C.toggle}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="bag">
    <path d="${RUFFLE}"/>
    <path class="gap" d="${SACK}"/><path d="${SACK}"/>
    <path class="gap" d="${NECK}"/><path d="${NECK}"/>
    <path class="ko" d="${SHIRT}"/>
    <rect class="ko" x="22.6" y="15.5" width="1.4" height="5"/><rect class="ko" x="24.6" y="15.5" width="1.4" height="5"/>
    <g data-part="toggle"><rect class="gap" x="21" y="20.5" width="6" height="5.5" rx="2.2"/><rect x="21" y="20.5" width="6" height="5.5" rx="2.2"/></g></g>`,
  line: `
  <g data-part="bag">
    <path class="s" d="${RUFFLE}"/>
    <path class="s" d="${SACK}"/>
    <path class="s" d="${NECK}"/>
    <path class="s lt" d="${SHIRT}"/>
    <path d="M24 14.5 V20.5"/>
    <g data-part="toggle"><rect class="s lt" x="21" y="20.5" width="6" height="5.5" rx="2.2"/></g></g>`,
  parts: { bag: null, toggle: "bag" },
  motion: [
    { verb: "slide", part: "toggle", by: [0, -4.5], hold: 260, material: "zip" },
    { verb: "pop", part: "bag", scale: 1.08, origin: "50% 100%", tone: "none", delay: 280, sfx: "rustle" },
  ],
  pen: { 1: [77, 7.2], 2: "M30.19 12.5 L17.81 12.5" },
};
