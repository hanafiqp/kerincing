import { solid } from "./kit.js";
const C = { base: "#5B7CFA", shade: "#3F5BD6", light: "#DCE4FF", back: "#8FA6FF", backShade: "#6F86E8", snow: "#F4F7FF", sun: "#FFC21A" };
// A big peak in front, a smaller one behind it on the right, a sun peeking over the small one.
const FRONT = "M7 40 Q4 40 5.3 37.3 L16.8 13.5 Q19 9 21.2 13.5 L32.7 37.3 Q34 40 31 40 Z";
const BACK = "M25 40 Q22 40 23.25 37.5 L31.2 21.6 Q33 18 34.8 21.6 L42.75 37.5 Q44 40 41 40 Z";
const SNOW_F = "M16.8 13.5 Q19 9 21.2 13.5 L24.3 20 Q22.6 18 21 20.5 Q19.4 18 17.6 20.5 Q15.6 18.4 13.7 20 Z";
const SNOW_B = "M31.2 21.6 Q33 18 34.8 21.6 L37 26 Q35 24.4 33 26.4 Q31 24.4 29 26 Z";
const SUN = "M30 19 A5 5 0 1 0 40 19 A5 5 0 1 0 30 19 Z";
// Eight short rays round the sun (35, 19), shown only while it is up.
const RAYS = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
  const t = (a * Math.PI) / 180, p = (r) => `${(35 + r * Math.cos(t)).toFixed(2)} ${(19 + r * Math.sin(t)).toFixed(2)}`;
  return `M${p(7.4)} L${p(9.4)}`;
}).join(" ");
const bars = RAYS.split(" M").map((seg) => seg.replace("M", "").split(" L").map((pt) => pt.split(" ").map(Number))).map(([[x1, y1], [x2, y2]]) => {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / L) * 1.1, ny = ((x2 - x1) / L) * 1.1, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A1.1 1.1 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A1.1 1.1 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`;
}).join("");
export default {
  name: "mountain", label: "Mountain", group: "Weather & nature", story: "Sun pops up over the peaks, shines", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sun"><path d="${SUN}" fill="${C.sun}"/>
    <path data-part="rays" d="${RAYS}" fill="none" stroke="${C.sun}" stroke-width="2.2" stroke-linecap="round" opacity="0"/></g>
  ${solid(BACK, { base: C.back, shade: C.backShade }, 0)}
  <path d="${SNOW_B}" fill="${C.snow}"/>
  <path d="${FRONT}" fill="${C.base}" stroke="${C.base}" stroke-width="1" stroke-linejoin="round"/>
  <path class="sh" d="M19 9.5 L21.2 13.5 L32.7 37.3 Q34 40 31 40 H26 Z" fill="${C.shade}" opacity=".35"/>
  <path d="${SNOW_F}" fill="${C.snow}"/>
  <path class="dt" d="M9 36 L12 33 M27.5 33 L30 36" fill="none" stroke="${C.light}" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="sun"><path d="${SUN}"/><g data-part="rays" opacity="0">${bars}</g></g>
  <path class="gap" d="${BACK}"/><path class="t2" d="${BACK}"/><path class="ko" d="${SNOW_B}"/>
  <path class="gap" d="${FRONT}"/><path d="${FRONT}"/><path class="ko" d="${SNOW_F}"/>`,
  line: `
  <g data-part="sun"><path class="s lt" d="${SUN}"/><path data-part="rays" d="${RAYS}" opacity="0"/></g>
  <path class="s" d="${BACK}"/><path class="s lt" d="${SNOW_B}"/>
  <path class="s" d="${FRONT}"/><path class="s lt" d="${SNOW_F}"/>`,
  parts: { sun: null, rays: "sun" },
  motion: [
    { verb: "slide", part: "sun", by: [0, -6], hold: 750, material: "whoosh" },
    { verb: "light", glow: "rays", hold: 450, tone: "ping", delay: 90 },
  ],
  pen: { 2: [37.4, 6.2], 4: [83.6, 6.6] },
};
