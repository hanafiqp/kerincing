import { solid, gloss } from "./kit.js";
const C = { base: "#FF7AB0", shade: "#D94F88", light: "#FFE3EF", cream: "#FFF8F0", creamShade: "#EBD9CC", cherry: "#E8304A", cherryShade: "#B81F35", straw: "#FF7AB0" };
// A strawberry milkshake in a footed soda glass, whipped cream piled on top with a cherry,
// a straw leaning out. The cream wobbles twice, then the cherry pops.
const GLASS = "M12.5 17 H35.5 L31.2 34 A3 3 0 0 1 28.3 36.4 H19.7 A3 3 0 0 1 16.8 34 Z";
const STEM = `x="22" y="36" width="4" height="4.5"`;
const FOOT = "M15 42.5 C15 40.8 19 40 24 40 C29 40 33 40.8 33 42.5 A1.5 1.5 0 0 1 31.5 44 H16.5 A1.5 1.5 0 0 1 15 42.5 Z";
const CREAM = "M12 16 C10.6 12.2 13.8 9.6 16.8 10.4 C17.6 7.2 21.6 6.2 24 8.2 C26.4 6.2 30.4 7.2 31.2 10.4 C34.2 9.6 37.4 12.2 36 16 A1.5 1.5 0 0 1 34.6 17.5 H13.4 A1.5 1.5 0 0 1 12 16 Z";
const STRAW = `x="29.5" y="0.5" width="4.2" height="20" rx="1.5" transform="rotate(24 31.6 10.5)"`;
const CHERRY = [21.5, 6.2, 3.2];
export default {
  name: "milkshake", label: "Milkshake", group: "Drinks", story: "Cream wobbles, cherry pops", color: C.base, accent: C.cherry,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="straw"><rect ${STRAW} fill="${C.straw}"/></g>
  ${solid(FOOT, C, 1.2)}
  <rect ${STEM} fill="${C.base}"/>
  ${solid(GLASS, C, 1.4)}
  <rect class="hl" x="17" y="20" width="2" height="9" rx="1" fill="#fff" opacity=".45" transform="rotate(-14 18 24.5)"/>
  <g data-part="cream">${solid(CREAM, { base: C.cream, shade: C.creamShade }, 1.2)}
    <g data-part="cherry"><path class="dt" d="M21.5 3.5 C22 1.6 23.6 .8 25.5 1" fill="none" stroke="${C.cherryShade}" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="${CHERRY[0]}" cy="${CHERRY[1]}" r="${CHERRY[2]}" fill="${C.cherry}"/><circle class="hl" cx="20.5" cy="5.2" r=".9" fill="#fff" opacity=".6"/></g></g>
</svg>`,
  glyph: `
  <g data-part="straw"><rect ${STRAW}/></g>
  <path d="${FOOT}"/><rect ${STEM}/>
  <path d="${GLASS}"/>
  <g data-part="cream"><path class="gap" d="${CREAM}"/><path d="${CREAM}"/>
    <g data-part="cherry"><circle class="gap" cx="${CHERRY[0]}" cy="${CHERRY[1]}" r="${CHERRY[2]}"/><circle cx="${CHERRY[0]}" cy="${CHERRY[1]}" r="${CHERRY[2]}"/></g></g>`,
  line: `
  <g data-part="straw"><rect class="s" ${STRAW}/></g>
  <path class="s" d="${FOOT}"/><rect class="s" ${STEM}/>
  <path class="s" d="${GLASS}"/>
  <g data-part="cream"><path class="s lt" d="${CREAM}"/>
    <g data-part="cherry"><circle class="s ac" cx="${CHERRY[0]}" cy="${CHERRY[1]}" r="${CHERRY[2]}"/></g></g>`,
  parts: { straw: null, cream: null, cherry: "cream" },
  motion: [
    { verb: "pop", part: "cream", scale: 1.1, beats: 2, gap: 70, origin: "50% 100%", tone: "none" },
    { verb: "pop", sfx: "boing", part: "cherry", scale: 1.4, delay: 380 },
  ],
  pen: { 0: "M31.6 1.8 L31.6 19.2", 1: "M16.32 42.63 L20.16 42.32 Q24 42 27.84 42.32 L31.68 42.63", 3: [30.8, 5.7] },
};
