// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "test-paper", label: "Test paper", group: "School & office", story: "Top marks", color: "#FF5263",
  body: "paper", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="page">
    <path class="sh" d="M11.4 3.6 H36.6 A4.4 4.4 0 0 1 41 8 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V8 A4.4 4.4 0 0 1 11.4 3.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11.4 3.6 H36.6 A4.4 4.4 0 0 1 41 8 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V8 A4.4 4.4 0 0 1 11.4 3.6 Z" fill="#FF5263"/>
    <path d="M14 31 L34 31 M14 37.4 L28 37.4 M17.4 23.6 L22 11.4 L26.6 23.6 M19.4 19.4 L24.6 19.4 M30 13 L35 13 M32.5 10.5 L32.5 15.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="page">
    <path class="gap" d="M11.4 3.6 H36.6 A4.4 4.4 0 0 1 41 8 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V8 A4.4 4.4 0 0 1 11.4 3.6 Z"/>
    <path d="M11.4 3.6 H36.6 A4.4 4.4 0 0 1 41 8 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V8 A4.4 4.4 0 0 1 11.4 3.6 Z"/>
    <path class="ko" d="M14 31.1 Q14 32.4 15.3 32.4 L32.7 32.4 Q34 32.4 34 31.1 L34 30.9 Q34 29.6 32.7 29.6 L15.3 29.6 Q14 29.6 14 30.9 Z"/>
    <path class="ko" d="M14 37.5 Q14 38.8 15.3 38.8 L26.7 38.8 Q28 38.8 28 37.5 L28 37.3 Q28 36 26.7 36 L15.3 36 Q14 36 14 37.3 Z"/>
    <path class="ko" d="M17.5 23.64 Q18.71 24.1 19.17 22.88 L21.72 16.13 Q22 15.38 22.28 16.13 L24.83 22.88 Q25.29 24.1 26.5 23.64 L26.7 23.56 Q27.91 23.1 27.46 21.89 L22.28 8.17 Q22 7.42 21.72 8.17 L16.54 21.89 Q16.09 23.1 17.3 23.56 Z"/>
    <path class="ko" d="M19.4 19.5 Q19.4 20.8 20.7 20.8 L23.3 20.8 Q24.6 20.8 24.6 19.5 L24.6 19.3 Q24.6 18 23.3 18 L20.7 18 Q19.4 18 19.4 19.3 Z"/>
    <path class="ko" d="M30 13.1 Q30 14.4 31.3 14.4 L33.7 14.4 Q35 14.4 35 13.1 L35 12.9 Q35 11.6 33.7 11.6 L31.3 11.6 Q30 11.6 30 12.9 Z"/>
    <path class="ko" d="M32.4 10.5 Q31.1 10.5 31.1 11.8 L31.1 14.2 Q31.1 15.5 32.4 15.5 L32.6 15.5 Q33.9 15.5 33.9 14.2 L33.9 11.8 Q33.9 10.5 32.6 10.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="page">
    <path class="s" d="M11.4 3.6 H36.6 A4.4 4.4 0 0 1 41 8 V40 A4.4 4.4 0 0 1 36.6 44.4 H11.4 A4.4 4.4 0 0 1 7 40 V8 A4.4 4.4 0 0 1 11.4 3.6 Z"/>
    <path d="M14 31 L34 31 M14 37.4 L28 37.4 M17.4 23.6 L22 11.4 L26.6 23.6 M19.4 19.4 L24.6 19.4 M30 13 L35 13 M32.5 10.5 L32.5 15.5"/>
    </g>
    </g>`,
  pen: { 0: [33.8, 7.4] },
  parts: { all: null, page: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3.4], hold: 50, sfx: "success" },
  ],
};
