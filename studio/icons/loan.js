// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "loan", label: "Loan", group: "Money matters", story: "Here you go, until March", color: "#2FC274", accent: "#FF8A3D",
  body: "paper", size: 0.6,
  glass: { front: ["note"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="note">
    <path class="sh" d="M16.6 4 H40.4 A3.6 3.6 0 0 1 44 7.6 V19.4 A3.6 3.6 0 0 1 40.4 23 H16.6 A3.6 3.6 0 0 1 13 19.4 V7.6 A3.6 3.6 0 0 1 16.6 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M16.6 4 H40.4 A3.6 3.6 0 0 1 44 7.6 V19.4 A3.6 3.6 0 0 1 40.4 23 H16.6 A3.6 3.6 0 0 1 13 19.4 V7.6 A3.6 3.6 0 0 1 16.6 4 Z" fill="#2FC274"/>
    <path d="M32 9.6 L25 17.4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="25.4" cy="10.4" r="2" fill="#fff"/>
    <circle cx="31.6" cy="16.6" r="2" fill="#fff"/>
    </g>
    <g data-part="hand">
    <path class="sh" d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z" fill="#FF8A3D"/>
    <path class="sh" d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="note">
    <path class="gap" d="M16.6 4 H40.4 A3.6 3.6 0 0 1 44 7.6 V19.4 A3.6 3.6 0 0 1 40.4 23 H16.6 A3.6 3.6 0 0 1 13 19.4 V7.6 A3.6 3.6 0 0 1 16.6 4 Z"/>
    <path d="M16.6 4 H40.4 A3.6 3.6 0 0 1 44 7.6 V19.4 A3.6 3.6 0 0 1 40.4 23 H16.6 A3.6 3.6 0 0 1 13 19.4 V7.6 A3.6 3.6 0 0 1 16.6 4 Z"/>
    <path class="ko" d="M31.92 9.53 Q30.87 8.59 29.94 9.63 L24.81 15.35 Q23.87 16.39 24.92 17.33 L25.08 17.47 Q26.13 18.41 27.06 17.37 L32.19 11.65 Q33.13 10.61 32.08 9.67 Z"/>
    <circle class="ko" cx="25.4" cy="10.4" r="2"/>
    <circle class="ko" cx="31.6" cy="16.6" r="2"/>
    </g>
    <g data-part="hand">
    <path class="gap" d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z"/>
    <path d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z"/>
    <path class="gap" d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z"/>
    <path d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z"/>
    </g>`,
  line: `
    <g data-part="note">
    <path class="s" d="M16.6 4 H40.4 A3.6 3.6 0 0 1 44 7.6 V19.4 A3.6 3.6 0 0 1 40.4 23 H16.6 A3.6 3.6 0 0 1 13 19.4 V7.6 A3.6 3.6 0 0 1 16.6 4 Z"/>
    <path d="M32 9.6 L25 17.4"/>
    <circle class="dot" cx="25.4" cy="10.4" r="1.7"/>
    <circle class="dot" cx="31.6" cy="16.6" r="1.7"/>
    </g>
    <g data-part="hand">
    <path class="s ac" d="M12 30 C17 25.4 22 27 25 29 H32 A3.4 3.4 0 0 1 32 35.6 H26 L36 35.6 L41.4 31 A3.5 3.5 0 0 1 45.6 36.4 L37 43.4 A6 6 0 0 1 33 45 H12 Z"/>
    <path class="s ac" d="M5 28 H8.2 A2.4 2.4 0 0 1 10.6 30.4 V42.6 A2.4 2.4 0 0 1 8.2 45 H5 A2.4 2.4 0 0 1 2.6 42.6 V30.4 A2.4 2.4 0 0 1 5 28 Z"/>
    </g>`,
  pen: { 0: [30.8, 6.7], 4: [65, 7.4] },
  parts: { note: null, hand: null },
  motion: [
    { verb: "slide", part: "note", by: [0, 4], hold: 50, sfx: "coin" },
  ],
};
