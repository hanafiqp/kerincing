import { solid, gloss } from "./kit.js";
const C = { base: "#FF4D4F", shade: "#D12F35", light: "#FFD6D6" };
const K = { base: "#FFF3CF", shade: "#F2CF7A" }; // popped corn
// Striped paper bucket heaped with popcorn; the heap puffs as kernels pop and one jumps out.
const BUCKET = "M9 20 H39 L35.5 41 A2.5 2.5 0 0 1 33 43 H15 A2.5 2.5 0 0 1 12.5 41 Z";
const STRIPES = ["M16.5 20 H21.5 L21.8 43 H18 Z", "M26.5 20 H31.5 L30 43 H26.2 Z"];
const CORN = "M8 21 C6 17 9 13.5 12.5 14.5 C12.5 10 17 8 20.5 10 C22 6 28 6 29.5 10 C33 8 37.5 10.5 36 14.5 C40 14 42 18 40 21 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const KERNEL = disc(36, 8, 3.2);
export default {
  name: "popcorn", label: "Popcorn", group: "Food", story: "Kernels pop, one jumps out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="corn">
    <g data-part="kernel">${solid(KERNEL, K, 1)}</g>
    ${solid(CORN, K, 1.2)}
    <circle class="dt" cx="16" cy="15" r="1.2" fill="${K.shade}"/><circle class="dt" cx="25" cy="11" r="1.2" fill="${K.shade}"/><circle class="dt" cx="33" cy="16" r="1.2" fill="${K.shade}"/></g>
  ${solid(BUCKET, C, 1.4)}
  ${STRIPES.map((d) => `<path d="${d}" fill="${C.light}"/>`).join("")}
  ${gloss(11, 23, 3)}
</svg>`,
  glyph: `
  <g data-part="corn">
    <g data-part="kernel"><path d="${KERNEL}"/></g>
    <path class="gap" d="${CORN}"/><path d="${CORN}"/></g>
  <path class="gap" d="${BUCKET}"/><path d="${BUCKET}"/>
  ${STRIPES.map((d) => `<path class="ko" d="${d}"/>`).join("")}`,
  line: `
  <g data-part="corn">
    <g data-part="kernel"><path class="s lt" d="${KERNEL}"/></g>
    <path class="s lt" d="${CORN}"/></g>
  <path class="s" d="${BUCKET}"/>
  ${STRIPES.map((d) => `<path class="s lt" d="${d}"/>`).join("")}`,
  parts: { corn: null, kernel: "corn" },
  motion: [
    { verb: "pop", part: "corn", origin: "50% 100%", scale: 1.1, beats: 3, gap: 60 },
    { verb: "slide", sfx: "none", part: "kernel", by: [4, -3], hold: 200, delay: 120 },
  ],
  pen: { 2: [38.6, 6.9], 3: "M19.05 21.2 L19.85 41.78", 4: "M28.95 21.2 L28.14 41.78" },
};
