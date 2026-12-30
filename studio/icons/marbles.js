const C = { base: "#2EC4B6", shade: "#14A396", light: "#E0FAF7", pink: "#FF5C8A", pinkShade: "#E03C6C" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Three glass marbles in a little pile: two on the floor, one resting on top. Each has a swirl inside.
const M1 = [14, 34], M2 = [32, 34], M3 = [23, 18.4], R = 9;
// Swirl: a curved ribbon through the middle of a marble (filled, so it works in every layer).
const swirl = ([x, y]) => `M${x - 5.8} ${y + 2.6} C${x - 3} ${y - 6} ${x + 2.4} ${y + 1.8} ${x + 5.8} ${y - 3.2} C${x + 3} ${y + 5.4} ${x - 2.4} ${y - 1.2} ${x - 5.8} ${y + 2.6} Z`;
const swirlLine = ([x, y]) => `M${x - 5} ${y + 1.6} C${x - 2.4} ${y - 3.6} ${x + 2.4} ${y + 3.6} ${x + 5} ${y - 1.6}`;
const marble = (p, c, sh) => `<path d="${disc(p[0], p[1] + 1.2, R)}" fill="${sh}" class="sh"/><path d="${disc(p[0], p[1], R)}" fill="${c}"/>`;
const shine = ([x, y]) => `<path class="hl" d="M${x - 5.6} ${y - 2.6} A6.4 6.4 0 0 1 ${x - 2.4} ${y - 5.8}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/>`;
export default {
  name: "marbles", label: "Marbles", group: "Games & toys", story: "Top marble hops, clinks back down", color: C.base, accent: C.pink,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pile">${marble(M1, C.base, C.shade)}<path d="${swirl(M1)}" fill="${C.pink}"/>${shine(M1)}
    ${marble(M2, C.pink, C.pinkShade)}<path d="${swirl(M2)}" fill="${C.light}"/>${shine(M2)}</g>
  <g data-part="hop"><path d="${disc(M3[0], M3[1], R)}" fill="${C.light}"/>
    <g data-part="swirl3"><path d="${swirl(M3)}" fill="${C.base}"/></g>${shine(M3)}</g>
</svg>`,
  glyph: `
  <g data-part="pile"><path d="${disc(...M1, R)}"/><path class="ko" d="${swirl(M1)}"/>
    <path class="gap" d="${disc(...M2, R)}"/><path d="${disc(...M2, R)}"/><path class="ko" d="${swirl(M2)}"/></g>
  <g data-part="hop"><path class="gap" d="${disc(...M3, R)}"/><path d="${disc(...M3, R)}"/><g data-part="swirl3"><path class="ko" d="${swirl(M3)}"/></g></g>`,
  line: `
  <g data-part="pile"><path class="s" d="${disc(...M1, R)}"/><path d="${swirlLine(M1)}"/>
    <path class="s ac" d="${disc(...M2, R)}"/><path d="${swirlLine(M2)}"/></g>
  <g data-part="hop"><path class="s lt" d="${disc(...M3, R)}"/><g data-part="swirl3"><path d="${swirlLine(M3)}"/></g></g>`,
  parts: { pile: null, hop: null, swirl3: "hop" },
  // The top marble hops and turns once in the air (its swirl shows the turn), lands back on the pile,
  // and the pile jiggles with a glassy clink-clink.
  motion: [
    { verb: "slide", part: "hop", by: [0, -8], material: "none", hold: 100 },
    { verb: "spin", part: "swirl3", pivot: M3, turns: 1, duration: 420, sound: "none" },
    { verb: "pop", part: "pile", scale: 1.05, origin: "50% 100%", tone: "none", sfx: "clink", delay: 520 },
  ],
  pen: { 0: [47, 5.6], 4: [30.8, 5.6] },
};
