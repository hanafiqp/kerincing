import { solid } from "./kit.js";
const C = { base: "#34C26B", shade: "#22974F" };
const A = { base: "#3B82F6", shade: "#2563C9" };
// The beetle of the "bug" icon, seen from above.
const HEAD = "M18.5 13 A5.5 5.5 0 1 0 29.5 13 A5.5 5.5 0 1 0 18.5 13 Z";
const BODY = "M24 16 C31 16 35.5 21 35.5 29 C35.5 37 30.5 42.5 24 42.5 C17.5 42.5 12.5 37 12.5 29 C12.5 21 17 16 24 16 Z";
const LEGS = "M12.42 23.16 L7.42 20.66 A1.3 1.3 0 0 1 8.58 18.34 L13.58 20.84 A1.3 1.3 0 0 1 12.42 23.16 Z M12.5 30.3 L7 30.3 A1.3 1.3 0 0 1 7 27.7 L12.5 27.7 A1.3 1.3 0 0 1 12.5 30.3 Z M13.8 36.53 L9.3 40.03 A1.3 1.3 0 0 1 7.7 37.97 L12.2 34.47 A1.3 1.3 0 0 1 13.8 36.53 Z M34.42 20.84 L39.42 18.34 A1.3 1.3 0 0 1 40.58 20.66 L35.58 23.16 A1.3 1.3 0 0 1 34.42 20.84 Z M35.5 27.7 L41 27.7 A1.3 1.3 0 0 1 41 30.3 L35.5 30.3 A1.3 1.3 0 0 1 35.5 27.7 Z M35.8 34.47 L40.3 37.97 A1.3 1.3 0 0 1 38.7 40.03 L34.2 36.53 A1.3 1.3 0 0 1 35.8 34.47 Z M20.53 9.86 L16.53 5.36 A1.3 1.3 0 0 1 18.47 3.64 L22.47 8.14 A1.3 1.3 0 0 1 20.53 9.86 Z M25.53 8.14 L29.53 3.64 A1.3 1.3 0 0 1 31.47 5.36 L27.47 9.86 A1.3 1.3 0 0 1 25.53 8.14 Z"; // six legs and two feelers
const LEGS_SEEN = "M12.42 23.16 L7.42 20.66 A1.3 1.3 0 0 1 8.58 18.34 L13.58 20.84 A1.3 1.3 0 0 1 12.42 23.16 Z M12.5 30.3 L7 30.3 A1.3 1.3 0 0 1 7 27.7 L12.5 27.7 A1.3 1.3 0 0 1 12.5 30.3 Z M13.8 36.53 L9.3 40.03 A1.3 1.3 0 0 1 7.7 37.97 L12.2 34.47 A1.3 1.3 0 0 1 13.8 36.53 Z M34.42 20.84 L39.42 18.34 A1.3 1.3 0 0 1 40.58 20.66 L35.58 23.16 A1.3 1.3 0 0 1 34.42 20.84 Z M20.53 9.86 L16.53 5.36 A1.3 1.3 0 0 1 18.47 3.64 L22.47 8.14 A1.3 1.3 0 0 1 20.53 9.86 Z M25.53 8.14 L29.53 3.64 A1.3 1.3 0 0 1 31.47 5.36 L27.47 9.86 A1.3 1.3 0 0 1 25.53 8.14 Z"; // one-color drawing: without the legs that lie under the check
const MARK = "M27.97 31.53 L31.32 34.87 L38.86 26.2 A3.5 3.5 0 0 1 44.14 30.8 L34.14 42.3 A3.5 3.5 0 0 1 29.03 42.47 L23.03 36.47 A3.5 3.5 0 0 1 27.97 31.53 Z";
export default {
  name: "bug-check", label: "Bug check", group: "Build & deploy", story: "Bug shivers, a check lands on it", color: C.base, accent: A.base,
  body: "creature", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="beetle"><path data-part="legs" d="${LEGS}" fill="${C.shade}"/>${solid(HEAD, C, 1)}${solid(BODY, C, 1.6)}
    <rect class="dt" x="23.1" y="17" width="1.8" height="25" fill="${C.shade}"/></g>
  <g data-part="mark">${solid(MARK, A, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="beetle"><path data-part="legs" d="${LEGS_SEEN}"/><path d="${HEAD}"/><path class="gap" d="${BODY}"/><path d="${BODY}"/></g>
  <g data-part="mark"><path class="gap" d="${MARK}"/><path class="t2" d="${MARK}"/></g>`,
  line: `
  <g data-part="beetle"><path data-part="legs" d="M13 22 L8 19.5 M12.5 29 H7 M13 35.5 L8.5 39 M35 22 L40 19.5 M35.5 29 H41 M35 35.5 L39.5 39 M21.5 9 L17.5 4.5 M26.5 9 L30.5 4.5"/>
    <path class="s" d="${HEAD}"/><path class="s" d="${BODY}"/><path class="dt" d="M24 17 V31"/></g>
  <path data-part="mark" class="s ac" d="${MARK}"/>`,
  parts: { beetle: null, legs: "beetle", mark: null },
  glass: { front: ["beetle"], back: ["legs"], top: ["mark"] },
  motion: [
    { verb: "ring", part: "beetle", pivot: [24, 28], amp: 7, cycles: 1, tone: "tick" },
    { verb: "pop", part: "mark", scale: 1.35, tone: "none", sfx: "success", delay: 360 },
  ],
  pen: { 2: [41, 5.9], 4: [24.2, 5.6] },
};
