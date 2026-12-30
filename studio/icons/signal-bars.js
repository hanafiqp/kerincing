const C = { base: "#2FBF5B", shade: "#1E8E40", light: "#DAF7E3" };
// Four reception bars, each taller than the last.
const W = 7.6, STEP = 10.9, X0 = 3.9, FOOT = 42;
const BARS = [11, 19, 27.5, 36].map((h, i) => ({ n: `b${i + 1}`, a: `x="${+(X0 + i * STEP).toFixed(2)}" y="${FOOT - h}" width="${W}" height="${h}" rx="2.4"`, s: `x="${+(X0 + i * STEP).toFixed(2)}" y="${FOOT - h + 1.6}" width="${W}" height="${h}" rx="2.4"` }));
export default {
  name: "signal-bars", label: "Signal strength", group: "AI & hardware", story: "Bars bounce up one after another", color: C.base,
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${BARS.map((b) => `<g data-part="${b.n}"><rect class="sh" ${b.s} fill="${C.shade}"/><rect ${b.a} fill="${C.base}"/></g>`).join("")}
</svg>`,
  glyph: BARS.map((b) => `<g data-part="${b.n}"><rect ${b.a}/></g>`).join(""),
  line: BARS.map((b) => `<g data-part="${b.n}"><rect class="s" ${b.a}/></g>`).join(""),
  parts: { b1: null, b2: null, b3: null, b4: null },
  glass: { front: ["b4"], back: ["b1", "b2", "b3"] },
  motion: BARS.map((b, i) => ({ verb: "pop", part: b.n, scale: 1.14, origin: "50% 100%", delay: i * 130, tone: i === 3 ? "pop" : "none", ...(i === 0 && { sfx: "beep" }) })),
  pen: { 0: "M7.7 32.3 L7.7 40.7", 1: "M18.6 24.3 L18.6 40.7", 2: "M29.5 15.8 L29.5 40.7", 3: "M40.4 7.3 L40.4 40.7" },
};
