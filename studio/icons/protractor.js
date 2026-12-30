// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "protractor", label: "Protractor", group: "School & office", story: "Measures the angle", color: "#16B8C4",
  body: "plastic", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M3.4 34 A20.6 20.6 0 0 1 44.6 34 V36 A2 2 0 0 1 42.6 38 H5.4 A2 2 0 0 1 3.4 36 Z M15 31 H33 A9 9 0 0 0 15 31 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.4 34 A20.6 20.6 0 0 1 44.6 34 V36 A2 2 0 0 1 42.6 38 H5.4 A2 2 0 0 1 3.4 36 Z M15 31 H33 A9 9 0 0 0 15 31 Z" fill="#16B8C4"/>
    <path d="M24 15 L24 18.6 M11.6 20.4 L14 23 M36.4 20.4 L34 23" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M3.4 34 A20.6 20.6 0 0 1 44.6 34 V36 A2 2 0 0 1 42.6 38 H5.4 A2 2 0 0 1 3.4 36 Z M15 31 H33 A9 9 0 0 0 15 31 Z"/>
    <path d="M3.4 34 A20.6 20.6 0 0 1 44.6 34 V36 A2 2 0 0 1 42.6 38 H5.4 A2 2 0 0 1 3.4 36 Z M15 31 H33 A9 9 0 0 0 15 31 Z"/>
    <path class="ko" d="M23.9 15 Q22.6 15 22.6 16.3 L22.6 17.3 Q22.6 18.6 23.9 18.6 L24.1 18.6 Q25.4 18.6 25.4 17.3 L25.4 16.3 Q25.4 15 24.1 15 Z"/>
    <path class="ko" d="M11.52 20.47 Q10.57 21.35 11.45 22.31 L12.09 23 Q12.97 23.95 13.92 23.07 L14.08 22.93 Q15.03 22.05 14.15 21.09 L13.51 20.4 Q12.63 19.45 11.68 20.33 Z"/>
    <path class="ko" d="M36.32 20.33 Q35.37 19.45 34.49 20.4 L33.85 21.09 Q32.97 22.05 33.92 22.93 L34.08 23.07 Q35.03 23.95 35.91 23 L36.55 22.31 Q37.43 21.35 36.48 20.47 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M3.4 34 A20.6 20.6 0 0 1 44.6 34 V36 A2 2 0 0 1 42.6 38 H5.4 A2 2 0 0 1 3.4 36 Z M15 31 H33 A9 9 0 0 0 15 31 Z"/>
    <path d="M24 15 L24 18.6 M11.6 20.4 L14 23 M36.4 20.4 L34 23"/>
    </g>
    </g>`,
  pen: { 0: [10.4, 5.6, "M15.26 34.5 L33.04 34.5 L33.02 34.05 L32.93 33.98 Q32.85 33.91 32.83 33.8 L32.77 33.5 Q32.73 33.32 32.62 33.18 L32.5 33.04 L36.47 24.75 L35.93 23.95 Q35.55 23.4 35.12 22.89 Q34.68 22.38 34.19 21.93 L33.81 21.58 Q32.94 20.77 31.94 20.13 L31.82 20.04 Q30.81 19.4 29.72 18.93 Q28.62 18.45 27.46 18.19 L27.1 18.1 Q25.86 17.82 24.6 17.77 L24.52 17.76 Q23.33 17.72 22.14 17.87 Q20.96 18.02 19.82 18.37 Q18.68 18.71 17.61 19.24 L17.14 19.47 Q16.41 19.84 15.73 20.3 Q15.06 20.77 14.45 21.32 L14.12 21.61 Q13.51 22.16 12.98 22.78 Q12.45 23.4 11.99 24.07 L11.53 24.75 L15.5 33.04 L15.38 33.18 Q15.27 33.32 15.23 33.5 L15.17 33.8 Q15.15 33.91 15.07 33.98 L14.98 34.05 L14.96 34.5 L15.26 34.5 Z"] },
  parts: { all: null, body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 38], amp: 9, cycles: 2, tone: "none", sfx: "click" },
  ],
};
