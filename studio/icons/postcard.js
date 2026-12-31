// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "postcard", label: "Postcard", group: "Trips", story: "Greetings from far away", color: "#FFBE2E", accent: "#FF5263",
  body: "paper", size: 0.1,
  glass: { front: ["card"], back: [], top: ["stamp"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M7.4 9 H40.6 A4 4 0 0 1 44.6 13 V35.4 A4 4 0 0 1 40.6 39.4 H7.4 A4 4 0 0 1 3.4 35.4 V13 A4 4 0 0 1 7.4 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7.4 9 H40.6 A4 4 0 0 1 44.6 13 V35.4 A4 4 0 0 1 40.6 39.4 H7.4 A4 4 0 0 1 3.4 35.4 V13 A4 4 0 0 1 7.4 9 Z" fill="#FFBE2E"/>
    <path d="M24 14 L24 34 M9 19 L18 19 M9 25.4 L18 25.4 M9 32 L15 32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="stamp">
    <path class="sh" d="M31 14 H38.2 A1.6 1.6 0 0 1 39.8 15.6 V23.8 A1.6 1.6 0 0 1 38.2 25.4 H31 A1.6 1.6 0 0 1 29.4 23.8 V15.6 A1.6 1.6 0 0 1 31 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M31 14 H38.2 A1.6 1.6 0 0 1 39.8 15.6 V23.8 A1.6 1.6 0 0 1 38.2 25.4 H31 A1.6 1.6 0 0 1 29.4 23.8 V15.6 A1.6 1.6 0 0 1 31 14 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M7.4 9 H40.6 A4 4 0 0 1 44.6 13 V35.4 A4 4 0 0 1 40.6 39.4 H7.4 A4 4 0 0 1 3.4 35.4 V13 A4 4 0 0 1 7.4 9 Z"/>
    <path d="M7.4 9 H40.6 A4 4 0 0 1 44.6 13 V35.4 A4 4 0 0 1 40.6 39.4 H7.4 A4 4 0 0 1 3.4 35.4 V13 A4 4 0 0 1 7.4 9 Z"/>
    <path class="ko" d="M23.88 14 Q22.38 14 22.38 15.5 L22.38 32.5 Q22.38 34 23.88 34 L24.12 34 Q25.62 34 25.62 32.5 L25.62 15.5 Q25.62 14 24.12 14 Z"/>
    <path class="ko" d="M9 19.12 Q9 20.62 10.5 20.62 L16.5 20.62 Q18 20.62 18 19.12 L18 18.88 Q18 17.38 16.5 17.38 L10.5 17.38 Q9 17.38 9 18.88 Z"/>
    <path class="ko" d="M9 25.52 Q9 27.02 10.5 27.02 L16.5 27.02 Q18 27.02 18 25.52 L18 25.28 Q18 23.78 16.5 23.78 L10.5 23.78 Q9 23.78 9 25.28 Z"/>
    <path class="ko" d="M9 32.12 Q9 33.62 10.5 33.62 L13.5 33.62 Q15 33.62 15 32.12 L15 31.88 Q15 30.38 13.5 30.38 L10.5 30.38 Q9 30.38 9 31.88 Z"/>
    </g>
    <g data-part="stamp">
    <path class="gap" d="M31 14 H38.2 A1.6 1.6 0 0 1 39.8 15.6 V23.8 A1.6 1.6 0 0 1 38.2 25.4 H31 A1.6 1.6 0 0 1 29.4 23.8 V15.6 A1.6 1.6 0 0 1 31 14 Z"/>
    <path d="M31 14 H38.2 A1.6 1.6 0 0 1 39.8 15.6 V23.8 A1.6 1.6 0 0 1 38.2 25.4 H31 A1.6 1.6 0 0 1 29.4 23.8 V15.6 A1.6 1.6 0 0 1 31 14 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="card">
    <path class="s" d="M7.4 9 H40.6 A4 4 0 0 1 44.6 13 V35.4 A4 4 0 0 1 40.6 39.4 H7.4 A4 4 0 0 1 3.4 35.4 V13 A4 4 0 0 1 7.4 9 Z"/>
    <path d="M24 14 L24 34 M9 19 L18 19 M9 25.4 L18 25.4 M9 32 L15 32"/>
    </g>
    <g data-part="stamp">
    <path class="s ac" d="M31 14 H38.2 A1.6 1.6 0 0 1 39.8 15.6 V23.8 A1.6 1.6 0 0 1 38.2 25.4 H31 A1.6 1.6 0 0 1 29.4 23.8 V15.6 A1.6 1.6 0 0 1 31 14 Z"/>
    </g>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { all: null, card: "all", stamp: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "card" },
    { verb: "press", part: "stamp", depth: 2, sfx: "none", delay: 160 },
  ],
};
