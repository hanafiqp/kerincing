// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "seahorse", label: "Seahorse", group: "Play & wonders", story: "Holds on with its tail", color: "#FF8A3D", accent: "#FFBE2E",
  body: "creature", size: 0.2,
  glass: { front: ["body"], back: ["fin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="fin">
    <path class="sh" d="M33 21 C40 20 43 24 42 30 C37 31 33 29 31 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M33 21 C40 20 43 24 42 30 C37 31 33 29 31 27 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M7 13 L18 10 C19 5 25 2 30 5 C35 8 36 13 34 18 C38 26 35 33 30 36 C32 39 30 45 24 45 C19 45 17 41 19 38 L23 39.4 C22 41 25 42 26 40 C27 37 20 36 19 30 C18 25 21 23 21 19 L8 17.4 A2.4 2.4 0 0 1 7 13 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 13 L18 10 C19 5 25 2 30 5 C35 8 36 13 34 18 C38 26 35 33 30 36 C32 39 30 45 24 45 C19 45 17 41 19 38 L23 39.4 C22 41 25 42 26 40 C27 37 20 36 19 30 C18 25 21 23 21 19 L8 17.4 A2.4 2.4 0 0 1 7 13 Z" fill="#FF8A3D"/>
    <path d="M24 25 L29 26 M24 31 L28 31" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="26" cy="11" r="2" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="fin">
    <path class="gap" d="M33 21 C40 20 43 24 42 30 C37 31 33 29 31 27 Z"/>
    <path d="M33 21 C40 20 43 24 42 30 C37 31 33 29 31 27 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M7 13 L18 10 C19 5 25 2 30 5 C35 8 36 13 34 18 C38 26 35 33 30 36 C32 39 30 45 24 45 C19 45 17 41 19 38 L23 39.4 C22 41 25 42 26 40 C27 37 20 36 19 30 C18 25 21 23 21 19 L8 17.4 A2.4 2.4 0 0 1 7 13 Z"/>
    <path d="M7 13 L18 10 C19 5 25 2 30 5 C35 8 36 13 34 18 C38 26 35 33 30 36 C32 39 30 45 24 45 C19 45 17 41 19 38 L23 39.4 C22 41 25 42 26 40 C27 37 20 36 19 30 C18 25 21 23 21 19 L8 17.4 A2.4 2.4 0 0 1 7 13 Z"/>
    <path class="ko" d="M23.98 25.11 Q23.7 26.48 25.08 26.76 L27.33 27.21 Q28.7 27.48 28.98 26.11 L29.02 25.89 Q29.3 24.52 27.92 24.24 L25.67 23.79 Q24.3 23.52 24.02 24.89 Z"/>
    <path class="ko" d="M24 31.11 Q24 32.51 25.4 32.51 L26.6 32.51 Q28 32.51 28 31.11 L28 30.89 Q28 29.49 26.6 29.49 L25.4 29.49 Q24 29.49 24 30.89 Z"/>
    <circle class="ko" cx="26" cy="11" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="fin">
    <path class="s ac" d="M33 21 C40 20 43 24 42 30 C37 31 33 29 31 27 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M7 13 L18 10 C19 5 25 2 30 5 C35 8 36 13 34 18 C38 26 35 33 30 36 C32 39 30 45 24 45 C19 45 17 41 19 38 L23 39.4 C22 41 25 42 26 40 C27 37 20 36 19 30 C18 25 21 23 21 19 L8 17.4 A2.4 2.4 0 0 1 7 13 Z"/>
    <path d="M24 25 L29 26 M24 31 L28 31"/>
    <circle class="dot" cx="26" cy="11" r="1.7"/>
    </g>
    </g>`,
  pen: { 1: [29.6, 7.4] },
  parts: { all: null, fin: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "bubble" },
  ],
};
