const C = { base: "#E14FA8", shade: "#B02F80", light: "#FFD3EE", tyre: "#3A3F4B" };
// A bike is made of tubes, so the frame and tyres are thick strokes (3 units), not filled shapes.
const wheel = (part, cx) => `<g data-part="${part}">
    <circle class="sh" cx="${cx}" cy="32.2" r="7.5" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3"/>
    <circle cx="${cx}" cy="31" r="7.5" fill="none" stroke="${C.tyre}" stroke-width="3"/>
    <g class="dt" stroke="${C.tyre}" stroke-width="1.6" stroke-linecap="round" opacity=".55">
      <path d="M${cx} 25 V37"/><path d="M${cx - 6} 31 H${cx + 6}"/></g></g>`;
// A straight tube as a filled, rounded bar (glyph layer has no strokes).
const tube = (x1, y1, x2, y2, w = 3) => {
  const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return `<rect x="${cx - L / 2 - w / 2}" y="${cy - w / 2}" width="${L + w}" height="${w}" rx="${w / 2}" transform="rotate(${a.toFixed(2)} ${cx} ${cy})"/>`;
};
export default {
  name: "bicycle", label: "Bicycle", group: "Transport", story: "Pedals turn, both wheels roll", color: C.base,
  body: "metal", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${wheel("wheelB", 12.5)}
  ${wheel("wheelF", 35.5)}
  <path d="M12.5 31 L23 31 L18.5 19 M12.5 31 L18.5 19 H31 L23 31 M31 19 L35.5 31 M31 19 L29.5 13 H33.5" fill="none" stroke="${C.base}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="14" y="14.5" width="8" height="3.4" rx="1.7" fill="${C.tyre}"/>
  <g data-part="crank">
    <circle cx="23" cy="31" r="3.2" fill="${C.light}"/>
    <path d="M23 31 L25.5 34.6" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
    <rect class="dt" x="24" y="34.3" width="3.4" height="1.6" rx=".8" fill="${C.tyre}"/></g>
</svg>`,
  glyph: `
  <g data-part="wheelB"><circle cx="12.5" cy="31" r="9"/><circle class="ko" cx="12.5" cy="31" r="6"/><rect class="dt" x="11.7" y="25" width="1.6" height="12"/><rect class="dt" x="6.5" y="30.2" width="12" height="1.6"/></g>
  <g data-part="wheelF"><circle cx="35.5" cy="31" r="9"/><circle class="ko" cx="35.5" cy="31" r="6"/><rect class="dt" x="34.7" y="25" width="1.6" height="12"/><rect class="dt" x="29.5" y="30.2" width="12" height="1.6"/></g>
  ${[[12.5,31,23,31],[23,31,18.5,19],[12.5,31,18.5,19],[18.5,19,31,19],[31,19,23,31],[31,19,35.5,31],[31,19,29.5,13],[29.5,13,33.5,13]].map((t) => tube(...t)).join("")}
  <rect x="14" y="14.5" width="8" height="3.4" rx="1.7"/>
  <g data-part="crank"><circle class="gap" cx="23" cy="31" r="3.2"/><circle cx="23" cy="31" r="3.2"/><circle class="ko" cx="23" cy="31" r="1.2"/>${tube(23, 31, 25.5, 34.6, 2)}</g>`,
  line: `
  <g data-part="wheelB"><circle class="s lt" cx="12.5" cy="31" r="9"/><path d="M12.5 26 V36"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="35.5" cy="31" r="9"/><path d="M35.5 26 V36"/></g>
  <path d="M31 19 L35.5 31 M31 19 L29.5 13 H33.5"/>
  <path class="s" d="M12.5 31 L18.5 19 H31 L23 31 Z"/><path d="M23 31 L18.5 19"/>
  <rect class="s" x="13.5" y="13.5" width="9" height="4.5" rx="2.25"/>
  <g data-part="crank"><circle class="s" cx="23" cy="31" r="3"/><path d="M24.7 33.4 L26 35.2"/></g>`,
  parts: { wheelB: null, wheelF: null, crank: null },
  motion: [
    { verb: "spin", sfx: "bike-bell", part: "crank", pivot: [23, 31], turns: 1, duration: 1000, sound: "whirr" },
    { verb: "spin", part: "wheelB", pivot: [12.5, 31], turns: 2, duration: 1000, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: [35.5, 31], turns: 2, duration: 1000, sound: "none" },
  ],
  pen: { 0: [36.2, 5.6], 2: [48.2, 5.6] },
};
