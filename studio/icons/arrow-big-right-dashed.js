// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-big-right-dashed", label: "Arrow big right dashed", group: "Arrow ways", story: "Arrow gathers speed right", color: "#2F9BFF", accent: "#5B6CFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["tail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M13.4 15 Q15 15 15 16.6 L15 31.4 Q15 33 13.4 33 L12.2 33 Q10.6 33 10.6 31.4 L10.6 16.6 Q10.6 15 12.2 15 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M13.4 15 Q15 15 15 16.6 L15 31.4 Q15 33 13.4 33 L12.2 33 Q10.6 33 10.6 31.4 L10.6 16.6 Q10.6 15 12.2 15 Z" fill="#5B6CFF"/>
    <path class="sh" d="M6 15 Q7.6 15 7.6 16.6 L7.6 31.4 Q7.6 33 6 33 L5 33 Q3.4 33 3.4 31.4 L3.4 16.6 Q3.4 15 5 15 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M6 15 Q7.6 15 7.6 16.6 L7.6 31.4 Q7.6 33 6 33 L5 33 Q3.4 33 3.4 31.4 L3.4 16.6 Q3.4 15 5 15 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z" fill="#2F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M13.4 15 Q15 15 15 16.6 L15 31.4 Q15 33 13.4 33 L12.2 33 Q10.6 33 10.6 31.4 L10.6 16.6 Q10.6 15 12.2 15 Z"/>
    <path d="M13.4 15 Q15 15 15 16.6 L15 31.4 Q15 33 13.4 33 L12.2 33 Q10.6 33 10.6 31.4 L10.6 16.6 Q10.6 15 12.2 15 Z"/>
    <path class="gap" d="M6 15 Q7.6 15 7.6 16.6 L7.6 31.4 Q7.6 33 6 33 L5 33 Q3.4 33 3.4 31.4 L3.4 16.6 Q3.4 15 5 15 Z"/>
    <path d="M6 15 Q7.6 15 7.6 16.6 L7.6 31.4 Q7.6 33 6 33 L5 33 Q3.4 33 3.4 31.4 L3.4 16.6 Q3.4 15 5 15 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z"/>
    <path d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M13.4 15 Q15 15 15 16.6 L15 31.4 Q15 33 13.4 33 L12.2 33 Q10.6 33 10.6 31.4 L10.6 16.6 Q10.6 15 12.2 15 Z"/>
    <path class="s ac" d="M6 15 Q7.6 15 7.6 16.6 L7.6 31.4 Q7.6 33 6 33 L5 33 Q3.4 33 3.4 31.4 L3.4 16.6 Q3.4 15 5 15 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z"/>
    </g>`,
  pen: { 0: "M12.8 16.3 L12.8 31.7", 1: "M5.5 16.3 L5.5 31.7", 2: [87.8, 6.9] },
  parts: { tail: null, arrow: null },
  motion: [
    { verb: "slide", part: "tail", by: [2, 0], hold: 40, sfx: "none" },
    { verb: "slide", part: "arrow", by: [3.6, 0], hold: 120, sfx: "glide" },
  ],
};
