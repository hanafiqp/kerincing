import { solid } from "./kit.js";
const C = { base: "#5B7CFA", shade: "#455ebe" };
const A = { base: "#FF9F43", shade: "#cc7f36" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const CARD = "M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z";
const RING = "M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z M10 11.2 H38 A2.8 2.8 0 0 1 40.8 14 V34 A2.8 2.8 0 0 1 38 36.8 H10 A2.8 2.8 0 0 1 7.2 34 V14 A2.8 2.8 0 0 1 10 11.2 Z";
const BOX = "M13 17.5 H19 A3.5 3.5 0 0 1 22.5 21 V27 A3.5 3.5 0 0 1 19 30.5 H13 A3.5 3.5 0 0 1 9.5 27 V21 A3.5 3.5 0 0 1 13 17.5 Z";
const CHECK = "M12.8 24.2 L15.2 26.6 L19.4 21.6";
const CHECK_F = "M13.79 23.21 L16.19 25.61 A1.4 1.4 0 0 1 14.21 27.59 L11.81 25.19 A1.4 1.4 0 0 1 13.79 23.21 Z M14.13 25.7 L18.33 20.7 A1.4 1.4 0 0 1 20.47 22.5 L16.27 27.5 A1.4 1.4 0 0 1 14.13 25.7 Z";
const HEAD = "M29.5 20.5 H35.5 A3.5 3.5 0 0 1 39 24 V28 A3.5 3.5 0 0 1 35.5 31.5 H29.5 A3.5 3.5 0 0 1 26 28 V24 A3.5 3.5 0 0 1 29.5 20.5 Z";
const ROD = "M32.5 20.5 L32.5 15.5";
const ROD_F = "M31 20.5 L31 15.5 A1.5 1.5 0 0 1 34 15.5 L34 20.5 A1.5 1.5 0 0 1 31 20.5 Z";
export default {
  name: "captcha", label: "Captcha", group: "Form controls", story: "Box gets checked, the robot shakes its head", color: C.base, accent: "#FF9F43",
  body: "ui", size: 0.95, glass: { back: ["robot", "box"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CARD, C, 1.4)}
  <g data-part="box"><path d="${BOX}" fill="${P.base}"/>
    <g data-part="check"><path d="${CHECK}" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  <g data-part="robot"><path d="${ROD}" fill="none" stroke="${A.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="${HEAD}" fill="${A.base}"/><circle cx="29.8" cy="26" r="1.6" fill="${P.base}"/><circle cx="35.2" cy="26" r="1.6" fill="${P.base}"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${RING}"/>
  <g data-part="box"><path d="${BOX}"/>
    <g data-part="check"><path class="ko" d="${CHECK_F}"/></g></g>
  <g data-part="robot"><path class="t2" d="${ROD_F}"/><path class="t2" d="${HEAD}"/><circle class="ko" cx="29.8" cy="26" r="1.6"/><circle class="ko" cx="35.2" cy="26" r="1.6"/></g>`,
  line: `
  <path class="s" d="${CARD}"/>
  <g data-part="box"><path class="s lt" d="${BOX}"/>
    <g data-part="check"><path d="${CHECK}"/></g></g>
  <g data-part="robot"><path d="${ROD}"/><path class="s ac" d="${HEAD}"/><circle class="dot" cx="29.8" cy="26" r="1.6"/><circle class="dot" cx="35.2" cy="26" r="1.6"/></g>`,
  parts: { box: null, check: "box", robot: null },
  motion: [
    { verb: "open", part: "check", hinge: [11.4, 24], mode: "fold", axis: "x", fold: 0, hold: 120, sfx: "success", sfxAt: 440 },
    { verb: "ring", part: "robot", pivot: [32.5, 34], style: "swing", amp: 12, cycles: 2, tone: "none", delay: 560, sfx: "none" },
  ],
  pen: { 0: [36.8, 7.4] },
};
