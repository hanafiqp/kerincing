// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-cart", label: "Map pin cart", group: "Places on the map", story: "Pin hops, cart rolls", color: "#F04A50", accent: "#3F9BFF", accent2: "#FFB547",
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
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#3F9BFF"/>
    <path d="M31.44 29.1 A.61 .61 0 0 1 32.05 28.49 H32.85 A.94 .94 0 0 1 33.74 29.15 L33.98 29.95 H39.76 A.8 .8 0 0 1 40.54 30.93 L39.85 33.7 A1.17 1.17 0 0 1 38.7 34.6 H35.06 A1.17 1.17 0 0 1 33.93 33.75 L32.8 29.71 H32.05 A.61 .61 0 0 1 31.44 29.1 Z" fill="#fff"/>
    <path d="M34.05 36.5 A1.05 1.05 0 1 0 36.15 36.5 A1.05 1.05 0 1 0 34.05 36.5 Z" fill="#fff"/>
    <path d="M37.55 36.5 A1.05 1.05 0 1 0 39.65 36.5 A1.05 1.05 0 1 0 37.55 36.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.44 29.1 A.61 .61 0 0 1 32.05 28.49 H32.85 A.94 .94 0 0 1 33.74 29.15 L33.98 29.95 H39.76 A.8 .8 0 0 1 40.54 30.93 L39.85 33.7 A1.17 1.17 0 0 1 38.7 34.6 H35.06 A1.17 1.17 0 0 1 33.93 33.75 L32.8 29.71 H32.05 A.61 .61 0 0 1 31.44 29.1 Z"/>
    <path class="ko" d="M34.05 36.5 A1.05 1.05 0 1 0 36.15 36.5 A1.05 1.05 0 1 0 34.05 36.5 Z"/>
    <path class="ko" d="M37.55 36.5 A1.05 1.05 0 1 0 39.65 36.5 A1.05 1.05 0 1 0 37.55 36.5 Z"/>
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
    <path class="s lt" d="M31.44 29.1 A.61 .61 0 0 1 32.05 28.49 H32.85 A.94 .94 0 0 1 33.74 29.15 L33.98 29.95 H39.76 A.8 .8 0 0 1 40.54 30.93 L39.85 33.7 A1.17 1.17 0 0 1 38.7 34.6 H35.06 A1.17 1.17 0 0 1 33.93 33.75 L32.8 29.71 H32.05 A.61 .61 0 0 1 31.44 29.1 Z"/>
    <path class="s lt" d="M34.05 36.5 A1.05 1.05 0 1 0 36.15 36.5 A1.05 1.05 0 1 0 34.05 36.5 Z"/>
    <path class="s lt" d="M37.55 36.5 A1.05 1.05 0 1 0 39.65 36.5 A1.05 1.05 0 1 0 37.55 36.5 Z"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "slide", by: [3, 0], hold: 70, sfx: "rattle", delay: 150 },
  ],
};
