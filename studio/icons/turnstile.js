import { solid } from "./kit.js";
const C = { base: "#06B6D4", shade: "#0789A0", light: "#D6F7FC", lamp: "#4ADE80", steel: "#D5DCE6", steelShade: "#9AA6B6" };
// A tripod turnstile at a gate: a cabinet with a ticket reader and three steel arms on a hub.
// The reader lamp beeps green, then the arms turn a third of a turn to let one person through.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const bar = (x1, y1, x2, y2, w = 5) => {
  const L = Math.hypot(x2 - x1, y2 - y1), h = w / 2, nx = (-(y2 - y1) / L) * h, ny = ((x2 - x1) / L) * h;
  const f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${h} ${h} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${h} ${h} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
const HX = 28, HY = 22, ARM = 13.5;
const ends = [0, 120, 240].map((a) => [HX + ARM * Math.cos((a * Math.PI) / 180), HY + ARM * Math.sin((a * Math.PI) / 180)]);
const ARMS = ends.map(([x, y]) => bar(HX, HY, x, y)).join(" ");
const HUB = disc(HX, HY, 4.6);
const CAB = "M8.5 14 H23.5 A3.5 3.5 0 0 1 27 17.5 V40.5 A3.5 3.5 0 0 1 23.5 44 H8.5 A3.5 3.5 0 0 1 5 40.5 V17.5 A3.5 3.5 0 0 1 8.5 14 Z";
const READER = `x="8.5" y="18" width="9" height="7" rx="2"`;
export default {
  name: "turnstile", label: "Turnstile", group: "Security", story: "Lamp beeps green, arms turn a third", color: C.base, glowColor: C.lamp, accent: C.steel,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CAB, C, 1.6)}
  <rect ${READER} fill="${C.light}"/>
  <circle data-part="lamp" cx="13" cy="21.5" r="2.2" fill="${C.lamp}" opacity="0"/>
  <rect class="dt" x="8.5" y="36" width="12" height="1.8" rx=".9" fill="${C.shade}"/>
  <g data-part="rotor"><path d="${ARMS}" fill="${C.steelShade}" transform="translate(0 1)"/><path d="${ARMS}" fill="${C.steel}"/>
    ${solid(HUB, { base: C.steelShade, shade: "#7A8698" }, 0.8)}</g>
</svg>`,
  glyph: `
  <path d="${CAB}"/><rect class="ko" ${READER}/>
  <circle data-part="lamp" cx="13" cy="21.5" r="2.4" opacity="0"/>
  <g data-part="rotor"><path class="gap" d="${ARMS}"/><path d="${ARMS}"/><path class="gap" d="${HUB}"/><path d="${HUB}"/></g>`,
  line: `
  <path class="s" d="${CAB}"/><rect class="s lt" ${READER}/>
  <circle data-part="lamp" class="lit" cx="13" cy="21.5" r="2" opacity="0"/>
  <g data-part="rotor">${ends.map(([x, y]) => `<path class="s ac" d="${bar(HX, HY, x, y)}"/>`).join("")}<path class="s" d="${HUB}"/></g>`,
  parts: { lamp: null, rotor: null },
  motion: [
    { verb: "light", sfx: "beep", glow: "lamp", hold: 500 },
    { verb: "spin", part: "rotor", pivot: [HX, HY], turns: 1 / 3, duration: 520, sound: "whirr", delay: 260 },
  ],
  pen: { 0: [35, 6.9], 3: "M42.7 22 L26.8 22", 4: "M20.65 34.73 L28.6 20.96", 5: "M20.65 9.27 L28.6 23.04" },
};
