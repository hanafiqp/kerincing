// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "inbox-tray-user", label: "Inbox tray user", group: "Desk & paper actions", story: "Tray fills, face nods", color: "#F783AC", accent: "#20C997", accent2: "#E64980",
  body: "paper", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z" fill="#C2255C" transform="translate(0 0)"/>
    <path d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z" fill="#E64980"/>
    <g data-part="letter">
    <rect x="12.5" y="14" width="23" height="23" rx="2" fill="#FFF0F5"/>
    <path d="M14 16 L24 23.5 L34 16" fill="none" stroke="#D6336C" stroke-opacity=".45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path class="sh" d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z" fill="#D6336C" transform="translate(0 1.5)"/>
    <path d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z" fill="#F783AC"/>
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
    <path class="t2" d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z"/>
    <g data-part="letter">
    <rect class="gap" x="12.5" y="14" width="23" height="23" rx="2"/>
    <rect x="12.5" y="14" width="23" height="23" rx="2"/>
    <path class="ko" d="M15 16 H33 L24 22.8 Z"/>
    </g>
    <path class="gap" d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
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
    <path class="s a2" d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z"/>
    <g data-part="letter">
    <rect class="s lt" x="12.5" y="14" width="23" height="23" rx="2"/>
    <path d="M14 16 L24 23.5 L34 16"/>
    </g>
    <path class="s" d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 1: [6.8, 6.4], 3: [17.6, 7.4] },
  parts: { base: null, letter: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
