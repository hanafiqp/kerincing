// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "loan", label: "Loan", group: "Money matters", story: "Here you go, until March", color: "#FFBE2E", accent: "#FF8A3D",
  body: "metal", size: 0.6,
  glass: { front: ["coin"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="coin">
    <path class="sh" d="M18.4 12.6 A9.6 9.6 0 1 0 37.6 12.6 A9.6 9.6 0 1 0 18.4 12.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.4 12.6 A9.6 9.6 0 1 0 37.6 12.6 A9.6 9.6 0 1 0 18.4 12.6 Z" fill="#FFBE2E"/>
    <path d="M30.72 9.72 L26.4 9.08 L25.6 11.8 L30.4 13.4 L29.6 16.28 L25.28 15.48 M28 7.32 L28 17.88" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="hand">
    <path class="sh" d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z" fill="#FF8A3D"/>
    <path class="sh" d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="coin">
    <path class="gap" d="M18.4 12.6 A9.6 9.6 0 1 0 37.6 12.6 A9.6 9.6 0 1 0 18.4 12.6 Z"/>
    <path d="M18.4 12.6 A9.6 9.6 0 1 0 37.6 12.6 A9.6 9.6 0 1 0 18.4 12.6 Z"/>
    <path class="ko" d="M30.74 9.62 Q30.93 8.33 29.64 8.14 L26.19 7.63 Q25.4 7.51 25.17 8.28 L24.1 11.94 Q23.87 12.7 24.63 12.96 L28.52 14.25 Q28.69 14.31 28.64 14.49 L28.64 14.49 Q28.59 14.67 28.41 14.63 L26.81 14.34 Q25.54 14.1 25.3 15.38 L25.26 15.58 Q25.02 16.86 26.3 17.1 L29.82 17.75 Q30.61 17.89 30.82 17.12 L31.9 13.26 Q32.11 12.49 31.35 12.24 L27.45 10.94 Q27.33 10.9 27.37 10.77 L27.37 10.77 Q27.4 10.65 27.53 10.67 L29.23 10.92 Q30.51 11.11 30.7 9.82 Z"/>
    <path class="ko" d="M27.9 7.32 Q26.6 7.32 26.6 8.62 L26.6 16.58 Q26.6 17.88 27.9 17.88 L28.1 17.88 Q29.4 17.88 29.4 16.58 L29.4 8.62 Q29.4 7.32 28.1 7.32 Z"/>
    </g>
    <g data-part="hand">
    <path class="gap" d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z"/>
    <path d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z"/>
    <path class="gap" d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z"/>
    <path d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z"/>
    </g>`,
  line: `
    <g data-part="coin">
    <path class="s" d="M18.4 12.6 A9.6 9.6 0 1 0 37.6 12.6 A9.6 9.6 0 1 0 18.4 12.6 Z"/>
    <path d="M30.72 9.72 L26.4 9.08 L25.6 11.8 L30.4 13.4 L29.6 16.28 L25.28 15.48 M28 7.32 L28 17.88"/>
    </g>
    <g data-part="hand">
    <path class="s ac" d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z"/>
    <path class="s ac" d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z"/>
    </g>`,
  pen: { 0: [32.6, 6.2], 2: [65, 7.4] },
  parts: { coin: null, hand: null },
  motion: [
    { verb: "slide", part: "coin", by: [0, 4], hold: 50, sfx: "coin" },
  ],
};
