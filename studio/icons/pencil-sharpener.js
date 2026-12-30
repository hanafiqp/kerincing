// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pencil-sharpener", label: "Pencil sharpener", group: "School & office", story: "A curl of shavings", color: "#FF5263", accent: "#FFBE2E",
  body: "plastic", size: 0.1,
  glass: { front: ["body"], back: ["pencil"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pencil">
    <path class="sh" d="M36.73 5.62 L42.38 11.27 L28.24 25.41 L22.59 19.76 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M36.73 5.62 L42.38 11.27 L28.24 25.41 L22.59 19.76 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M6 19 L26 13 L42 32 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M6 19 L26 13 L42 32 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 Z" fill="#FF5263"/>
    <path d="M13 34 L34 34" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pencil">
    <path class="gap" d="M36.73 5.62 L42.38 11.27 L28.24 25.41 L22.59 19.76 Z"/>
    <path d="M36.73 5.62 L42.38 11.27 L28.24 25.41 L22.59 19.76 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M6 19 L26 13 L42 32 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 Z"/>
    <path d="M6 19 L26 13 L42 32 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 Z"/>
    <path class="ko" d="M13 34.14 Q13 35.84 14.7 35.84 L32.3 35.84 Q34 35.84 34 34.14 L34 33.86 Q34 32.16 32.3 32.16 L14.7 32.16 Q13 32.16 13 33.86 Z"/>
    </g>`,
  line: `
    <g data-part="pencil">
    <path class="s ac" d="M36.73 5.62 L42.38 11.27 L28.24 25.41 L22.59 19.76 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M6 19 L26 13 L42 32 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 Z"/>
    <path d="M13 34 L34 34"/>
    </g>`,
  pen: { 1: [47.6, 7.4] },
  parts: { pencil: null, body: null },
  motion: [
    { verb: "slide", part: "pencil", by: [-2, 2], hold: 50, sfx: "rasp" },
  ],
};
