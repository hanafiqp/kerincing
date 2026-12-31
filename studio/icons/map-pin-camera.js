// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-camera", label: "Map pin camera", group: "Places on the map", story: "Pin hops, shutter snaps", color: "#F04A50", accent: "#9B6BFF", accent2: "#FFB547",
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
    <path d="M31.4 31.45 Q31.4 30.4 32.45 30.4 L33.1 30.4 Q33.5 30.4 33.72 30.06 L34.08 29.5 Q34.4 29 35 29 L37 29 Q37.6 29 37.92 29.5 L38.28 30.06 Q38.5 30.4 38.9 30.4 L39.55 30.4 Q40.6 30.4 40.6 31.45 L40.6 35.5 Q40.6 36.7 39.4 36.7 L32.6 36.7 Q31.4 36.7 31.4 35.5 Z M34.25 33.5 A1.75 1.75 0 1 0 37.75 33.5 A1.75 1.75 0 1 0 34.25 33.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.4 31.45 Q31.4 30.4 32.45 30.4 L33.1 30.4 Q33.5 30.4 33.72 30.06 L34.08 29.5 Q34.4 29 35 29 L37 29 Q37.6 29 37.92 29.5 L38.28 30.06 Q38.5 30.4 38.9 30.4 L39.55 30.4 Q40.6 30.4 40.6 31.45 L40.6 35.5 Q40.6 36.7 39.4 36.7 L32.6 36.7 Q31.4 36.7 31.4 35.5 Z M34.25 33.5 A1.75 1.75 0 1 0 37.75 33.5 A1.75 1.75 0 1 0 34.25 33.5 Z"/>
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
    <path class="s lt" d="M31.4 31.45 Q31.4 30.4 32.45 30.4 L33.1 30.4 Q33.5 30.4 33.72 30.06 L34.08 29.5 Q34.4 29 35 29 L37 29 Q37.6 29 37.92 29.5 L38.28 30.06 Q38.5 30.4 38.9 30.4 L39.55 30.4 Q40.6 30.4 40.6 31.45 L40.6 35.5 Q40.6 36.7 39.4 36.7 L32.6 36.7 Q31.4 36.7 31.4 35.5 Z"/>
    <path class="s" d="M34.25 33.5 A1.75 1.75 0 1 0 37.75 33.5 A1.75 1.75 0 1 0 34.25 33.5 Z"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "shutter", delay: 150 },
  ],
};
