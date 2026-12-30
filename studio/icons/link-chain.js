const C = { base: "#34C98A", shade: "#1F9A66", light: "#D3F5E5" };
const f = (n) => +n.toFixed(2);
// A round-ended bar from one point to another.
const bar = (x1, y1, x2, y2, r) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * r, ny = ((x2 - x1) / l) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
// Two fat chain links on a diagonal, their ends hooked over each other.
const LINK1 = bar(12, 36, 21, 27, 7.5), HOLE1 = bar(13.8, 34.2, 19.2, 28.8, 2.5);
const LINK2 = bar(27, 21, 36, 12, 7.5), HOLE2 = bar(28.8, 19.2, 34.2, 13.8, 2.5);
export default {
  name: "link-chain", label: "Link", group: "Editing & text", story: "Links tug apart, clink back together", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="link1"><path class="sh" d="${LINK1}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${LINK1}" fill="${C.base}"/>
    <path d="${HOLE1}" fill="${C.light}"/></g>
  <g data-part="link2"><path class="sh" d="${LINK2}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${LINK2}" fill="${C.base}"/>
    <path d="${HOLE2}" fill="${C.light}"/><path class="hl" d="M24.6 18 L31 11.6" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/></g>
</svg>`,
  glyph: `
  <g data-part="link1"><path d="${LINK1}"/><path class="ko" d="${HOLE1}"/></g>
  <g data-part="link2"><path class="gap" d="${LINK2}"/><path d="${LINK2}"/><path class="ko" d="${HOLE2}"/></g>`,
  line: `
  <g data-part="link1"><path class="s" d="${LINK1}"/><path class="s lt" d="${HOLE1}"/></g>
  <g data-part="link2"><path class="s" d="${LINK2}"/><path class="s lt" d="${HOLE2}"/></g>`,
  parts: { link1: null, link2: null },
  motion: [
    { verb: "slide", part: "link2", by: [5, -5], hold: 140, material: "none" },
    // The clink lands as the pulled link springs back into the other one.
    { verb: "pop", sfx: "clink", part: "link1", scale: 1.07, delay: 470, tone: "none" },
  ],
  pen: { 0: [3.2, 6.2], 1: "M20.05 27.95 L12.95 35.05", 2: [18.8, 6.2], 3: "M35.05 12.95 L27.95 20.05" },
};
