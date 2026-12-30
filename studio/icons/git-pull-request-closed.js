import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#FF5A5F", shade: "#D13A40" };
// Git family: round nodes (r 7) joined by bands 6.5 wide. Purple is the main line, the accent is the other branch.
const TRUNK = "M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z";
const TOP = "M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z";
const END = "M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z";
const ARM = "M32.75 37 L32.75 25.5 A3.25 3.25 0 0 1 39.25 25.5 L39.25 37 A3.25 3.25 0 0 1 32.75 37 Z";
const TIP = "M29 37 A7 7 0 1 0 43 37 A7 7 0 1 0 29 37 Z";
const X = "M29.71 9.37 A3.3 3.3 0 0 1 34.37 4.71 L36 6.33 L37.63 4.71 A3.3 3.3 0 0 1 42.29 9.37 L40.67 11 L42.29 12.63 A3.3 3.3 0 0 1 37.63 17.29 L36 15.67 L34.37 17.29 A3.3 3.3 0 0 1 29.71 12.63 L31.33 11 Z";
export default {
  name: "git-pull-request-closed", label: "Pull request closed", group: "Code & git", story: "The x shakes: request closed", color: C.base, accent: A.base,
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="branch">${solid(ARM, A, 1.6)}${solid(TIP, A, 1.6)}<circle cx="36" cy="37" r="2.8" fill="#fff"/></g>
  <g data-part="x">${solid(X, A, 1.4)}</g>
  <g data-part="trunk">${solid(TRUNK, C, 1.6)}${solid(TOP, C, 1.6)}<circle cx="12" cy="11" r="2.8" fill="#fff"/>
    <g data-part="end">${solid(END, C, 1.6)}<circle cx="12" cy="37" r="2.8" fill="#fff"/></g></g>
</svg>`,
  glyph: `
  <g data-part="branch"><path d="${ARM}"/><path d="${TIP}"/><circle class="ko" cx="36" cy="37" r="2.8"/></g>
  <path data-part="x" d="${X}"/>
  <g data-part="trunk"><path d="${TRUNK}"/><path d="${TOP}"/><circle class="ko" cx="12" cy="11" r="2.8"/><g data-part="end"><path d="${END}"/><circle class="ko" cx="12" cy="37" r="2.8"/></g></g>`,
  line: `
  <g data-part="branch"><path class="s ac" d="${ARM}"/><path class="s ac" d="${TIP}"/></g>
  <path data-part="x" class="s ac" d="${X}"/>
  <g data-part="trunk"><path class="s" d="${TRUNK}"/><path class="s" d="${TOP}"/><path data-part="end" class="s" d="${END}"/></g>`,
  parts: { branch: null, x: null, trunk: null, end: "trunk" },
  glass: { front: ["trunk"], back: ["branch", "x"] },
  motion: [
    { verb: "ring", part: "x", pivot: [36, 11], amp: 26, cycles: 2, tone: "none", sfx: "deny" },
    { verb: "pop", part: "branch", scale: 0.9, origin: "50% 100%", tone: "none", sfx: "none" },
  ],
  pen: { 0: "M36 23.55 L36 38.95", 1: [21.8, 6.2], 2: "M31.6 6.6 L40.4 15.4 M40.4 6.6 L31.6 15.4", 3: "M12 38.95 L12 9.05", 4: [23, 6.2] },
};
