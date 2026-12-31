// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-bed", label: "Map pin bed", group: "Places on the map", story: "Pin hops, springs give", color: "#F04A50", accent: "#9B6BFF", accent2: "#FFB547",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z" fill="#FFB547"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#C02E36" transform="translate(0 1.4)"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#F04A50"/>
    <circle cx="24" cy="18" r="5" fill="#FFE3E3"/>
    <path class="hl" d="M16.5 17 A7.5 7.5 0 0 1 21 10.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#9B6BFF"/>
    <path d="M31.3 30.3 Q31.3 29.6 32 29.6 L32.2 29.6 Q32.9 29.6 32.9 30.3 L32.9 33.8 Q32.9 33.9 33 33.9 L40 33.9 Q40.7 33.9 40.7 34.6 L40.7 36.4 Q40.7 37 40.1 37 L39.8 37 Q39.2 37 39.2 36.4 L39.2 35.9 Q39.2 35.7 39 35.7 L33.1 35.7 Q32.9 35.7 32.9 35.9 L32.9 36.4 Q32.9 37 32.3 37 L31.9 37 Q31.3 37 31.3 36.4 Z" fill="#fff"/>
    <path d="M35.4 31.4 Q35.4 30.6 36.2 30.6 L37.29 30.6 Q38.6 30.6 39.6 31.45 L40.33 32.07 Q40.6 32.3 40.6 32.65 L40.6 32.8 Q40.6 33 40.4 33 L35.6 33 Q35.4 33 35.4 32.8 Z" fill="#fff"/>
    <path d="M33.25 31.8 A.95 .95 0 1 0 35.15 31.8 A.95 .95 0 1 0 33.25 31.8 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="ko" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z"/>
    <path class="ko" d="M31.3 30.3 Q31.3 29.6 32 29.6 L32.2 29.6 Q32.9 29.6 32.9 30.3 L32.9 33.8 Q32.9 33.9 33 33.9 L40 33.9 Q40.7 33.9 40.7 34.6 L40.7 36.4 Q40.7 37 40.1 37 L39.8 37 Q39.2 37 39.2 36.4 L39.2 35.9 Q39.2 35.7 39 35.7 L33.1 35.7 Q32.9 35.7 32.9 35.9 L32.9 36.4 Q32.9 37 32.3 37 L31.9 37 Q31.3 37 31.3 36.4 Z"/>
    <path class="ko" d="M35.4 31.4 Q35.4 30.6 36.2 30.6 L37.29 30.6 Q38.6 30.6 39.6 31.45 L40.33 32.07 Q40.6 32.3 40.6 32.65 L40.6 32.8 Q40.6 33 40.4 33 L35.6 33 Q35.4 33 35.4 32.8 Z"/>
    <path class="ko" d="M33.25 31.8 A.95 .95 0 1 0 35.15 31.8 A.95 .95 0 1 0 33.25 31.8 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="spot">
    <path class="s a2" d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="s lt" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="33" r="8.7"/>
    <path class="s lt" d="M31.3 30.3 Q31.3 29.6 32 29.6 L32.2 29.6 Q32.9 29.6 32.9 30.3 L32.9 33.8 Q32.9 33.9 33 33.9 L40 33.9 Q40.7 33.9 40.7 34.6 L40.7 36.4 Q40.7 37 40.1 37 L39.8 37 Q39.2 37 39.2 36.4 L39.2 35.9 Q39.2 35.7 39 35.7 L33.1 35.7 Q32.9 35.7 32.9 35.9 L32.9 36.4 Q32.9 37 32.3 37 L31.9 37 Q31.3 37 31.3 36.4 Z"/>
    <path class="s lt" d="M35.4 31.4 Q35.4 30.6 36.2 30.6 L37.29 30.6 Q38.6 30.6 39.6 31.45 L40.33 32.07 Q40.6 32.3 40.6 32.65 L40.6 32.8 Q40.6 33 40.4 33 L35.6 33 Q35.4 33 35.4 32.8 Z"/>
    <path class="s lt" d="M33.25 31.8 A.95 .95 0 1 0 35.15 31.8 A.95 .95 0 1 0 33.25 31.8 Z"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "boing", delay: 150 },
  ],
};
