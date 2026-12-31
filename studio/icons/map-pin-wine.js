// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-wine", label: "Map pin wine", group: "Places on the map", story: "Pin hops, glass clinks", color: "#F04A50", accent: "#FFC83D", accent2: "#FFB547",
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
    <path d="M36 33.4 Q35.19 33.4 35.19 34.21 L35.19 36.19 Q35.19 37 36 37 L36 37 Q36.81 37 36.81 36.19 L36.81 34.21 Q36.81 33.4 36 33.4 Z" fill="#fff"/>
    <path d="M34 37.2 Q34 38.01 34.81 38.01 L37.19 38.01 Q38 38.01 38 37.2 L38 37.2 Q38 36.39 37.19 36.39 L34.81 36.39 Q34 36.39 34 37.2 Z" fill="#fff"/>
    <path d="M33.1 28.4 H38.9 C39.4 32 38.1 33.7 36 33.7 C33.9 33.7 32.6 32 33.1 28.4 Z" fill="#fff"/>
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
    <path class="ko" d="M36 33.4 Q35.19 33.4 35.19 34.21 L35.19 36.19 Q35.19 37 36 37 L36 37 Q36.81 37 36.81 36.19 L36.81 34.21 Q36.81 33.4 36 33.4 Z"/>
    <path class="ko" d="M34 37.2 Q34 38.01 34.81 38.01 L37.19 38.01 Q38 38.01 38 37.2 L38 37.2 Q38 36.39 37.19 36.39 L34.81 36.39 Q34 36.39 34 37.2 Z"/>
    <path class="ko" d="M33.1 28.4 H38.9 C39.4 32 38.1 33.7 36 33.7 C33.9 33.7 32.6 32 33.1 28.4 Z"/>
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
    <path class="s lt" d="M33.1 28.4 H38.9 C39.4 32 38.1 33.7 36 33.7 C33.9 33.7 32.6 32 33.1 28.4 Z"/>
    <path d="M36 33.4 L36 37 M34 37.2 L38 37.2"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "ring", pivot: [36, 33], amp: 11, cycles: 2, tone: "none", sfx: "clink", delay: 150 },
  ],
};
