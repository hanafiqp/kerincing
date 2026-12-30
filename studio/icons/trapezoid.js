// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trapezoid", label: "Trapezoid", group: "Basic shapes", story: "Settles down", color: "#FFB020",
  body: "stone", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M12.47 13.34 Q14 9 18.6 9 L29.4 9 Q34 9 35.53 13.34 L43.07 34.66 Q44.6 39 40 39 L8 39 Q3.4 39 4.93 34.66 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M12.47 13.34 Q14 9 18.6 9 L29.4 9 Q34 9 35.53 13.34 L43.07 34.66 Q44.6 39 40 39 L8 39 Q3.4 39 4.93 34.66 Z" fill="#FFB020"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M12.47 13.34 Q14 9 18.6 9 L29.4 9 Q34 9 35.53 13.34 L43.07 34.66 Q44.6 39 40 39 L8 39 Q3.4 39 4.93 34.66 Z"/>
    <path d="M12.47 13.34 Q14 9 18.6 9 L29.4 9 Q34 9 35.53 13.34 L43.07 34.66 Q44.6 39 40 39 L8 39 Q3.4 39 4.93 34.66 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M12.47 13.34 Q14 9 18.6 9 L29.4 9 Q34 9 35.53 13.34 L43.07 34.66 Q44.6 39 40 39 L8 39 Q3.4 39 4.93 34.66 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 39], amp: 6, cycles: 2, tone: "none", sfx: "corners" },
  ],
};
