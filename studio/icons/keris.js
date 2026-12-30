import { solid } from "./kit.js";
const C = { base: "#D98C3F", shade: "#A9621F", light: "#FBE3C6", gold: "#F2C04B", goldShade: "#C4911E", blade: "#C3CCD8", hilt: "#8E5A2E" };
// Javanese keris in its sheath, drawn upright and tilted as a whole.
// Sheath: a boat-shaped top (warangka) and a slim body (gandar) with a gold cover.
// The wavy blade (5 luk, always an odd count) sits inside; drawing it out shows the waves and a glint.
const blade = () => {
  const L = [], R = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, y = 16 + t * 26;
    const cx = 24 + 1.1 * Math.sin(t * Math.PI * 5), hw = 2.2 * Math.pow(1 - t, 0.6) + 0.15;
    L.push(`${(cx - hw).toFixed(2)} ${y.toFixed(2)}`);
    R.unshift(`${(cx + hw).toFixed(2)} ${y.toFixed(2)}`);
  }
  return `M${L.join(" L")} L${R.join(" L")} Z`;
};
const BLADE = blade();
const GANJA = `x="18.5" y="13.6" width="11.5" height="3" rx="1.4"`;
const HILT = "M22.2 14 C21 11 21.2 8.5 22.6 7.2 C24 6 26.6 6.4 27.2 8.4 C27.7 10 26.4 11 26.3 12.4 L26.4 14 Z";
const WARANGKA = "M9.5 15.5 C12.5 18 16.5 17.6 20 16.8 H31 C34 16.8 37.5 17.4 38.5 19.6 C37.5 21.8 34 22.6 31 22.6 H17.5 C13.5 22.6 10.5 20.5 9.5 15.5 Z";
const GANDAR = "M20.5 22 H27.5 V39 C27.5 41.6 25.8 43.6 24 44.4 C22.2 43.6 20.5 41.6 20.5 39 Z";
const TILT = `transform="rotate(35 24 24)"`;
const GLINT = "M24 17.2 L25 19.6 L27.4 20.6 L25 21.6 L24 24 L23 21.6 L20.6 20.6 L23 19.6 Z";
export default {
  name: "keris", label: "Keris", group: "Indonesia", story: "Blade drawn from its sheath, it glints", color: C.base, accent: C.gold,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g ${TILT}>
  <g data-part="blade">
    <path d="${BLADE}" fill="${C.blade}"/>
    <rect ${GANJA} fill="${C.gold}"/>
    ${solid(HILT, { base: C.hilt, shade: "#6A3F1E" }, 1)}
    <rect class="dt" x="21.6" y="12.4" width="5.2" height="1.6" rx=".8" fill="${C.gold}"/>
    <path data-part="glint" d="${GLINT}" fill="#fff" opacity="0"/></g>
  <g data-part="sheath"><path d="${GANDAR}" fill="${C.gold}"/>
  <path class="dt" d="M22.5 26 V38 M25.5 26 V38" stroke="${C.goldShade}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
  ${solid(WARANGKA, C, 1.4)}
  <rect class="dt" x="17" y="18.6" width="15" height="1.6" rx=".8" fill="${C.light}" opacity=".5"/></g></g>
</svg>`,
  glyph: `<g ${TILT}>
  <g data-part="blade"><path d="${BLADE}"/><rect ${GANJA}/><path d="${HILT}"/><path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>
  <g data-part="sheath"><path d="${GANDAR}"/><path class="gap" d="${WARANGKA}"/><path d="${WARANGKA}"/></g></g>`,
  line: `<g ${TILT}>
  <g data-part="blade"><path class="s lt" d="${BLADE}"/><rect class="s" ${GANJA}/><path class="s" d="${HILT}"/><path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>
  <g data-part="sheath"><path class="s ac" d="${GANDAR}"/><path class="s" d="${WARANGKA}"/></g></g>`,
  parts: { blade: null, glint: "blade", sheath: null },
  motion: [
    // Hands pull apart: blade up, sheath down (both along the tilted keris), so more of the waves show.
    { verb: "slide", part: "blade", by: [0, -8], hold: 650, material: "whoosh" },
    { verb: "slide", part: "sheath", by: [0, 5], hold: 650, material: "none" },
    { verb: "light", glow: "glint", hold: 250, tone: "ping", delay: 330 },
  ],
  pen: { 5: [32, 5.6] },
};
