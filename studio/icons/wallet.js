import { solid } from "./kit.js";
const C = { base: "#2FA36B", shade: "#1D7A4D", flap: "#3DBB7E", light: "#A9E8C8", card: "#FFC94D" };
const BODY = "M10 13 H36 A4 4 0 0 1 40 17 V35 A4 4 0 0 1 36 39 H10 A4 4 0 0 1 6 35 V17 A4 4 0 0 1 10 13 Z";
// The flap wraps round the right edge; its free end is a rounded tab with the snap on it.
const FLAP = "M30 19.5 H41 A3 3 0 0 1 44 22.5 V29.5 A3 3 0 0 1 41 32.5 H30 A6.5 6.5 0 0 1 30 19.5 Z";
export default {
  name: "wallet", label: "Wallet", group: "Front desk", story: "Snap pops, flap flops open, card peeks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="card"><rect x="13" y="8.5" width="17" height="8" rx="1.6" fill="${C.card}"/><rect class="dt" x="13" y="11" width="17" height="2" fill="#E8A92A"/></g>
  <g data-part="body">${solid(BODY, C)}
    <rect class="dt" x="9.5" y="16.5" width="27" height="19" rx="2.5" fill="none" stroke="${C.light}" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="1.6 2.2"/></g>
  <g data-part="flap">
    <path class="sh" d="${FLAP}" fill="${C.shade}" transform="translate(-1 1.8)"/>
    <path d="${FLAP}" fill="${C.flap}"/>
    <g data-part="snap"><circle cx="29" cy="26" r="2.6" fill="${C.light}"/><circle class="dt" cx="29" cy="26" r="1" fill="${C.shade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="card"><rect x="13" y="5.5" width="17" height="9" rx="3"/><rect class="ko dt" x="13" y="8.5" width="17" height="1.8"/></g>
  <g data-part="body"><rect class="gap" x="12" y="11" width="19" height="1.6"/><path d="${BODY}"/></g>
  <g data-part="flap"><path class="gap" d="${FLAP}"/><path d="${FLAP}"/>
    <g data-part="snap"><circle class="ko" cx="29" cy="26" r="2.4"/></g></g>`,
  line: `
  <g data-part="card"><rect class="s lt" x="13" y="8.5" width="17" height="10" rx="3"/></g>
  <g data-part="body"><path class="s" d="${BODY}"/><path class="dt" d="M10 18.5 H21"/></g>
  <g data-part="flap"><path class="s" d="${FLAP}"/>
    <g data-part="snap"><circle class="dot" cx="29" cy="26" r="2"/></g></g>`,
  parts: { card: null, body: null, flap: null, snap: "flap" },
  motion: [{ verb: "open", part: "flap", hinge: [40, 26], mode: "fold", axis: "x", fold: -0.4, flop: 0.22, pop: "snap", hold: 240, reveal: "card", revealBy: -4, material: "leather" }],
  pen: { 1: [8, 7.4] },
};
