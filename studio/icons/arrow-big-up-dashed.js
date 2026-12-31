// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-big-up-dashed", label: "Arrow big up dashed", group: "Arrow ways", story: "Arrow gathers speed up", color: "#3CCB6C", accent: "#5B6CFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["tail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M15 34.6 Q15 33 16.6 33 L31.4 33 Q33 33 33 34.6 L33 35.8 Q33 37.4 31.4 37.4 L16.6 37.4 Q15 37.4 15 35.8 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M15 34.6 Q15 33 16.6 33 L31.4 33 Q33 33 33 34.6 L33 35.8 Q33 37.4 31.4 37.4 L16.6 37.4 Q15 37.4 15 35.8 Z" fill="#5B6CFF"/>
    <path class="sh" d="M15 42 Q15 40.4 16.6 40.4 L31.4 40.4 Q33 40.4 33 42 L33 43 Q33 44.6 31.4 44.6 L16.6 44.6 Q15 44.6 15 43 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M15 42 Q15 40.4 16.6 40.4 L31.4 40.4 Q33 40.4 33 42 L33 43 Q33 44.6 31.4 44.6 L16.6 44.6 Q15 44.6 15 43 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z" fill="#319b5c" transform="translate(0 1.6)"/>
    <path d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z" fill="#3CCB6C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M15 34.6 Q15 33 16.6 33 L31.4 33 Q33 33 33 34.6 L33 35.8 Q33 37.4 31.4 37.4 L16.6 37.4 Q15 37.4 15 35.8 Z"/>
    <path d="M15 34.6 Q15 33 16.6 33 L31.4 33 Q33 33 33 34.6 L33 35.8 Q33 37.4 31.4 37.4 L16.6 37.4 Q15 37.4 15 35.8 Z"/>
    <path class="gap" d="M15 42 Q15 40.4 16.6 40.4 L31.4 40.4 Q33 40.4 33 42 L33 43 Q33 44.6 31.4 44.6 L16.6 44.6 Q15 44.6 15 43 Z"/>
    <path d="M15 42 Q15 40.4 16.6 40.4 L31.4 40.4 Q33 40.4 33 42 L33 43 Q33 44.6 31.4 44.6 L16.6 44.6 Q15 44.6 15 43 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z"/>
    <path d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M15 34.6 Q15 33 16.6 33 L31.4 33 Q33 33 33 34.6 L33 35.8 Q33 37.4 31.4 37.4 L16.6 37.4 Q15 37.4 15 35.8 Z"/>
    <path class="s ac" d="M15 42 Q15 40.4 16.6 40.4 L31.4 40.4 Q33 40.4 33 42 L33 43 Q33 44.6 31.4 44.6 L16.6 44.6 Q15 44.6 15 43 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z"/>
    </g>`,
  pen: { 0: "M16.3 35.2 L31.7 35.2", 1: "M16.3 42.5 L31.7 42.5", 2: [11.6, 6.9] },
  parts: { tail: null, arrow: null },
  motion: [
    { verb: "slide", part: "tail", by: [0, -2], hold: 40, sfx: "none" },
    { verb: "slide", part: "arrow", by: [0, -3.6], hold: 120, sfx: "rise" },
  ],
};
