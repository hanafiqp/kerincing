import { solid } from "./kit.js";
const C = { base: "#10B981", shade: "#0A8C61", light: "#DDF8EC", glow: "#FFE066", lever: "#C9D2DE", leverShade: "#93A0B3" };
// A smart door lock: a tall plate with a keypad, and a lever handle on a square rose.
// A key is tapped, the keypad lights with a beep, and the lever turns down: open.
const PLATE = "M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z";
const PAD = `x="14.5" y="8.5" width="13" height="15" rx="2.5"`;
const KEYS = [[18, 13], [24, 13], [18, 19], [24, 19]];
const RX = 21, RY = 34;
// Door lever: a square rose on the plate and a flat handle whose end curls down.
const LEVER = `M${RX} ${RY - 3} H40 A3.5 3.5 0 0 1 43.5 ${RY + 0.5} V${RY + 3.5} A2.5 2.5 0 0 1 38.5 ${RY + 3.5} V${RY + 3} H${RX} Z`;
const ROSE = `M${RX - 2} ${RY - 5.5} H${RX + 2} A3.5 3.5 0 0 1 ${RX + 5.5} ${RY - 2} V${RY + 2} A3.5 3.5 0 0 1 ${RX + 2} ${RY + 5.5} H${RX - 2} A3.5 3.5 0 0 1 ${RX - 5.5} ${RY + 2} V${RY - 2} A3.5 3.5 0 0 1 ${RX - 2} ${RY - 5.5} Z`;
export default {
  name: "smart-lock", label: "Smart lock", group: "Security", story: "Keypad lights, beeps, lever turns", color: C.base, accent: C.lever,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PLATE, C, 1.8)}
  <g data-part="pad"><rect ${PAD} fill="${C.light}"/><rect data-part="padGlow" ${PAD} fill="${C.glow}" opacity="0"/>
    ${KEYS.map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r="1.7" fill="${C.shade}"/>`).join("")}</g>
  <g data-part="lever">${solid(LEVER, { base: C.lever, shade: C.leverShade }, 1.2)}${solid(ROSE, { base: C.lever, shade: C.leverShade }, 1.2)}</g>
</svg>`,
  glyph: `
  <path d="${PLATE}"/>
  <g data-part="pad"><rect class="ko" ${PAD}/><rect data-part="padGlow" ${PAD} opacity="0"/>
    ${KEYS.map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r="1.7"/>`).join("")}</g>
  <g data-part="lever"><path class="gap" d="${LEVER}"/><path class="gap" d="${ROSE}"/><path d="${LEVER}"/><path d="${ROSE}"/></g>`,
  line: `
  <path class="s" d="${PLATE}"/>
  <g data-part="pad"><rect class="s lt" ${PAD}/><rect data-part="padGlow" class="lit" ${PAD} opacity="0"/>
    ${KEYS.map(([x, y]) => `<circle class="dot dt" cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>
  <g data-part="lever"><path class="s ac" d="${LEVER}"/><path class="s ac" d="${ROSE}"/></g>`,
  parts: { pad: null, padGlow: "pad", lever: null },
  motion: [
    { verb: "press", sfx: "beep", part: "pad", depth: 1, glow: "padGlow" },
    { verb: "open", sfx: "success", part: "lever", hinge: [RX, RY], angle: 34, hold: 420, delay: 380 },
  ],
  pen: { 0: [20, 7.4] },
};
