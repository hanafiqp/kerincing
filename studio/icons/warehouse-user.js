// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "warehouse-user", label: "Warehouse user", group: "Building actions", story: "Shutter moves, face nods", color: "#7C8DB5", accent: "#20C997", accent2: "#FF8A3D",
  body: "metal", size: 7,
  glass: { front: ["mark"], back: ["base"], top: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="body">
    <path class="sh" d="M4 18 L24 6 L44 18 V44 H4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 18 L24 6 L44 18 V44 H4 Z" fill="#7C8DB5"/>
    <circle cx="24" cy="16.6" r="2.4" fill="#26315C"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z" fill="#FF8A3D"/>
    <path d="M14 31 L34 31 M14 37.4 L34 37.4" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="body">
    <path class="gap" d="M4 18 L24 6 L44 18 V44 H4 Z"/>
    <path d="M4 18 L24 6 L44 18 V44 H4 Z"/>
    <circle class="ko" cx="24" cy="16.6" r="2.4"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z"/>
    <path d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z"/>
    <path class="ko" d="M14 31.1 Q14 32.4 15.3 32.4 L32.7 32.4 Q34 32.4 34 31.1 L34 30.9 Q34 29.6 32.7 29.6 L15.3 29.6 Q14 29.6 14 30.9 Z"/>
    <path class="ko" d="M14 37.5 Q14 38.8 15.3 38.8 L32.7 38.8 Q34 38.8 34 37.5 L34 37.3 Q34 36 32.7 36 L15.3 36 Q14 36 14 37.3 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="body">
    <path class="s" d="M4 18 L24 6 L44 18 V44 H4 Z"/>
    <circle class="dot" cx="24" cy="16.6" r="2.04"/>
    </g>
    <g data-part="top">
    <path class="s a2" d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z"/>
    <path d="M14 31 L34 31 M14 37.4 L34 37.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { base: null, body: "base", top: "base", mark: null, face: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "latch", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
