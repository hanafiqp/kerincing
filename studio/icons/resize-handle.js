// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "resize-handle", label: "Resize handle", group: "UI parts", story: "Bigger. Bigger. Stop", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="box">
    <path class="sh" d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z" fill="#4A90FF"/>
    <path d="M36.6 24 L24 36.6 M37 33 L33 37" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="box">
    <path class="gap" d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z"/>
    <path d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z"/>
    <path class="ko" d="M36.49 23.89 Q35.07 22.47 33.66 23.89 L23.89 33.66 Q22.47 35.07 23.89 36.49 L24.11 36.71 Q25.53 38.13 26.94 36.71 L36.71 26.94 Q38.13 25.53 36.71 24.11 Z"/>
    <path class="ko" d="M36.89 32.89 Q35.47 31.47 34.06 32.89 L32.89 34.06 Q31.47 35.47 32.89 36.89 L33.11 37.11 Q34.53 38.53 35.94 37.11 L37.11 35.94 Q38.53 34.53 37.11 33.11 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="box">
    <path class="s" d="M10 3 H38 A7 7 0 0 1 45 10 V38 A7 7 0 0 1 38 45 H10 A7 7 0 0 1 3 38 V10 A7 7 0 0 1 10 3 Z"/>
    <path d="M36.6 24 L24 36.6 M37 33 L33 37"/>
    </g>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { all: null, box: "all" },
  motion: [
    { verb: "slide", part: "all", by: [2, 2], hold: 50, sfx: "grow" },
  ],
};
