// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rooster", label: "Rooster", group: "More animals", story: "Up with the sun", color: "#FF8A3D", accent: "#FF5263",
  body: "creature", size: 0.5,
  glass: { front: ["head"], back: ["comb"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="comb">
    <path class="sh" d="M15 13 C13 7 17 4 20 8 C21 3 27 3 27 8 C31 5 34 9 31 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15 13 C13 7 17 4 20 8 C21 3 27 3 27 8 C31 5 34 9 31 14 Z" fill="#FF5263"/>
    <path class="sh" d="M30 25 C35 25 36 32 32 34 C28 33 28 28 30 25 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M30 25 C35 25 36 32 32 34 C28 33 28 28 30 25 Z" fill="#FF5263"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M23 11 C32 11 35 17 34 25 C33 33 38 38 40 44 H8 C9 34 13 30 13 22 C13 15 17 11 23 11 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23 11 C32 11 35 17 34 25 C33 33 38 38 40 44 H8 C9 34 13 30 13 22 C13 15 17 11 23 11 Z" fill="#FF8A3D"/>
    <path class="sh" d="M33 19.2 Q33 18 34.13 18.41 L42.87 21.59 Q44 22 42.87 22.41 L34.13 25.59 Q33 26 33 24.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M33 19.2 Q33 18 34.13 18.41 L42.87 21.59 Q44 22 42.87 22.41 L34.13 25.59 Q33 26 33 24.8 Z" fill="#FF8A3D"/>
    <circle cx="26" cy="19" r="2.1" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="comb">
    <path class="gap" d="M15 13 C13 7 17 4 20 8 C21 3 27 3 27 8 C31 5 34 9 31 14 Z"/>
    <path d="M15 13 C13 7 17 4 20 8 C21 3 27 3 27 8 C31 5 34 9 31 14 Z"/>
    <path class="gap" d="M30 25 C35 25 36 32 32 34 C28 33 28 28 30 25 Z"/>
    <path d="M30 25 C35 25 36 32 32 34 C28 33 28 28 30 25 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M23 11 C32 11 35 17 34 25 C33 33 38 38 40 44 H8 C9 34 13 30 13 22 C13 15 17 11 23 11 Z"/>
    <path d="M23 11 C32 11 35 17 34 25 C33 33 38 38 40 44 H8 C9 34 13 30 13 22 C13 15 17 11 23 11 Z"/>
    <path class="gap" d="M33 19.2 Q33 18 34.13 18.41 L42.87 21.59 Q44 22 42.87 22.41 L34.13 25.59 Q33 26 33 24.8 Z"/>
    <path d="M33 19.2 Q33 18 34.13 18.41 L42.87 21.59 Q44 22 42.87 22.41 L34.13 25.59 Q33 26 33 24.8 Z"/>
    <circle class="ko" cx="26" cy="19" r="2.1"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="comb">
    <path class="s ac" d="M15 13 C13 7 17 4 20 8 C21 3 27 3 27 8 C31 5 34 9 31 14 Z"/>
    <path class="s ac" d="M30 25 C35 25 36 32 32 34 C28 33 28 28 30 25 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M23 11 C32 11 35 17 34 25 C33 33 38 38 40 44 H8 C9 34 13 30 13 22 C13 15 17 11 23 11 Z"/>
    <path class="s" d="M33 19.2 Q33 18 34.13 18.41 L42.87 21.59 Q44 22 42.87 22.41 L34.13 25.59 Q33 26 33 24.8 Z"/>
    <circle class="dot" cx="26" cy="19" r="1.78"/>
    </g>
    </g>`,
  pen: { 1: "M30.43 26.23 L31.15 28.39 Q31.58 29.69 31.22 31.01 L30.86 32.34", 2: [29, 7.4] },
  parts: { all: null, comb: "all", head: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "cluck" },
  ],
};
