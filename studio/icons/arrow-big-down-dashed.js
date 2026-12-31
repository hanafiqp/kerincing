// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-big-down-dashed", label: "Arrow big down dashed", group: "Arrow ways", story: "Arrow gathers speed down", color: "#FF8A3D", accent: "#5B6CFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["tail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M33 13.4 Q33 15 31.4 15 L16.6 15 Q15 15 15 13.4 L15 12.2 Q15 10.6 16.6 10.6 L31.4 10.6 Q33 10.6 33 12.2 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M33 13.4 Q33 15 31.4 15 L16.6 15 Q15 15 15 13.4 L15 12.2 Q15 10.6 16.6 10.6 L31.4 10.6 Q33 10.6 33 12.2 Z" fill="#5B6CFF"/>
    <path class="sh" d="M33 6 Q33 7.6 31.4 7.6 L16.6 7.6 Q15 7.6 15 6 L15 5 Q15 3.4 16.6 3.4 L31.4 3.4 Q33 3.4 33 5 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M33 6 Q33 7.6 31.4 7.6 L16.6 7.6 Q15 7.6 15 6 L15 5 Q15 3.4 16.6 3.4 L31.4 3.4 Q33 3.4 33 5 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M33 13.4 Q33 15 31.4 15 L16.6 15 Q15 15 15 13.4 L15 12.2 Q15 10.6 16.6 10.6 L31.4 10.6 Q33 10.6 33 12.2 Z"/>
    <path d="M33 13.4 Q33 15 31.4 15 L16.6 15 Q15 15 15 13.4 L15 12.2 Q15 10.6 16.6 10.6 L31.4 10.6 Q33 10.6 33 12.2 Z"/>
    <path class="gap" d="M33 6 Q33 7.6 31.4 7.6 L16.6 7.6 Q15 7.6 15 6 L15 5 Q15 3.4 16.6 3.4 L31.4 3.4 Q33 3.4 33 5 Z"/>
    <path d="M33 6 Q33 7.6 31.4 7.6 L16.6 7.6 Q15 7.6 15 6 L15 5 Q15 3.4 16.6 3.4 L31.4 3.4 Q33 3.4 33 5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z"/>
    <path d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M33 13.4 Q33 15 31.4 15 L16.6 15 Q15 15 15 13.4 L15 12.2 Q15 10.6 16.6 10.6 L31.4 10.6 Q33 10.6 33 12.2 Z"/>
    <path class="s ac" d="M33 6 Q33 7.6 31.4 7.6 L16.6 7.6 Q15 7.6 15 6 L15 5 Q15 3.4 16.6 3.4 L31.4 3.4 Q33 3.4 33 5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z"/>
    </g>`,
  pen: { 0: "M31.7 12.8 L16.3 12.8", 1: "M31.7 5.5 L16.3 5.5", 2: [81.2, 6.9] },
  parts: { tail: null, arrow: null },
  motion: [
    { verb: "slide", part: "tail", by: [0, 2], hold: 40, sfx: "none" },
    { verb: "slide", part: "arrow", by: [0, 3.6], hold: 120, sfx: "fall" },
  ],
};
