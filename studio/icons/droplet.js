// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "droplet", label: "Droplet", group: "Weather", story: "Falls and wobbles", color: "#2F9BFF",
  body: "water", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="drop">
    <path class="sh" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z" fill="#2F9BFF"/>
    <path d="M32.46 32.08 L31.73 33.61 L30.72 34.98 L29.48 36.14 L28.04 37.04 L26.46 37.66 L24.78 37.97" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="drop">
    <path class="gap" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path class="ko" d="M31.69 31.71 Q30.99 31.38 30.66 32.08 L30.63 32.15 Q30.33 32.78 29.92 33.34 L29.92 33.34 Q29.51 33.9 29 34.38 L29 34.38 Q28.49 34.85 27.9 35.22 L27.9 35.22 Q27.31 35.59 26.66 35.84 L26.66 35.84 Q26.01 36.09 25.33 36.22 L25.25 36.23 Q24.49 36.37 24.63 37.13 L24.91 38.65 Q25.08 39.56 25.99 39.39 L26.11 39.37 Q26.9 39.22 27.65 38.93 L28.02 38.79 Q28.77 38.5 29.45 38.07 L29.79 37.86 Q30.47 37.43 31.06 36.89 L31.35 36.61 Q31.94 36.06 32.41 35.42 L32.65 35.09 Q33.13 34.45 33.47 33.72 L33.52 33.61 Q33.92 32.77 33.08 32.38 Z"/>
    </g>`,
  line: `
    <g data-part="drop">
    <path class="s" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path d="M32.46 32.08 L31.73 33.61 L30.72 34.98 L29.48 36.14 L28.04 37.04 L26.46 37.66 L24.78 37.97"/>
    </g>`,
  pen: { 0: [11.6, 7.4] },
  parts: { drop: null },
  motion: [
    { verb: "slide", part: "drop", by: [0, 4], hold: 50, sfx: "drop" },
  ],
};
