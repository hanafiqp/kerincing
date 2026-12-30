import { solid } from "./kit.js";
const C = { base: "#3CCB6C", shade: "#24A453", light: "#DDF8E6" };
const f = (n) => +n.toFixed(2);
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Three nodes: the sender on the left, two friends on the right.
const N = [["dotA", 12.5, 24], ["dotB", 34.5, 11], ["dotC", 34.5, 37]];
// A straight bar of width w from one point to another (filled, so it works in every layer).
const bar = ([x1, y1], [x2, y2], w) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * (w / 2), ny = ((x2 - x1) / l) * (w / 2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} L${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} Z`;
};
const A = [12.5, 24], B = [34.5, 11], D = [34.5, 37];
const LINKS = `${bar(A, B, 3.6)} ${bar(A, D, 3.6)}`;
const NODES = N.map(([, x, y]) => disc(x, y, 6.2)).join(" ");
export default {
  name: "share", label: "Share", group: "Interface", story: "Signal hops from dot to dot", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LINKS}" fill="${C.shade}"/>
  ${solid(NODES, C, 1.6)}
  ${N.map(([n, x, y]) => `<circle data-part="${n}" cx="${x}" cy="${y}" r="3" fill="${C.light}" opacity="0"/>
  <circle class="hl" cx="${x - 2.4}" cy="${y - 2.4}" r="1.1" fill="#fff" opacity=".5"/>`).join("")}
</svg>`,
  glyph: `
  <path d="${LINKS}"/><path d="${NODES}"/>
  ${N.map(([n, x, y]) => `<circle data-part="${n}" class="ko" cx="${x}" cy="${y}" r="2.8" opacity="0"/>`).join("")}`,
  line: `
  <path d="M${A} L${B} M${A} L${D}"/>
  ${N.map(([n, x, y]) => `<circle class="s" cx="${x}" cy="${y}" r="6"/>`).join("")}
  ${N.map(([n, x, y]) => `<circle data-part="${n}" class="lit" cx="${x}" cy="${y}" r="3.2" opacity="0"/>`).join("")}`,
  parts: { dotA: null, dotB: null, dotC: null },
  motion: [{ verb: "light", sequence: ["dotA", "dotB", "dotC"], fill: true, hold: 500, tone: "none", sfx: "spread" }],
  pen: { 1: [24.2, 5.6], 2: [30.8, 5.6] },
};
