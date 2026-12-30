// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shrimp", label: "Shrimp", group: "Food", story: "Curls up", color: "#FF7A5C", accent: "#FF8A3D",
  body: "creature", size: 0.2,
  glass: { front: ["body"], back: ["tail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tail">
    <path class="sh" d="M16 36 L5.4 33 A1.7 1.7 0 0 0 4 35.6 L7 39.6 L4.4 43 A1.6 1.6 0 0 0 6 45.4 L17.4 43 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M16 36 L5.4 33 A1.7 1.7 0 0 0 4 35.6 L7 39.6 L4.4 43 A1.6 1.6 0 0 0 6 45.4 L17.4 43 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M14 5 C30 3 42.4 11.6 42.4 24.6 C42.4 36 33 44 19 44 L15.4 35.6 C24 35.4 29.4 31.4 29.4 25 C29.4 19.6 25 17.4 14 17.4 A6.2 6.2 0 0 1 14 5 Z" fill="#c15f51" transform="translate(0 1.6)"/>
    <path d="M14 5 C30 3 42.4 11.6 42.4 24.6 C42.4 36 33 44 19 44 L15.4 35.6 C24 35.4 29.4 31.4 29.4 25 C29.4 19.6 25 17.4 14 17.4 A6.2 6.2 0 0 1 14 5 Z" fill="#FF7A5C"/>
    <path d="M31 18.6 L38 13.4 M32 27 L40.4 29 M27.4 33.4 L32.6 39" fill="none" stroke="#c15f51" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16.6" cy="11.2" r="1.9" fill="#c15f51"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tail">
    <path class="gap" d="M16 36 L5.4 33 A1.7 1.7 0 0 0 4 35.6 L7 39.6 L4.4 43 A1.6 1.6 0 0 0 6 45.4 L17.4 43 Z"/>
    <path d="M16 36 L5.4 33 A1.7 1.7 0 0 0 4 35.6 L7 39.6 L4.4 43 A1.6 1.6 0 0 0 6 45.4 L17.4 43 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M14 5 C30 3 42.4 11.6 42.4 24.6 C42.4 36 33 44 19 44 L15.4 35.6 C24 35.4 29.4 31.4 29.4 25 C29.4 19.6 25 17.4 14 17.4 A6.2 6.2 0 0 1 14 5 Z"/>
    <path d="M14 5 C30 3 42.4 11.6 42.4 24.6 C42.4 36 33 44 19 44 L15.4 35.6 C24 35.4 29.4 31.4 29.4 25 C29.4 19.6 25 17.4 14 17.4 A6.2 6.2 0 0 1 14 5 Z"/>
    <path class="ko" d="M31.06 18.68 Q31.84 19.73 32.88 18.95 L37.79 15.3 Q38.84 14.53 38.06 13.48 L37.94 13.32 Q37.16 12.27 36.12 13.05 L31.21 16.7 Q30.16 17.47 30.94 18.52 Z"/>
    <path class="ko" d="M31.98 27.1 Q31.67 28.37 32.94 28.67 L38.81 30.06 Q40.07 30.37 40.38 29.1 L40.42 28.9 Q40.73 27.63 39.46 27.33 L33.59 25.94 Q32.33 25.63 32.02 26.9 Z"/>
    <path class="ko" d="M27.32 33.47 Q26.37 34.36 27.26 35.31 L30.69 39 Q31.57 39.96 32.52 39.07 L32.68 38.93 Q33.63 38.04 32.74 37.09 L29.31 33.4 Q28.43 32.44 27.48 33.33 Z"/>
    <circle class="ko" cx="16.6" cy="11.2" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tail">
    <path class="s ac" d="M16 36 L5.4 33 A1.7 1.7 0 0 0 4 35.6 L7 39.6 L4.4 43 A1.6 1.6 0 0 0 6 45.4 L17.4 43 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M14 5 C30 3 42.4 11.6 42.4 24.6 C42.4 36 33 44 19 44 L15.4 35.6 C24 35.4 29.4 31.4 29.4 25 C29.4 19.6 25 17.4 14 17.4 A6.2 6.2 0 0 1 14 5 Z"/>
    <path d="M31 18.6 L38 13.4 M32 27 L40.4 29 M27.4 33.4 L32.6 39"/>
    <circle class="dot" cx="16.6" cy="11.2" r="1.61"/>
    </g>
    </g>`,
  pen: { 1: [11.6, 7.4] },
  parts: { all: null, tail: "all", body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [18, 40], amp: 11, cycles: 2, tone: "none", sfx: "squish" },
  ],
};
