// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-bus", label: "Map pin bus", group: "Places on the map", story: "Pin hops, bus stops", color: "#F04A50", accent: "#FFC83D", accent2: "#FFB547",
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
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#FFC83D"/>
    <path d="M31.7 29.9 Q31.7 28.6 33 28.6 L39 28.6 Q40.3 28.6 40.3 29.9 L40.3 35.55 Q40.3 36 39.85 36 L39.6 36 Q39.4 36 39.4 36.2 L39.4 36.9 Q39.4 37.4 38.9 37.4 L38.2 37.4 Q37.7 37.4 37.7 36.9 L37.7 36.2 Q37.7 36 37.5 36 L34.5 36 Q34.3 36 34.3 36.2 L34.3 36.9 Q34.3 37.4 33.8 37.4 L33.1 37.4 Q32.6 37.4 32.6 36.9 L32.6 36.2 Q32.6 36 32.4 36 L32.15 36 Q31.7 36 31.7 35.55 Z M33.8 30 Q33.1 30 33.1 30.7 L33.1 32.3 Q33.1 33 33.8 33 L38.2 33 Q38.9 33 38.9 32.3 L38.9 30.7 Q38.9 30 38.2 30 Z" fill="#fff"/>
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
    <path class="ko" d="M31.7 29.9 Q31.7 28.6 33 28.6 L39 28.6 Q40.3 28.6 40.3 29.9 L40.3 35.55 Q40.3 36 39.85 36 L39.6 36 Q39.4 36 39.4 36.2 L39.4 36.9 Q39.4 37.4 38.9 37.4 L38.2 37.4 Q37.7 37.4 37.7 36.9 L37.7 36.2 Q37.7 36 37.5 36 L34.5 36 Q34.3 36 34.3 36.2 L34.3 36.9 Q34.3 37.4 33.8 37.4 L33.1 37.4 Q32.6 37.4 32.6 36.9 L32.6 36.2 Q32.6 36 32.4 36 L32.15 36 Q31.7 36 31.7 35.55 Z M33.8 30 Q33.1 30 33.1 30.7 L33.1 32.3 Q33.1 33 33.8 33 L38.2 33 Q38.9 33 38.9 32.3 L38.9 30.7 Q38.9 30 38.2 30 Z"/>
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
    <path class="s lt" d="M31.7 29.9 Q31.7 28.6 33 28.6 L39 28.6 Q40.3 28.6 40.3 29.9 L40.3 35.55 Q40.3 36 39.85 36 L39.6 36 Q39.4 36 39.4 36.2 L39.4 36.9 Q39.4 37.4 38.9 37.4 L38.2 37.4 Q37.7 37.4 37.7 36.9 L37.7 36.2 Q37.7 36 37.5 36 L34.5 36 Q34.3 36 34.3 36.2 L34.3 36.9 Q34.3 37.4 33.8 37.4 L33.1 37.4 Q32.6 37.4 32.6 36.9 L32.6 36.2 Q32.6 36 32.4 36 L32.15 36 Q31.7 36 31.7 35.55 Z"/>
    <path class="s" d="M33.8 30 Q33.1 30 33.1 30.7 L33.1 32.3 Q33.1 33 33.8 33 L38.2 33 Q38.9 33 38.9 32.3 L38.9 30.7 Q38.9 30 38.2 30 Z"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "slide", by: [-2.8, 0], hold: 70, sfx: "horn", delay: 150 },
  ],
};
