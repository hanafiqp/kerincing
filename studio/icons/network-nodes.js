const C = { base: "#F26A3D", shade: "#C24A22", light: "#FFE4D9", hub: "#FFC93C", hubShade: "#D99A1A" };
// A small network: one big hub in the middle, wired to a machine in every corner.
const N = [["n1", 10, 10], ["n2", 38, 10], ["n3", 38, 38], ["n4", 10, 38]], R = 5.8;
const HUB = [24, 24, 7.6];
const WIRES = N.map(([, x, y]) => `M${HUB[0]} ${HUB[1]} L${x} ${y}`).join(" ");
const f = (n) => +n.toFixed(2);
const bar = ([x1, y1], [x2, y2], w) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * (w / 2), ny = ((x2 - x1) / l) * (w / 2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} L${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} Z`;
};
const BARS = N.map(([, x, y]) => bar(HUB, [x, y], 3.6)).join(" ");
export default {
  name: "network-nodes", label: "Network", group: "AI & hardware", story: "Hub pulses, each node answers", color: C.base, accent: C.hub,
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BARS}" fill="${C.shade}"/>
  ${N.map(([n, x, y]) => `<g data-part="${n}"><circle class="sh" cx="${x}" cy="${y + 1.4}" r="${R}" fill="${C.shade}"/><circle cx="${x}" cy="${y}" r="${R}" fill="${C.base}"/></g>`).join("")}
  <g data-part="hub"><circle class="sh" cx="24" cy="25.5" r="7.6" fill="${C.hubShade}"/><circle cx="24" cy="24" r="7.6" fill="${C.hub}"/></g>
</svg>`,
  glyph: `
  <path d="${BARS}"/>
  ${N.map(([n, x, y]) => `<g data-part="${n}"><circle cx="${x}" cy="${y}" r="${R}"/></g>`).join("")}
  <g data-part="hub"><circle class="t2" cx="24" cy="24" r="7.6"/><circle class="ko" cx="24" cy="24" r="3.2"/></g>`,
  line: `
  <path d="${WIRES}"/>
  ${N.map(([n, x, y]) => `<g data-part="${n}"><circle class="s" cx="${x}" cy="${y}" r="${R}"/></g>`).join("")}
  <g data-part="hub"><circle class="s ac" cx="24" cy="24" r="7.6"/></g>`,
  parts: { n1: null, n2: null, n3: null, n4: null, hub: null },
  glass: { front: ["hub"], back: ["n1", "n2", "n3", "n4"] },
  motion: [
    { verb: "pop", part: "hub", scale: 1.2 },
    { verb: "pop", part: "n1", scale: 1.25, delay: 260, tone: "none", sfx: "beep" },
    { verb: "pop", part: "n2", scale: 1.25, delay: 360, tone: "none" },
    { verb: "pop", part: "n3", scale: 1.25, delay: 460, tone: "none" },
    { verb: "pop", part: "n4", scale: 1.25, delay: 560, tone: "none" },
  ],
  pen: {},
};
