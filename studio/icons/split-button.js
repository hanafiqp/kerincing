// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "split-button", label: "Split button", group: "UI parts", story: "Save, or save as", color: "#2FC274", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["main"], back: ["more"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="main">
    <path class="sh" d="M8 13 H29 V35 H8 A5.4 5.4 0 0 1 2.6 29.6 V18.4 A5.4 5.4 0 0 1 8 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 13 H29 V35 H8 A5.4 5.4 0 0 1 2.6 29.6 V18.4 A5.4 5.4 0 0 1 8 13 Z" fill="#2FC274"/>
    <path d="M9.6 24 L22 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="more">
    <path class="sh" d="M33 13 H40 A5.4 5.4 0 0 1 45.4 18.4 V29.6 A5.4 5.4 0 0 1 40 35 H33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M33 13 H40 A5.4 5.4 0 0 1 45.4 18.4 V29.6 A5.4 5.4 0 0 1 40 35 H33 Z" fill="#FF8A3D"/>
    <path d="M36 22.4 L39 25.6 L42 22.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="main">
    <path class="gap" d="M8 13 H29 V35 H8 A5.4 5.4 0 0 1 2.6 29.6 V18.4 A5.4 5.4 0 0 1 8 13 Z"/>
    <path d="M8 13 H29 V35 H8 A5.4 5.4 0 0 1 2.6 29.6 V18.4 A5.4 5.4 0 0 1 8 13 Z"/>
    <path class="ko" d="M9.6 24.14 Q9.6 25.84 11.3 25.84 L20.3 25.84 Q22 25.84 22 24.14 L22 23.86 Q22 22.16 20.3 22.16 L11.3 22.16 Q9.6 22.16 9.6 23.86 Z"/>
    </g>
    <g data-part="more">
    <path class="gap" d="M33 13 H40 A5.4 5.4 0 0 1 45.4 18.4 V29.6 A5.4 5.4 0 0 1 40 35 H33 Z"/>
    <path d="M33 13 H40 A5.4 5.4 0 0 1 45.4 18.4 V29.6 A5.4 5.4 0 0 1 40 35 H33 Z"/>
    <path class="ko" d="M35.91 22.48 Q34.82 23.51 35.84 24.6 L38.45 27.38 Q39 27.97 39.55 27.38 L42.16 24.6 Q43.18 23.51 42.09 22.48 L41.79 22.2 Q40.82 21.29 39.91 22.26 L39.55 22.65 Q39 23.23 38.45 22.65 L38.09 22.26 Q37.18 21.29 36.21 22.2 Z"/>
    </g>`,
  line: `
    <g data-part="main">
    <path class="s" d="M8 13 H29 V35 H8 A5.4 5.4 0 0 1 2.6 29.6 V18.4 A5.4 5.4 0 0 1 8 13 Z"/>
    <path d="M9.6 24 L22 24"/>
    </g>
    <g data-part="more">
    <path class="s ac" d="M33 13 H40 A5.4 5.4 0 0 1 45.4 18.4 V29.6 A5.4 5.4 0 0 1 40 35 H33 Z"/>
    <path d="M36 22.4 L39 25.6 L42 22.4"/>
    </g>`,
  pen: { 0: [23, 6.6], 2: [17, 6.2] },
  parts: { main: null, more: null },
  motion: [
    { verb: "press", part: "main", depth: 1.6, sfx: "key" },
    { verb: "press", part: "more", depth: 1.8, sfx: "none", delay: 130 },
  ],
};
