import { solid } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1", light: "#DCE6FF", accent: "#8C9BFF" };
const SCREEN = "M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z";
const DECK = "M4 31 H44 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 Z";
export default {
  name: "laptop", label: "Laptop", story: "Lid closes over the keys, opens, lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="screen">${solid(SCREEN, C, 1.2)}
    <rect x="10.5" y="12.5" width="27" height="16" rx="1.5" fill="${C.light}"/>
    <rect x="13.5" y="16" width="12" height="2.2" rx="1.1" fill="${C.accent}"/>
    <rect x="13.5" y="20.5" width="18" height="2.2" rx="1.1" fill="${C.accent}" opacity=".6"/>
    <rect data-part="glare" x="10.5" y="12.5" width="27" height="16" rx="1.5" fill="#fff" opacity="0"/></g>
  <g data-part="deck">${solid(DECK, C)}<rect x="19" y="31" width="10" height="1.8" rx=".9" fill="${C.shade}"/></g>
  <g data-part="shell" opacity="0"><path d="${SCREEN}" fill="${C.shade}"/><circle cx="24" cy="20" r="2.4" fill="${C.base}"/></g>
</svg>`,
  parts: { screen: null, glare: "screen", deck: null, shell: null },
  motion: [{ verb: "open", part: "screen", hinge: [24, 31], mode: "fold", fold: -0.24, back: "shell", hold: 180, flash: "glare", material: "hard" }],
};
