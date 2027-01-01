// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "canary-release", label: "Canary release", group: "Running & uptime", story: "A little bird tries it first", color: "#FFBE2E", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["bird"], back: ["beak", "box"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bird">
    <path class="sh" d="M15 23 C9 19 8 9 17 5.4 C24 2.6 30 7 31 12 L40 20.6 C37 26 31 27 25 26.6 C21 26.4 18 25.4 15 23 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 23 C9 19 8 9 17 5.4 C24 2.6 30 7 31 12 L40 20.6 C37 26 31 27 25 26.6 C21 26.4 18 25.4 15 23 Z" fill="#FFBE2E"/>
    <circle cx="17.4" cy="11.6" r="1.9" fill="#26315C"/>
    </g>
    <g data-part="beak">
    <path class="sh" d="M12.33 10.2 Q12.4 9 11.34 9.56 L5.06 12.84 Q4 13.4 5.16 13.72 L10.84 15.28 Q12 15.6 12.07 14.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12.33 10.2 Q12.4 9 11.34 9.56 L5.06 12.84 Q4 13.4 5.16 13.72 L10.84 15.28 Q12 15.6 12.07 14.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M10 27 H38 A4 4 0 0 1 42 31 V40.6 A4 4 0 0 1 38 44.6 H10 A4 4 0 0 1 6 40.6 V31 A4 4 0 0 1 10 27 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10 27 H38 A4 4 0 0 1 42 31 V40.6 A4 4 0 0 1 38 44.6 H10 A4 4 0 0 1 6 40.6 V31 A4 4 0 0 1 10 27 Z" fill="#4A90FF"/>
    <path d="M24 28 L24 35" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bird">
    <path class="gap" d="M15 23 C9 19 8 9 17 5.4 C24 2.6 30 7 31 12 L40 20.6 C37 26 31 27 25 26.6 C21 26.4 18 25.4 15 23 Z"/>
    <path d="M15 23 C9 19 8 9 17 5.4 C24 2.6 30 7 31 12 L40 20.6 C37 26 31 27 25 26.6 C21 26.4 18 25.4 15 23 Z"/>
    <circle class="ko" cx="17.4" cy="11.6" r="1.9"/>
    </g>
    <g data-part="beak">
    <path class="gap" d="M12.33 10.2 Q12.4 9 11.34 9.56 L5.06 12.84 Q4 13.4 5.16 13.72 L10.84 15.28 Q12 15.6 12.07 14.4 Z"/>
    <path d="M12.33 10.2 Q12.4 9 11.34 9.56 L5.06 12.84 Q4 13.4 5.16 13.72 L10.84 15.28 Q12 15.6 12.07 14.4 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M10 27 H38 A4 4 0 0 1 42 31 V40.6 A4 4 0 0 1 38 44.6 H10 A4 4 0 0 1 6 40.6 V31 A4 4 0 0 1 10 27 Z"/>
    <path d="M10 27 H38 A4 4 0 0 1 42 31 V40.6 A4 4 0 0 1 38 44.6 H10 A4 4 0 0 1 6 40.6 V31 A4 4 0 0 1 10 27 Z"/>
    <path class="ko" d="M23.86 28 Q22.06 28 22.06 29.8 L22.06 33.2 Q22.06 35 23.86 35 L24.14 35 Q25.94 35 25.94 33.2 L25.94 29.8 Q25.94 28 24.14 28 Z"/>
    </g>`,
  line: `
    <g data-part="bird">
    <path class="s" d="M15 23 C9 19 8 9 17 5.4 C24 2.6 30 7 31 12 L40 20.6 C37 26 31 27 25 26.6 C21 26.4 18 25.4 15 23 Z"/>
    <circle class="dot" cx="17.4" cy="11.6" r="1.61"/>
    </g>
    <g data-part="beak">
    <path class="s ac" d="M12.33 10.2 Q12.4 9 11.34 9.56 L5.06 12.84 Q4 13.4 5.16 13.72 L10.84 15.28 Q12 15.6 12.07 14.4 Z"/>
    </g>
    <g data-part="box">
    <path class="s ac" d="M10 27 H38 A4 4 0 0 1 42 31 V40.6 A4 4 0 0 1 38 44.6 H10 A4 4 0 0 1 6 40.6 V31 A4 4 0 0 1 10 27 Z"/>
    <path d="M24 28 L24 35"/>
    </g>`,
  pen: { 0: [41.6, 6.2], 3: [33.8, 7] },
  parts: { bird: null, beak: null, box: null },
  motion: [
    { verb: "slide", part: "bird", by: [0, -3], hold: 50, sfx: "tune" },
    { verb: "slide", part: "beak", by: [0, -3], hold: 50, sfx: "none" },
  ],
};
