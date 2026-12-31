// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-coffee", label: "Map pin coffee", group: "Places on the map", story: "Pin hops, cup steams", color: "#F04A50", accent: "#C98A3A", accent2: "#FFB547",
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
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#996b37" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#C98A3A"/>
    <path d="M38.4 32.47 Q38.4 33 38.92 33 L38.92 33 Q39.45 33 39.41 33.52 L39.4 33.67 Q39.35 34.3 38.72 34.41 L38.72 34.41 Q38.09 34.51 38.19 35.14 L38.2 35.2 Q38.31 35.89 39 35.77 L39.86 35.63 Q40.65 35.5 40.71 34.7 L40.89 32.4 Q40.95 31.6 40.15 31.6 L39.1 31.6 Q38.4 31.6 38.4 32.3 Z" fill="#fff"/>
    <path d="M33.65 28.5 Q33 28.5 33 29.15 L33 29.15 Q33 29.8 33.65 29.8 L33.75 29.8 Q34.4 29.8 34.4 29.15 L34.4 29.15 Q34.4 28.5 33.75 28.5 Z" fill="#fff"/>
    <path d="M36.45 28.5 Q35.8 28.5 35.8 29.15 L35.8 29.15 Q35.8 29.8 36.45 29.8 L36.55 29.8 Q37.2 29.8 37.2 29.15 L37.2 29.15 Q37.2 28.5 36.55 28.5 Z" fill="#fff"/>
    <path d="M31.83 31.8 Q31.8 31.3 32.3 31.3 L37.9 31.3 Q38.4 31.3 38.37 31.8 L38.2 35.3 Q38.1 37.2 36.2 37.2 L34 37.2 Q32.1 37.2 32 35.3 Z" fill="#fff"/>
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
    <path class="ko" d="M38.4 32.47 Q38.4 33 38.92 33 L38.92 33 Q39.45 33 39.41 33.52 L39.4 33.67 Q39.35 34.3 38.72 34.41 L38.72 34.41 Q38.09 34.51 38.19 35.14 L38.2 35.2 Q38.31 35.89 39 35.77 L39.86 35.63 Q40.65 35.5 40.71 34.7 L40.89 32.4 Q40.95 31.6 40.15 31.6 L39.1 31.6 Q38.4 31.6 38.4 32.3 Z"/>
    <path class="ko" d="M33.65 28.5 Q33 28.5 33 29.15 L33 29.15 Q33 29.8 33.65 29.8 L33.75 29.8 Q34.4 29.8 34.4 29.15 L34.4 29.15 Q34.4 28.5 33.75 28.5 Z"/>
    <path class="ko" d="M36.45 28.5 Q35.8 28.5 35.8 29.15 L35.8 29.15 Q35.8 29.8 36.45 29.8 L36.55 29.8 Q37.2 29.8 37.2 29.15 L37.2 29.15 Q37.2 28.5 36.55 28.5 Z"/>
    <path class="ko" d="M31.83 31.8 Q31.8 31.3 32.3 31.3 L37.9 31.3 Q38.4 31.3 38.37 31.8 L38.2 35.3 Q38.1 37.2 36.2 37.2 L34 37.2 Q32.1 37.2 32 35.3 Z"/>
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
    <path class="s lt" d="M31.83 31.8 Q31.8 31.3 32.3 31.3 L37.9 31.3 Q38.4 31.3 38.37 31.8 L38.2 35.3 Q38.1 37.2 36.2 37.2 L34 37.2 Q32.1 37.2 32 35.3 Z"/>
    <path d="M38.4 32.3 L40.2 32.3 L40 34.9 L38.2 35.2 M33.7 28.5 L33.7 29.8 M36.5 28.5 L36.5 29.8"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "ring", pivot: [36, 33], amp: 8, cycles: 2, tone: "none", sfx: "sizzle", delay: 150 },
  ],
};
