import { solid, gloss } from "./kit.js";
const C = { base: "#8CCB3A", shade: "#5E9A1A", light: "#F1FADF", frame: "#FF5C6E", frameShade: "#D63A4D", stick: "#D9A066" };
// Toy xylophone from above: four bars, long and low on the left, short and high on the right,
// lying across a red frame. A mallet sweeps along the tops and each bar dips and rings in turn.
const K = 2.5 / 10; // slope of the bar tops
const BARS = [0, 1, 2, 3].map((i) => ({ x: 6.5 + 10 * i, top: 14 + 2.5 * i, bot: 43 - 2.5 * i }));
const bar = (b) => `x="${b.x}" y="${b.top}" width="6.5" height="${b.bot - b.top}" rx="2.2"`;
const FRAME = `M3 ${18 - 7 * K} L45 ${18 + 35 * K} V${39 - 35 * K} L3 ${39 + 7 * K} Z`;
const HEAD = `cx="9.75" cy="7" r="3.9"`;
const STICK = "M12.8 4.9 L18 1.4";
const NOTES = [523, 659, 784, 1047];
export default {
  name: "xylophone", label: "Xylophone", group: "Music", story: "Mallet sweeps the bars up the scale", color: C.base, accent: C.frame,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, { base: C.frame, shade: C.frameShade }, 1.4)}
  ${BARS.map((b, i) => `<g data-part="bar${i}">${solid(`M${b.x + 2.2} ${b.top} H${b.x + 4.3} A2.2 2.2 0 0 1 ${b.x + 6.5} ${b.top + 2.2} V${b.bot - 2.2} A2.2 2.2 0 0 1 ${b.x + 4.3} ${b.bot} H${b.x + 2.2} A2.2 2.2 0 0 1 ${b.x} ${b.bot - 2.2} V${b.top + 2.2} A2.2 2.2 0 0 1 ${b.x + 2.2} ${b.top} Z`, C, 1.2)}
    <circle class="dt" cx="${b.x + 3.25}" cy="${b.top + 4}" r=".9" fill="${C.shade}"/><circle class="dt" cx="${b.x + 3.25}" cy="${b.bot - 4}" r=".9" fill="${C.shade}"/>
    <rect class="hl" x="${b.x + 1}" y="${b.top + 6}" width="1.4" height="${b.bot - b.top - 12}" rx=".7" fill="#fff" opacity=".35"/></g>`).join("")}
  <g data-part="mallet"><path d="${STICK}" stroke="${C.stick}" stroke-width="2" stroke-linecap="round"/><circle ${HEAD} fill="${C.frame}"/></g>
</svg>`,
  glyph: `
  <path d="${FRAME}"/>
  ${BARS.map((b, i) => `<g data-part="bar${i}"><rect class="gap" ${bar(b)}/><rect ${bar(b)}/></g>`).join("")}
  <g data-part="mallet"><path d="M12.2 4 L17.4 .5 L18.6 2.3 L13.4 5.8 Z"/><circle class="gap" ${HEAD}/><circle ${HEAD}/></g>`,
  line: `
  <path class="s ac" d="${FRAME}"/>
  ${BARS.map((b, i) => `<g data-part="bar${i}"><rect class="s" ${bar(b)}/></g>`).join("")}
  <g data-part="mallet"><path d="${STICK}"/><circle class="s ac" ${HEAD}/></g>`,
  parts: { bar0: null, bar1: null, bar2: null, bar3: null, mallet: null },
  motion: [
    // The head travels down along the bar tops and lands on the last bar; each bar dips as the head reaches it.
    { verb: "slide", part: "mallet", by: [30, 30 * K + 2], hold: 140, material: "none" },
    ...NOTES.map((f, i) => ({ verb: "press", part: `bar${i}`, depth: 1, ding: f, delay: [0, 30, 85, 200][i] })),
  ],
  pen: { 0: [105.2, 7.4], 1: "M9.75 15.3 L9.75 41.7", 2: "M19.75 17.8 L19.75 39.2", 3: "M29.75 20.3 L29.75 36.7", 4: "M39.75 22.8 L39.75 34.2" },
};
