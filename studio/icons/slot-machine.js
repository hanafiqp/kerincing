import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A1A", shade: "#D95E05", light: "#FFF3DC", gold: "#FFC93C", goldShade: "#D99A1A", cherry: "#FF3B5C" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A one-armed bandit from the front: cabinet, a jackpot dome on top, one window with three reels,
// and the lever on the right side.
const BODY = "M11 12 H33 A4 4 0 0 1 37 16 V40 A3 3 0 0 1 34 43 H10 A3 3 0 0 1 7 40 V16 A4 4 0 0 1 11 12 Z";
const DOME = "M16 12.5 A6 6 0 0 1 28 12.5 Z";
const WINDOW = "M12 18 H32 A2 2 0 0 1 34 20 V29 A2 2 0 0 1 32 31 H12 A2 2 0 0 1 10 29 V20 A2 2 0 0 1 12 18 Z";
const REELS = [14, 22, 30];
const MOUNT = "M36 25 H39.5 A1.5 1.5 0 0 1 41 26.5 V30.5 A1.5 1.5 0 0 1 39.5 32 H36 Z";
const STICK = "M39.3 28.5 V14 A1.2 1.2 0 0 1 41.7 14 V28.5 Z";
const KNOB = disc(40.5, 11.2, 3.2);
export default {
  name: "slot-machine", label: "Slot machine", group: "Games & toys", story: "Lever pulled, reels stop, jackpot!", color: C.base, accent: C.gold, glowColor: C.cherry,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="lever"><path d="${STICK}" fill="#8A93A6"/><path d="${KNOB}" fill="${C.cherry}"/>
    <circle class="hl" cx="39.4" cy="10.2" r="1" fill="#fff" opacity=".5"/></g>
  <path d="${MOUNT}" fill="${C.shade}"/>
  <g data-part="dome">${solid(DOME, { base: C.gold, shade: C.goldShade }, 0)}</g>
  ${solid(BODY, C, 1.6)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <path class="dt" d="M18 19 V30 M26 19 V30" stroke="${C.shade}" stroke-width="1.4" opacity=".5"/>
  ${REELS.map((x, i) => `<circle data-part="r${i + 1}" cx="${x}" cy="24.5" r="2.6" fill="${C.cherry}" opacity="0"/>`).join("")}
  <rect class="dt" x="13" y="35" width="12" height="4" rx="1.5" fill="${C.shade}"/>
  <circle cx="30.5" cy="37" r="2.4" fill="${C.gold}"/>${gloss(12, 14.4, 8)}
</svg>`,
  glyph: `
  <g data-part="lever"><path d="${STICK}"/><path d="${KNOB}"/></g>
  <path d="${MOUNT}"/>
  <g data-part="dome"><path d="${DOME}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  ${REELS.map((x) => `<rect class="ko" x="${x - 3.2}" y="18.5" width="6.4" height="12" rx="1.5"/>`).join("")}
  ${REELS.map((x, i) => `<circle data-part="r${i + 1}" cx="${x}" cy="24.5" r="2.2" opacity="0"/>`).join("")}
  <circle class="ko" cx="30.5" cy="37" r="2.4"/>`,
  line: `
  <g data-part="lever"><path d="M40.5 28 V14.5"/><path class="s" d="${KNOB}"/></g>
  <path class="s" d="${MOUNT}"/>
  <g data-part="dome"><path class="s ac" d="${DOME}"/></g>
  <path class="s" d="${BODY}"/><path class="s lt" d="${WINDOW}"/><path d="M18 21 V28 M26 21 V28"/>
  ${REELS.map((x, i) => `<circle data-part="r${i + 1}" class="lit" cx="${x}" cy="24.5" r="2.4" opacity="0"/>`).join("")}
  <circle class="dot" cx="30.5" cy="37" r="1.6"/>`,
  parts: { lever: null, dome: null, r1: null, r2: null, r3: null },
  // The lever folds down toward the viewer and slams back; the reels stop one by one (each beeps
  // and stays lit), then the jackpot dome pops with a coin chime.
  motion: [
    { verb: "open", part: "lever", hinge: [40.5, 28.5], mode: "fold", fold: -0.65, hold: 150, material: "hard" },
    { verb: "light", sequence: ["r1", "r2", "r3"], fill: true, hold: 450, tone: "beep", delay: 350 },
    { verb: "pop", part: "dome", scale: 1.3, beats: 2, gap: 80, tone: "none", sfx: "coin", delay: 1250 },
  ],
  pen: { 4: [58.4, 7.4] },
};
