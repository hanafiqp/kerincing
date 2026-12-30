// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "triangle", label: "Triangle", group: "Basics", story: "Taps its three corners", color: "#FFB020",
  body: "metal", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z" fill="#FFB020"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z"/>
    <path d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z"/>
    </g>`,
  pen: { 0: [15.8, 7.4] },
  parts: { sign: null },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 5], amp: 9, cycles: 3, tone: "bell", pitch: 1760, sfx: "corners" },
  ],
};
