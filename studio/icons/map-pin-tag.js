// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-tag", label: "Map pin tag", group: "Places on the map", story: "Pin hops, tag swings", color: "#F04A50", accent: "#2FC274", accent2: "#FFB547",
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
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#2FC274"/>
    <path d="M31.7 30 Q31.7 28.7 33 28.7 L35.5 28.7 Q36.1 28.7 36.52 29.12 L39.79 32.39 Q40.5 33.1 39.79 33.81 L36.81 36.79 Q36.1 37.5 35.39 36.79 L32.12 33.52 Q31.7 33.1 31.7 32.5 Z M32.9 30.9 A1 1 0 1 0 34.9 30.9 A1 1 0 1 0 32.9 30.9 Z" fill="#fff"/>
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
    <path class="ko" d="M31.7 30 Q31.7 28.7 33 28.7 L35.5 28.7 Q36.1 28.7 36.52 29.12 L39.79 32.39 Q40.5 33.1 39.79 33.81 L36.81 36.79 Q36.1 37.5 35.39 36.79 L32.12 33.52 Q31.7 33.1 31.7 32.5 Z M32.9 30.9 A1 1 0 1 0 34.9 30.9 A1 1 0 1 0 32.9 30.9 Z"/>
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
    <path class="s lt" d="M31.7 30 Q31.7 28.7 33 28.7 L35.5 28.7 Q36.1 28.7 36.52 29.12 L39.79 32.39 Q40.5 33.1 39.79 33.81 L36.81 36.79 Q36.1 37.5 35.39 36.79 L32.12 33.52 Q31.7 33.1 31.7 32.5 Z"/>
    <path class="s" d="M32.9 30.9 A1 1 0 1 0 34.9 30.9 A1 1 0 1 0 32.9 30.9 Z"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "ring", pivot: [36, 33], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150 },
  ],
};
