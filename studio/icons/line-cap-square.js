// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-cap-square", label: "Line cap square", group: "Borders & spacing", story: "Runs a little past the point", color: "#2FC274", accent: "#4B5BD6",
  body: "metal", size: 0.4,
  glass: { front: ["shape"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M4 13.4 Q4 12 5.4 12 L42.2 12 Q43.6 12 43.6 13.4 L43.6 34.6 Q43.6 36 42.2 36 L5.4 36 Q4 36 4 34.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 13.4 Q4 12 5.4 12 L42.2 12 Q43.6 12 43.6 13.4 L43.6 34.6 Q43.6 36 42.2 36 L5.4 36 Q4 36 4 34.6 Z" fill="#2FC274"/>
    <path d="M11 24 L30 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="edge">
    <path class="sh" d="M32.6 3.4 H33.2 A2 2 0 0 1 35.2 5.4 V42.6 A2 2 0 0 1 33.2 44.6 H32.6 A2 2 0 0 1 30.6 42.6 V5.4 A2 2 0 0 1 32.6 3.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M32.6 3.4 H33.2 A2 2 0 0 1 35.2 5.4 V42.6 A2 2 0 0 1 33.2 44.6 H32.6 A2 2 0 0 1 30.6 42.6 V5.4 A2 2 0 0 1 32.6 3.4 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M4 13.4 Q4 12 5.4 12 L42.2 12 Q43.6 12 43.6 13.4 L43.6 34.6 Q43.6 36 42.2 36 L5.4 36 Q4 36 4 34.6 Z"/>
    <path d="M4 13.4 Q4 12 5.4 12 L42.2 12 Q43.6 12 43.6 13.4 L43.6 34.6 Q43.6 36 42.2 36 L5.4 36 Q4 36 4 34.6 Z"/>
    <path class="ko" d="M11 24.12 Q11 25.62 12.5 25.62 L28.5 25.62 Q30 25.62 30 24.12 L30 23.88 Q30 22.38 28.5 22.38 L12.5 22.38 Q11 22.38 11 23.88 Z"/>
    </g>
    <g data-part="edge">
    <path class="gap" d="M32.6 3.4 H33.2 A2 2 0 0 1 35.2 5.4 V42.6 A2 2 0 0 1 33.2 44.6 H32.6 A2 2 0 0 1 30.6 42.6 V5.4 A2 2 0 0 1 32.6 3.4 Z"/>
    <path d="M32.6 3.4 H33.2 A2 2 0 0 1 35.2 5.4 V42.6 A2 2 0 0 1 33.2 44.6 H32.6 A2 2 0 0 1 30.6 42.6 V5.4 A2 2 0 0 1 32.6 3.4 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M4 13.4 Q4 12 5.4 12 L42.2 12 Q43.6 12 43.6 13.4 L43.6 34.6 Q43.6 36 42.2 36 L5.4 36 Q4 36 4 34.6 Z"/>
    <path d="M11 24 L30 24"/>
    </g>
    <g data-part="edge">
    <path class="s ac" d="M32.6 3.4 H33.2 A2 2 0 0 1 35.2 5.4 V42.6 A2 2 0 0 1 33.2 44.6 H32.6 A2 2 0 0 1 30.6 42.6 V5.4 A2 2 0 0 1 32.6 3.4 Z"/>
    </g>`,
  pen: { 0: [42.8, 7.4], 2: "M32.9 4.7 L32.9 43.3" },
  parts: { shape: null, edge: null },
  motion: [
    { verb: "slide", part: "shape", by: [2, 0], hold: 50, sfx: "halt" },
  ],
};
