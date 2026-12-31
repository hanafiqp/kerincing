// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-train", label: "Map pin train", group: "Places on the map", story: "Pin hops, train pulls in", color: "#F04A50", accent: "#2FC274", accent2: "#FFB547",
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
    <path d="M33.9 36.3 Q33.32 35.86 32.88 36.44 L32.86 36.48 Q32.42 37.06 33 37.5 L33 37.5 Q33.58 37.94 34.02 37.36 L34.04 37.31 Q34.48 36.73 33.9 36.3 Z" fill="#fff"/>
    <path d="M38.1 36.3 Q37.52 36.73 37.96 37.31 L37.98 37.36 Q38.42 37.94 39 37.5 L39 37.5 Q39.58 37.06 39.14 36.48 L39.12 36.44 Q38.68 35.86 38.1 36.3 Z" fill="#fff"/>
    <path d="M34.4 28.3 H37.6 A2 2 0 0 1 39.6 30.3 V33.9 A2 2 0 0 1 37.6 35.9 H34.4 A2 2 0 0 1 32.4 33.9 V30.3 A2 2 0 0 1 34.4 28.3 Z M34.3 29.9 Q33.7 29.9 33.7 30.5 L33.7 31.9 Q33.7 32.5 34.3 32.5 L37.7 32.5 Q38.3 32.5 38.3 31.9 L38.3 30.5 Q38.3 29.9 37.7 29.9 Z M33.65 34.2 A.65 .65 0 1 0 34.95 34.2 A.65 .65 0 1 0 33.65 34.2 Z M37.05 34.2 A.65 .65 0 1 0 38.35 34.2 A.65 .65 0 1 0 37.05 34.2 Z" fill="#fff"/>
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
    <path class="ko" d="M33.9 36.3 Q33.32 35.86 32.88 36.44 L32.86 36.48 Q32.42 37.06 33 37.5 L33 37.5 Q33.58 37.94 34.02 37.36 L34.04 37.31 Q34.48 36.73 33.9 36.3 Z"/>
    <path class="ko" d="M38.1 36.3 Q37.52 36.73 37.96 37.31 L37.98 37.36 Q38.42 37.94 39 37.5 L39 37.5 Q39.58 37.06 39.14 36.48 L39.12 36.44 Q38.68 35.86 38.1 36.3 Z"/>
    <path class="ko" d="M34.4 28.3 H37.6 A2 2 0 0 1 39.6 30.3 V33.9 A2 2 0 0 1 37.6 35.9 H34.4 A2 2 0 0 1 32.4 33.9 V30.3 A2 2 0 0 1 34.4 28.3 Z M34.3 29.9 Q33.7 29.9 33.7 30.5 L33.7 31.9 Q33.7 32.5 34.3 32.5 L37.7 32.5 Q38.3 32.5 38.3 31.9 L38.3 30.5 Q38.3 29.9 37.7 29.9 Z M33.65 34.2 A.65 .65 0 1 0 34.95 34.2 A.65 .65 0 1 0 33.65 34.2 Z M37.05 34.2 A.65 .65 0 1 0 38.35 34.2 A.65 .65 0 1 0 37.05 34.2 Z"/>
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
    <path class="s lt" d="M34.4 28.3 H37.6 A2 2 0 0 1 39.6 30.3 V33.9 A2 2 0 0 1 37.6 35.9 H34.4 A2 2 0 0 1 32.4 33.9 V30.3 A2 2 0 0 1 34.4 28.3 Z"/>
    <path class="s" d="M34.3 29.9 Q33.7 29.9 33.7 30.5 L33.7 31.9 Q33.7 32.5 34.3 32.5 L37.7 32.5 Q38.3 32.5 38.3 31.9 L38.3 30.5 Q38.3 29.9 37.7 29.9 Z"/>
    <path class="s" d="M33.65 34.2 A.65 .65 0 1 0 34.95 34.2 A.65 .65 0 1 0 33.65 34.2 Z"/>
    <path class="s" d="M37.05 34.2 A.65 .65 0 1 0 38.35 34.2 A.65 .65 0 1 0 37.05 34.2 Z"/>
    <path d="M33.9 36.3 L33 37.5 M38.1 36.3 L39 37.5"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "slide", by: [0, 2.0999999999999996], hold: 70, sfx: "train", delay: 150 },
  ],
};
