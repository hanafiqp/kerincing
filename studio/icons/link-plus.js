const C = { base: "#34C98A", shade: "#1F9A66", light: "#D3F5E5", add: "#FFB020", addShade: "#D98A00" };
const f = (n) => +n.toFixed(2);
// A round-ended bar from one point to another.
const bar = (x1, y1, x2, y2, r) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * r, ny = ((x2 - x1) / l) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
// The chain from the Link icon, with an "add" badge in the free corner.
const LINK1 = bar(12, 36, 21, 27, 7.5), HOLE1 = bar(13.8, 34.2, 19.2, 28.8, 2.5);
const LINK2 = bar(27, 21, 36, 12, 7.5), HOLE2 = bar(28.8, 19.2, 34.2, 13.8, 2.5);
const BADGE = `cx="35" cy="35" r="8.5"`;
export default {
  name: "link-plus", label: "Add link", group: "Browser & web", story: "Links clink together, plus pops", color: C.base, accent: C.add,
  body: "metal", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="link1"><path class="sh" d="${LINK1}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${LINK1}" fill="${C.base}"/><path d="${HOLE1}" fill="${C.light}"/></g>
  <g data-part="link2"><path class="sh" d="${LINK2}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${LINK2}" fill="${C.base}"/><path d="${HOLE2}" fill="${C.light}"/>
    <path class="hl" d="M24.6 18 L31 11.6" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/></g>
  <g data-part="badge"><circle class="sh" cx="35" cy="36.4" r="8.5" fill="${C.addShade}"/><circle ${BADGE} fill="${C.add}"/>
    <rect x="33.6" y="30.5" width="2.8" height="9" rx="1.4" fill="#fff"/><rect x="30.5" y="33.6" width="9" height="2.8" rx="1.4" fill="#fff"/></g>
</svg>`,
  glyph: `
  <g data-part="link1"><path d="${LINK1}"/><path class="ko" d="${HOLE1}"/></g>
  <g data-part="link2"><path class="gap" d="${LINK2}"/><path d="${LINK2}"/><path class="ko" d="${HOLE2}"/></g>
  <g data-part="badge"><circle class="gap" ${BADGE}/><circle ${BADGE}/><rect class="ko" x="33.5" y="30.5" width="3" height="9" rx="1.5"/><rect class="ko" x="30.5" y="33.5" width="9" height="3" rx="1.5"/></g>`,
  line: `
  <g data-part="link1"><path class="s" d="${LINK1}"/><path class="s lt" d="${HOLE1}"/></g>
  <g data-part="link2"><path class="s" d="${LINK2}"/><path class="s lt" d="${HOLE2}"/></g>
  <g data-part="badge"><circle class="s ac" ${BADGE}/><path d="M35 31 V39 M31 35 H39"/></g>`,
  parts: { link1: null, link2: null, badge: null },
  glass: { front: ["link2"], back: ["link1", "badge"] },
  motion: [
    { verb: "slide", sfx: "clink", sfxAt: 330, part: "link2", by: [3, -3], hold: 40, material: "none" },
    { verb: "pop", sfx: "add", part: "badge", scale: 1.3, delay: 440, tone: "none" },
  ],
  pen: { 0: [39.2, 5.6], 1: "M20.05 27.95 L12.95 35.05", 2: [18.8, 5.6], 3: "M35.05 12.95 L27.95 20.05" },
};
