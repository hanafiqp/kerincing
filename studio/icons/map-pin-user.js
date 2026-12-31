// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-user", label: "Map pin user", group: "Places on the map", story: "Pin hops, face nods", color: "#F04A50", accent: "#20C997", accent2: "#FFB547",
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
    <path class="sh" d="M27.68 41.58 V40.28 A6.24 6.24 0 0 1 33.92 34.56 H38.08 A6.24 6.24 0 0 1 44.32 40.28 V41.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.68 41.58 V40.28 A6.24 6.24 0 0 1 33.92 34.56 H38.08 A6.24 6.24 0 0 1 44.32 40.28 V41.58 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.71 28.58 A4.29 4.29 0 1 0 40.29 28.58 A4.29 4.29 0 1 0 31.71 28.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.71 28.58 A4.29 4.29 0 1 0 40.29 28.58 A4.29 4.29 0 1 0 31.71 28.58 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.68 41.58 V40.28 A6.24 6.24 0 0 1 33.92 34.56 H38.08 A6.24 6.24 0 0 1 44.32 40.28 V41.58 Z"/>
    <path d="M27.68 41.58 V40.28 A6.24 6.24 0 0 1 33.92 34.56 H38.08 A6.24 6.24 0 0 1 44.32 40.28 V41.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.71 28.58 A4.29 4.29 0 1 0 40.29 28.58 A4.29 4.29 0 1 0 31.71 28.58 Z"/>
    <path d="M31.71 28.58 A4.29 4.29 0 1 0 40.29 28.58 A4.29 4.29 0 1 0 31.71 28.58 Z"/>
    </g>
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
    <path class="s ac" d="M27.68 41.58 V40.28 A6.24 6.24 0 0 1 33.92 34.56 H38.08 A6.24 6.24 0 0 1 44.32 40.28 V41.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.71 28.58 A4.29 4.29 0 1 0 40.29 28.58 A4.29 4.29 0 1 0 31.71 28.58 Z"/>
    </g>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { verb: "ring", part: "face", pivot: [36, 33], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
