const C = { base: "#FF5257", shade: "#D1323A", light: "#FFD9DA" };
const STEEL = { base: "#C3D3E4", shade: "#8FA3BA", light: "#EEF4FA" };
const f = (n) => +n.toFixed(2);
// A round-ended bar from one point to another (a handle neck).
const bar = (x1, y1, x2, y2, r) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * r, ny = ((x2 - x1) / l) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
const ring = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
// Real scissors are two rigid pieces crossing at the screw: each piece is one blade
// plus the finger loop on the OTHER side. Piece A: left blade + right loop. Piece B: right blade + left loop.
const S = [24, 22];
const BLADE_A = "M22.4 3.5 L26.8 22.5 A3.8 3.8 0 0 1 18.8 24 C18.2 16 19.4 9.5 22.4 3.5 Z";
const BLADE_B = "M25.6 3.5 L21.2 22.5 A3.8 3.8 0 0 0 29.2 24 C29.8 16 28.6 9.5 25.6 3.5 Z";
const NECK_A = bar(24, 22, 31, 33, 4);
const NECK_B = bar(24, 22, 17, 33, 4);
const LOOP_A = ring(33.5, 35.5, 8.2, 7.6), HOLE_A = ring(33.5, 35.5, 3.8, 3.2);
const LOOP_B = ring(14.5, 35.5, 8.2, 7.6), HOLE_B = ring(14.5, 35.5, 3.8, 3.2);
const piece = (blade, neck, loop, hole, gap) => ({
  svg: `<path class="sh" d="${neck}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${neck}" fill="${C.base}"/>
    <path class="sh" d="${loop}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${loop}" fill="${C.base}"/>
    <path d="${hole}" fill="${C.light}"/>
    <path d="${blade}" fill="${STEEL.base}"/>`,
  glyph: `${gap ? `<path class="gap" d="${neck}"/><path class="gap" d="${loop}"/><path class="gap" d="${blade}"/>` : ""}
    <path d="${neck}"/><path d="${loop}"/><path class="ko" d="${hole}"/><path d="${blade}"/>`,
  line: `<path class="s" d="${neck}"/><path class="s" d="${loop}"/><path class="s lt" d="${hole}"/><path class="s ac" d="${blade}"/>`,
});
const A = piece(BLADE_A, NECK_A, LOOP_A, HOLE_A, true), B = piece(BLADE_B, NECK_B, LOOP_B, HOLE_B, false);
export default {
  name: "scissors", label: "Scissors", group: "Editing & text", story: "Blades open wide and snip shut", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pieceB">${B.svg}</g>
  <g data-part="pieceA">${A.svg}<rect class="hl" x="21.4" y="9" width="1.5" height="9" rx=".75" fill="#fff" opacity=".6"/></g>
  <g data-part="screw"><circle cx="${S[0]}" cy="${S[1]}" r="2.3" fill="${STEEL.shade}"/><circle class="dt" cx="${S[0]}" cy="${S[1]}" r=".9" fill="${STEEL.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="pieceB">${B.glyph}</g>
  <g data-part="pieceA">${A.glyph}</g>
  <circle data-part="screw" class="ko" cx="${S[0]}" cy="${S[1]}" r="1.4"/>`,
  line: `
  <g data-part="pieceB">${B.line}</g>
  <g data-part="pieceA">${A.line}</g>
  <circle data-part="screw" class="dot" cx="${S[0]}" cy="${S[1]}" r="1"/>`,
  parts: { pieceA: null, pieceB: null, screw: null },
  motion: [
    // The blades open quietly; the snip lands when they meet (open: 240 ms out + 160 hold + 120 to shut).
    { verb: "open", part: "pieceA", hinge: S, angle: -15, hold: 160, sfx: "none" },
    { verb: "open", part: "pieceB", hinge: S, angle: 15, hold: 160, sfx: "none" },
    { verb: "pop", part: "screw", scale: 1.3, delay: 500, tone: "none", sfx: "snip" },
  ],
  pen: { 1: [13.4, 5.6], 5: [26, 5.6] },
};
