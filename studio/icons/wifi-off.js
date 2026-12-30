const C = { base: "#1E9BF0", shade: "#1272B8", light: "#DDF0FF", off: "#FF4D5E", offShade: "#C92F40" };
const f = (n) => +n.toFixed(2);
// Signal bands around one point: fat arcs with round ends.
const CX = 24, CY = 37.5, HALF = 43;
const at = (r, a) => `${f(CX + r * Math.sin((a * Math.PI) / 180))} ${f(CY - r * Math.cos((a * Math.PI) / 180))}`;
const band = (r, h) => `M${at(r + h, -HALF)} A${r + h} ${r + h} 0 0 1 ${at(r + h, HALF)} A${h} ${h} 0 0 1 ${at(r - h, HALF)} A${r - h} ${r - h} 0 0 0 ${at(r - h, -HALF)} A${h} ${h} 0 0 1 ${at(r + h, -HALF)} Z`;
const MID = band(14.6, 3.7), FAR = band(26.8, 3.7), DOT = `cx="24" cy="37.5" r="4.7"`;
// The slash runs corner to corner over the signal.
const bar = (x1, y1, x2, y2, r) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * r, ny = ((x2 - x1) / l) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
const SLASH = bar(9, 7.5, 39, 40.5, 3.2);
const depth = (d) => `<path class="sh" d="${d}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${d}" fill="${C.base}"/>`;
export default {
  name: "wifi-off", label: "Wi-Fi off", group: "AI & hardware", story: "Signal shudders, slash strikes it out", color: C.base, accent: C.off,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="signal">${depth(FAR)}${depth(MID)}<circle class="sh" cx="24" cy="38.9" r="4.7" fill="${C.shade}"/><circle ${DOT} fill="${C.base}"/></g>
  <g data-part="slash"><path class="sh" d="${SLASH}" fill="${C.offShade}" transform="translate(0 1.4)"/><path d="${SLASH}" fill="${C.off}"/></g>
</svg>`,
  glyph: `
  <g data-part="signal"><path d="${FAR}"/><path d="${MID}"/><circle ${DOT}/></g>
  <g data-part="slash"><path class="gap" d="${SLASH}"/><path class="t2" d="${SLASH}"/></g>`,
  line: `
  <g data-part="signal"><path class="s" d="${FAR}"/><path class="s" d="${MID}"/><circle class="s" ${DOT}/></g>
  <g data-part="slash"><path class="s ac" d="${SLASH}"/></g>`,
  parts: { signal: null, slash: null },
  glass: { front: ["slash"], back: ["signal"] },
  motion: [
    { verb: "ring", sfx: "none", part: "signal", pivot: [24, 37.5], style: "swing", amp: 7, cycles: 2, tone: "none" },
    { verb: "pop", part: "slash", scale: 1.18, delay: 60, tone: "none", sfx: "deny" },
  ],
  pen: { 0: "M3.81 19.35 L7.7 16.37 Q9.67 14.85 11.9 13.72 Q14.12 12.59 16.51 11.89 Q18.91 11.19 21.39 10.95 Q23.87 10.7 26.35 10.92 Q28.84 11.14 31.24 11.82 Q33.64 12.5 35.87 13.6 Q38.1 14.71 40.09 16.22 L44.2 19.34", 1: "M12.1 28.23 L15.46 25.75 Q16.51 24.97 17.69 24.4 Q18.87 23.84 20.16 23.6 L24 22.91 L27.84 23.6 Q29.13 23.84 30.31 24.4 Q31.49 24.97 32.54 25.75 L35.9 28.23", 3: "M40.26 41.89 L7.74 6.11" },
};
