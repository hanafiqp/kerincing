// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-schema", label: "Database schema", group: "Data at work", story: "Every field has a place", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["one", "two"], back: ["wire"], top: ["oneTop", "twoTop"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wire">
    <path class="sh" d="M17 13.2 Q17 15 18.8 15 L20 15 Q23 15 23 18 L23 32 Q23 35 26 35 L30.2 35 Q32 35 32 33.2 L32 32.8 Q32 31 30.2 31 L29.5 31 Q27 31 27 28.5 L27 14 Q27 11 24 11 L18.8 11 Q17 11 17 12.8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M17 13.2 Q17 15 18.8 15 L20 15 Q23 15 23 18 L23 32 Q23 35 26 35 L30.2 35 Q32 35 32 33.2 L32 32.8 Q32 31 30.2 31 L29.5 31 Q27 31 27 28.5 L27 14 Q27 11 24 11 L18.8 11 Q17 11 17 12.8 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="one">
    <path class="sh" d="M7 4 H17 A4 4 0 0 1 21 8 V25 A4 4 0 0 1 17 29 H7 A4 4 0 0 1 3 25 V8 A4 4 0 0 1 7 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7 4 H17 A4 4 0 0 1 21 8 V25 A4 4 0 0 1 17 29 H7 A4 4 0 0 1 3 25 V8 A4 4 0 0 1 7 4 Z" fill="#4A90FF"/>
    <path d="M8 17 L16 17 M8 23 L13 23" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="oneTop">
    <path class="sh" d="M6.4 4 H17.6 A3.4 3.4 0 0 1 21 7.4 V9.2 A3.4 3.4 0 0 1 17.6 12.6 H6.4 A3.4 3.4 0 0 1 3 9.2 V7.4 A3.4 3.4 0 0 1 6.4 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6.4 4 H17.6 A3.4 3.4 0 0 1 21 7.4 V9.2 A3.4 3.4 0 0 1 17.6 12.6 H6.4 A3.4 3.4 0 0 1 3 9.2 V7.4 A3.4 3.4 0 0 1 6.4 4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="two">
    <path class="sh" d="M31 18 H41 A4 4 0 0 1 45 22 V40 A4 4 0 0 1 41 44 H31 A4 4 0 0 1 27 40 V22 A4 4 0 0 1 31 18 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M31 18 H41 A4 4 0 0 1 45 22 V40 A4 4 0 0 1 41 44 H31 A4 4 0 0 1 27 40 V22 A4 4 0 0 1 31 18 Z" fill="#4A90FF"/>
    <path d="M32 31.6 L40 31.6 M32 37.8 L37 37.8" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="twoTop">
    <path class="sh" d="M30.4 18 H41.6 A3.4 3.4 0 0 1 45 21.4 V23.2 A3.4 3.4 0 0 1 41.6 26.6 H30.4 A3.4 3.4 0 0 1 27 23.2 V21.4 A3.4 3.4 0 0 1 30.4 18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M30.4 18 H41.6 A3.4 3.4 0 0 1 45 21.4 V23.2 A3.4 3.4 0 0 1 41.6 26.6 H30.4 A3.4 3.4 0 0 1 27 23.2 V21.4 A3.4 3.4 0 0 1 30.4 18 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wire">
    <path class="gap" d="M17 13.2 Q17 15 18.8 15 L20 15 Q23 15 23 18 L23 32 Q23 35 26 35 L30.2 35 Q32 35 32 33.2 L32 32.8 Q32 31 30.2 31 L29.5 31 Q27 31 27 28.5 L27 14 Q27 11 24 11 L18.8 11 Q17 11 17 12.8 Z"/>
    <path d="M17 13.2 Q17 15 18.8 15 L20 15 Q23 15 23 18 L23 32 Q23 35 26 35 L30.2 35 Q32 35 32 33.2 L32 32.8 Q32 31 30.2 31 L29.5 31 Q27 31 27 28.5 L27 14 Q27 11 24 11 L18.8 11 Q17 11 17 12.8 Z"/>
    </g>
    <g data-part="one">
    <path class="gap" d="M7 4 H17 A4 4 0 0 1 21 8 V25 A4 4 0 0 1 17 29 H7 A4 4 0 0 1 3 25 V8 A4 4 0 0 1 7 4 Z"/>
    <path d="M7 4 H17 A4 4 0 0 1 21 8 V25 A4 4 0 0 1 17 29 H7 A4 4 0 0 1 3 25 V8 A4 4 0 0 1 7 4 Z"/>
    <path class="ko" d="M8 17.14 Q8 18.84 9.7 18.84 L14.3 18.84 Q16 18.84 16 17.14 L16 16.86 Q16 15.16 14.3 15.16 L9.7 15.16 Q8 15.16 8 16.86 Z"/>
    <path class="ko" d="M8 23.14 Q8 24.84 9.7 24.84 L11.3 24.84 Q13 24.84 13 23.14 L13 22.86 Q13 21.16 11.3 21.16 L9.7 21.16 Q8 21.16 8 22.86 Z"/>
    </g>
    <g data-part="oneTop">
    <path class="gap" d="M6.4 4 H17.6 A3.4 3.4 0 0 1 21 7.4 V9.2 A3.4 3.4 0 0 1 17.6 12.6 H6.4 A3.4 3.4 0 0 1 3 9.2 V7.4 A3.4 3.4 0 0 1 6.4 4 Z"/>
    <path d="M6.4 4 H17.6 A3.4 3.4 0 0 1 21 7.4 V9.2 A3.4 3.4 0 0 1 17.6 12.6 H6.4 A3.4 3.4 0 0 1 3 9.2 V7.4 A3.4 3.4 0 0 1 6.4 4 Z"/>
    </g>
    <g data-part="two">
    <path class="gap" d="M31 18 H41 A4 4 0 0 1 45 22 V40 A4 4 0 0 1 41 44 H31 A4 4 0 0 1 27 40 V22 A4 4 0 0 1 31 18 Z"/>
    <path d="M31 18 H41 A4 4 0 0 1 45 22 V40 A4 4 0 0 1 41 44 H31 A4 4 0 0 1 27 40 V22 A4 4 0 0 1 31 18 Z"/>
    <path class="ko" d="M32 31.74 Q32 33.44 33.7 33.44 L38.3 33.44 Q40 33.44 40 31.74 L40 31.46 Q40 29.76 38.3 29.76 L33.7 29.76 Q32 29.76 32 31.46 Z"/>
    <path class="ko" d="M32 37.94 Q32 39.64 33.7 39.64 L35.3 39.64 Q37 39.64 37 37.94 L37 37.66 Q37 35.96 35.3 35.96 L33.7 35.96 Q32 35.96 32 37.66 Z"/>
    </g>
    <g data-part="twoTop">
    <path class="gap" d="M30.4 18 H41.6 A3.4 3.4 0 0 1 45 21.4 V23.2 A3.4 3.4 0 0 1 41.6 26.6 H30.4 A3.4 3.4 0 0 1 27 23.2 V21.4 A3.4 3.4 0 0 1 30.4 18 Z"/>
    <path d="M30.4 18 H41.6 A3.4 3.4 0 0 1 45 21.4 V23.2 A3.4 3.4 0 0 1 41.6 26.6 H30.4 A3.4 3.4 0 0 1 27 23.2 V21.4 A3.4 3.4 0 0 1 30.4 18 Z"/>
    </g>`,
  line: `
    <g data-part="wire">
    <path class="s ac" d="M17 13.2 Q17 15 18.8 15 L20 15 Q23 15 23 18 L23 32 Q23 35 26 35 L30.2 35 Q32 35 32 33.2 L32 32.8 Q32 31 30.2 31 L29.5 31 Q27 31 27 28.5 L27 14 Q27 11 24 11 L18.8 11 Q17 11 17 12.8 Z"/>
    </g>
    <g data-part="one">
    <path class="s" d="M7 4 H17 A4 4 0 0 1 21 8 V25 A4 4 0 0 1 17 29 H7 A4 4 0 0 1 3 25 V8 A4 4 0 0 1 7 4 Z"/>
    <path d="M8 17 L16 17 M8 23 L13 23"/>
    </g>
    <g data-part="oneTop">
    <path class="s ac" d="M6.4 4 H17.6 A3.4 3.4 0 0 1 21 7.4 V9.2 A3.4 3.4 0 0 1 17.6 12.6 H6.4 A3.4 3.4 0 0 1 3 9.2 V7.4 A3.4 3.4 0 0 1 6.4 4 Z"/>
    </g>
    <g data-part="two">
    <path class="s" d="M31 18 H41 A4 4 0 0 1 45 22 V40 A4 4 0 0 1 41 44 H31 A4 4 0 0 1 27 40 V22 A4 4 0 0 1 31 18 Z"/>
    <path d="M32 31.6 L40 31.6 M32 37.8 L37 37.8"/>
    </g>
    <g data-part="twoTop">
    <path class="s ac" d="M30.4 18 H41.6 A3.4 3.4 0 0 1 45 21.4 V23.2 A3.4 3.4 0 0 1 41.6 26.6 H30.4 A3.4 3.4 0 0 1 27 23.2 V21.4 A3.4 3.4 0 0 1 30.4 18 Z"/>
    </g>`,
  pen: { 0: "M17 13 L21 13 Q25 13 25 17 L25 29.5 Q25 33 28.5 33 L32 33", 1: [26.6, 6.2], 4: [26, 6.2] },
  parts: { wire: null, one: null, oneTop: null, two: null, twoTop: null },
  motion: [
    { verb: "slide", part: "oneTop", by: [0, -2], hold: 50, sfx: "latch" },
    { verb: "slide", part: "twoTop", by: [0, -2], hold: 50, sfx: "none", delay: 130 },
  ],
};
