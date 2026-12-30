import { solid } from "./kit.js";
const C = { base: "#22B8CF", shade: "#1690A3" };
const A = { base: "#FFB020", shade: "#D98A00" };
// Two halves of a connector on one slanted line (drawn level, then turned): plug with two pins on the left, socket on the right.
const PLUG = "M20.5 11 V37 A2 2 0 0 1 18.5 39 H16.5 C9.5 39 5.4 34 4.8 27.5 H-0.5 A3.5 3.5 0 0 1 -0.5 20.5 H4.8 C5.4 14 9.5 9 16.5 9 H18.5 A2 2 0 0 1 20.5 11 Z";
const PINS = "M18 14 H25 A2.8 2.8 0 0 1 25 19.6 H18 Z M18 28.4 H25 A2.8 2.8 0 0 1 25 34 H18 Z";
const SOCKET = "M31 11 V37 A2 2 0 0 0 33 39 H33.6 C39.6 39 43 34 43.6 27.5 H48.5 A3.5 3.5 0 0 0 48.5 20.5 H43.6 C43 14 39.6 9 33.6 9 H33 A2 2 0 0 0 31 11 Z";
export default {
  name: "api-plug", label: "API plug", group: "Build & deploy", story: "Plug pushes into its socket, clicks", color: C.base, accent: A.base,
  body: "plastic", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(-45 24 24)"><g data-part="plug"><path d="${PINS}" fill="#B4C3D8"/>${solid(PLUG, C, 1)}</g>
    <g data-part="socket">${solid(SOCKET, A, 1)}</g></g>
</svg>`,
  glyph: `
  <g transform="rotate(-45 24 24)"><g data-part="plug"><path d="${PINS}"/><path d="${PLUG}"/></g>
    <g data-part="socket"><path class="gap" d="${SOCKET}"/><path d="${SOCKET}"/></g></g>`,
  line: `
  <g transform="rotate(-45 24 24)"><g data-part="plug"><path class="s lt" d="${PINS}"/><path class="s" d="${PLUG}"/></g>
    <g data-part="socket"><path class="s ac" d="${SOCKET}"/></g></g>`,
  parts: { plug: null, socket: null },
  glass: { front: ["plug"], back: ["socket"] },
  motion: [
    { verb: "slide", part: "plug", by: [5, 0], hold: 380, material: "switch" },
    { verb: "slide", part: "socket", by: [-4, 0], hold: 380, material: "none", sfx: "none" },
  ],
  pen: { 1: [30.8, 6.7], 2: [38.6, 6.4] },
};
