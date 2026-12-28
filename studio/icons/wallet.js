import { solid } from "./kit.js";
const C = { base: "#2FA36B", shade: "#1D7A4D", light: "#A9E8C8", card: "#FFC94D" };
const BODY = "M10 13 H36 A4 4 0 0 1 40 17 V35 A4 4 0 0 1 36 39 H10 A4 4 0 0 1 6 35 V17 A4 4 0 0 1 10 13 Z";
const FLAP = "M27 19 H41 A3 3 0 0 1 44 22 V30 A3 3 0 0 1 41 33 H27 Z";
export default {
  name: "wallet", label: "Wallet", story: "Snap pops, flap opens, card peeks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="card"><rect x="13" y="8.5" width="17" height="8" rx="1.6" fill="${C.card}"/><rect x="13" y="11" width="17" height="2" fill="#E8A92A"/></g>
  <g data-part="body">${solid(BODY, C)}
    <rect x="9.5" y="16.5" width="27" height="19" rx="2.5" fill="none" stroke="${C.light}" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="1.6 2.2"/></g>
  <g data-part="flap">${solid(FLAP, C, 1.6)}
    <circle cx="38" cy="26" r="2.3" fill="${C.light}"/><circle cx="38" cy="26" r=".9" fill="${C.shade}"/></g>
</svg>`,
  parts: { card: null, body: null, flap: null },
  motion: [{ verb: "open", part: "flap", hinge: [40, 26], mode: "fold", axis: "x", fold: -0.55, hold: 220, reveal: "card", revealBy: -4, material: "leather" }],
};
