// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tiara", label: "Tiara", group: "Jewelry & extras", story: "For one evening", color: "#8B5CF6", accent: "#FFBE2E",
  body: "metal", size: 0.2,
  glass: { front: ["tiara"], back: [], top: ["gems"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tiara">
    <path class="sh" d="M4 38 C4 28 5 21 6 15 L15 26 L24 7 L33 26 L42 15 C43 21 44 28 44 38 C31 34 17 34 4 38 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M4 38 C4 28 5 21 6 15 L15 26 L24 7 L33 26 L42 15 C43 21 44 28 44 38 C31 34 17 34 4 38 Z" fill="#8B5CF6"/>
    <path d="M9 33 L16 31.4 L24 31 L32 31.4 L39 33" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="gems">
    <path class="sh" d="M20.2 6.4 A3.8 3.8 0 1 0 27.8 6.4 A3.8 3.8 0 1 0 20.2 6.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.2 6.4 A3.8 3.8 0 1 0 27.8 6.4 A3.8 3.8 0 1 0 20.2 6.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M3 13.6 A3 3 0 1 0 9 13.6 A3 3 0 1 0 3 13.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 13.6 A3 3 0 1 0 9 13.6 A3 3 0 1 0 3 13.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M39 13.6 A3 3 0 1 0 45 13.6 A3 3 0 1 0 39 13.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M39 13.6 A3 3 0 1 0 45 13.6 A3 3 0 1 0 39 13.6 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tiara">
    <path class="gap" d="M4 38 C4 28 5 21 6 15 L15 26 L24 7 L33 26 L42 15 C43 21 44 28 44 38 C31 34 17 34 4 38 Z"/>
    <path d="M4 38 C4 28 5 21 6 15 L15 26 L24 7 L33 26 L42 15 C43 21 44 28 44 38 C31 34 17 34 4 38 Z"/>
    <path class="ko" d="M9.02 33.1 Q9.31 34.37 10.58 34.08 L15.41 32.97 Q16.19 32.8 16.99 32.76 L23.2 32.45 Q24 32.41 24.8 32.45 L31.01 32.76 Q31.81 32.8 32.59 32.97 L37.42 34.08 Q38.69 34.37 38.98 33.1 L39.02 32.9 Q39.31 31.63 38.05 31.34 L32.97 30.18 Q32.19 30 31.39 29.96 L24.8 29.63 Q24 29.59 23.2 29.63 L16.61 29.96 Q15.81 30 15.03 30.18 L9.95 31.34 Q8.69 31.63 8.98 32.9 Z"/>
    </g>
    <g data-part="gems">
    <path class="gap" d="M20.2 6.4 A3.8 3.8 0 1 0 27.8 6.4 A3.8 3.8 0 1 0 20.2 6.4 Z"/>
    <path d="M20.2 6.4 A3.8 3.8 0 1 0 27.8 6.4 A3.8 3.8 0 1 0 20.2 6.4 Z"/>
    <path class="gap" d="M3 13.6 A3 3 0 1 0 9 13.6 A3 3 0 1 0 3 13.6 Z"/>
    <path d="M3 13.6 A3 3 0 1 0 9 13.6 A3 3 0 1 0 3 13.6 Z"/>
    <path class="gap" d="M39 13.6 A3 3 0 1 0 45 13.6 A3 3 0 1 0 39 13.6 Z"/>
    <path d="M39 13.6 A3 3 0 1 0 45 13.6 A3 3 0 1 0 39 13.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tiara">
    <path class="s" d="M4 38 C4 28 5 21 6 15 L15 26 L24 7 L33 26 L42 15 C43 21 44 28 44 38 C31 34 17 34 4 38 Z"/>
    <path d="M9 33 L16 31.4 L24 31 L32 31.4 L39 33"/>
    </g>
    <g data-part="gems">
    <path class="s ac" d="M20.2 6.4 A3.8 3.8 0 1 0 27.8 6.4 A3.8 3.8 0 1 0 20.2 6.4 Z"/>
    <path class="s ac" d="M3 13.6 A3 3 0 1 0 9 13.6 A3 3 0 1 0 3 13.6 Z"/>
    <path class="s ac" d="M39 13.6 A3 3 0 1 0 45 13.6 A3 3 0 1 0 39 13.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [68.6, 7.4] },
  parts: { all: null, tiara: "all", gems: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "sparkle" },
  ],
};
