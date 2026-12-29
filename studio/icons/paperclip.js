const C = { base: "#FF8A2B", shade: "#D9650A", light: "#FFE2C7" };
const f = (n) => +n.toFixed(2);
// A paperclip as a fat ribbon (fun fills it, so a thin wire would turn navy).
// legs: [x, yStart, yEnd]; each leg ends where the next starts and a half circle joins them.
const ribbon = (legs, w) => {
  const hw = w / 2, dir = (l) => Math.sign(l[2] - l[1]);
  const off = (l, s) => l[0] + s * -dir(l) * hw;
  const arc = (r, p, q, c, v) => {
    const cross = (p[0] - c[0]) * (v[1] - c[1]) - (p[1] - c[1]) * (v[0] - c[0]);
    return `A${f(r)} ${f(r)} 0 0 ${cross > 0 ? 1 : 0} ${f(q[0])} ${f(q[1])}`;
  };
  const side = (s, back) => {
    const seq = back ? [...legs].reverse().map((l) => [l[0], l[2], l[1]]) : legs;
    let d = "";
    seq.forEach((l, i) => {
      const x = back ? l[0] + s * dir(l) * hw : off(l, s);
      d += i ? ` L${f(x)} ${f(l[2])}` : `${f(x)} ${f(l[1])} L${f(x)} ${f(l[2])}`;
      const n = seq[i + 1];
      if (!n) return;
      const cx = (l[0] + n[0]) / 2, c = [cx, l[2]], xn = back ? n[0] + s * dir(n) * hw : off(n, s);
      const r = Math.abs(x - cx), v = [cx, l[2] + dir(l) * r];
      d += ` ${arc(r, [x, l[2]], [xn, l[2]], c, v)}`;
    });
    return d;
  };
  const first = legs[0], last = legs[legs.length - 1];
  const cap = (l, atEnd, from, to) => {
    const y = atEnd ? l[2] : l[1], dy = atEnd ? dir(l) : -dir(l);
    return ` ${arc(hw, [from, y], [to, y], [l[0], y], [l[0], y + dy * hw])}`;
  };
  return `M${side(1, false)}${cap(last, true, off(last, 1), off(last, -1))} ${side(-1, true).replace(/^[\d.]+ [\d.]+ /, "")}` +
    `${cap(first, false, off(first, -1), off(first, 1))} Z`;
};
const CLIP = ribbon([[19.5, 16, 27], [29.5, 27, 17], [9.5, 17, 26], [39.5, 26, 15]], 6);
// The sheet it holds: the clip sits over its top edge.
const PAGE = "M14 21 H40 A3 3 0 0 1 43 24 V41 A3 3 0 0 1 40 44 H14 A3 3 0 0 1 11 41 V24 A3 3 0 0 1 14 21 Z";
export default {
  name: "paperclip", label: "Paperclip", group: "Editing & text", story: "Clip slides up the sheet, clicks back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${PAGE}" fill="#E2DCCB" transform="translate(0 1.4)"/><path d="${PAGE}" fill="#FFFDF6"/>
  <rect class="dt" x="15" y="36" width="18" height="2.2" rx="1.1" fill="#E2DCCB"/>
  <g data-part="clip"><path class="sh" d="${CLIP}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${CLIP}" fill="${C.base}"/>
    <rect class="hl" x="8.3" y="19" width="1.6" height="7" rx=".8" fill="#fff" opacity=".5"/></g>
</svg>`,
  glyph: `
  <!-- One color: the sheet is left out so the clip's loops stay readable. -->
  <g data-part="clip"><path class="gap" d="${CLIP}"/><path d="${CLIP}"/></g>`,
  line: `
  <path class="s lt" d="${PAGE}"/>
  <g data-part="clip"><path class="s" d="${CLIP}"/></g>`,
  parts: { clip: null },
  motion: [{ verb: "slide", sfx: "clink", part: "clip", by: [0, -4], hold: 260, material: "switch" }],
};
