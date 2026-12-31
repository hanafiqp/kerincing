// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-big-left-dashed", label: "Arrow big left dashed", group: "Arrow ways", story: "Arrow gathers speed left", color: "#FFB21F", accent: "#5B6CFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["tail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M34.6 33 Q33 33 33 31.4 L33 16.6 Q33 15 34.6 15 L35.8 15 Q37.4 15 37.4 16.6 L37.4 31.4 Q37.4 33 35.8 33 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M34.6 33 Q33 33 33 31.4 L33 16.6 Q33 15 34.6 15 L35.8 15 Q37.4 15 37.4 16.6 L37.4 31.4 Q37.4 33 35.8 33 Z" fill="#5B6CFF"/>
    <path class="sh" d="M42 33 Q40.4 33 40.4 31.4 L40.4 16.6 Q40.4 15 42 15 L43 15 Q44.6 15 44.6 16.6 L44.6 31.4 Q44.6 33 43 33 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M42 33 Q40.4 33 40.4 31.4 L40.4 16.6 Q40.4 15 42 15 L43 15 Q44.6 15 44.6 16.6 L44.6 31.4 Q44.6 33 43 33 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z" fill="#c18923" transform="translate(0 1.6)"/>
    <path d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z" fill="#FFB21F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M34.6 33 Q33 33 33 31.4 L33 16.6 Q33 15 34.6 15 L35.8 15 Q37.4 15 37.4 16.6 L37.4 31.4 Q37.4 33 35.8 33 Z"/>
    <path d="M34.6 33 Q33 33 33 31.4 L33 16.6 Q33 15 34.6 15 L35.8 15 Q37.4 15 37.4 16.6 L37.4 31.4 Q37.4 33 35.8 33 Z"/>
    <path class="gap" d="M42 33 Q40.4 33 40.4 31.4 L40.4 16.6 Q40.4 15 42 15 L43 15 Q44.6 15 44.6 16.6 L44.6 31.4 Q44.6 33 43 33 Z"/>
    <path d="M42 33 Q40.4 33 40.4 31.4 L40.4 16.6 Q40.4 15 42 15 L43 15 Q44.6 15 44.6 16.6 L44.6 31.4 Q44.6 33 43 33 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z"/>
    <path d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M34.6 33 Q33 33 33 31.4 L33 16.6 Q33 15 34.6 15 L35.8 15 Q37.4 15 37.4 16.6 L37.4 31.4 Q37.4 33 35.8 33 Z"/>
    <path class="s ac" d="M42 33 Q40.4 33 40.4 31.4 L40.4 16.6 Q40.4 15 42 15 L43 15 Q44.6 15 44.6 16.6 L44.6 31.4 Q44.6 33 43 33 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z"/>
    </g>`,
  pen: { 0: "M35.2 31.7 L35.2 16.3", 1: "M42.5 31.7 L42.5 16.3", 2: [47, 6.9] },
  parts: { tail: null, arrow: null },
  motion: [
    { verb: "slide", part: "tail", by: [-2, 0], hold: 40, sfx: "none" },
    { verb: "slide", part: "arrow", by: [-3.6, 0], hold: 120, sfx: "glide" },
  ],
};
