const C = { base: "#1E9BF0", shade: "#1272B8", light: "#DDF0FF" };
const f = (n) => +n.toFixed(2);
// Signal bands around one point: fat arcs with round ends.
const CX = 24, CY = 37.5, HALF = 43;
const at = (r, a) => `${f(CX + r * Math.sin((a * Math.PI) / 180))} ${f(CY - r * Math.cos((a * Math.PI) / 180))}`;
const band = (r, h) => `M${at(r + h, -HALF)} A${r + h} ${r + h} 0 0 1 ${at(r + h, HALF)} A${h} ${h} 0 0 1 ${at(r - h, HALF)} A${r - h} ${r - h} 0 0 0 ${at(r - h, -HALF)} A${h} ${h} 0 0 1 ${at(r + h, -HALF)} Z`;
const MID = band(14.6, 3.7), FAR = band(26.8, 3.7), DOT = `cx="24" cy="37.5" r="4.7"`;
const depth = (d) => `<path class="sh" d="${d}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${d}" fill="${C.base}"/>`;
export default {
  name: "wifi", label: "Wi-Fi", group: "AI & hardware", story: "Signal ripples up from the dot", color: C.base,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="far">${depth(FAR)}</g><g data-part="mid">${depth(MID)}</g>
  <g data-part="dot"><circle class="sh" cx="24" cy="38.9" r="4.7" fill="${C.shade}"/><circle ${DOT} fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="far"><path d="${FAR}"/></g><g data-part="mid"><path d="${MID}"/></g><g data-part="dot"><circle ${DOT}/></g>`,
  line: `
  <g data-part="far"><path class="s" d="${FAR}"/></g><g data-part="mid"><path class="s" d="${MID}"/></g><g data-part="dot"><circle class="s" ${DOT}/></g>`,
  parts: { far: null, mid: null, dot: null },
  glass: { front: ["far"], back: ["mid", "dot"] },
  motion: [
    { verb: "pop", sfx: "signal", part: "dot", scale: 1.3, tone: "none" },
    { verb: "pop", sfx: "none", part: "mid", scale: 1.12, origin: "50% 100%", delay: 150, tone: "none" },
    { verb: "pop", sfx: "none", part: "far", scale: 1.1, origin: "50% 100%", delay: 300, tone: "pop" },
  ],
  pen: { 0: "M3.81 19.35 L7.7 16.37 Q9.67 14.85 11.9 13.72 Q14.12 12.59 16.51 11.89 Q18.91 11.19 21.39 10.95 Q23.87 10.7 26.35 10.92 Q28.84 11.14 31.24 11.82 Q33.64 12.5 35.87 13.6 Q38.1 14.71 40.09 16.22 L44.2 19.34", 1: "M12.1 28.23 L15.46 25.75 Q16.51 24.97 17.69 24.4 Q18.87 23.84 20.16 23.6 L24 22.91 L27.84 23.6 Q29.13 23.84 30.31 24.4 Q31.49 24.97 32.54 25.75 L35.9 28.23" },
};
