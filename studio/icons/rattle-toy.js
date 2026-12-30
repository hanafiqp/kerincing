// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rattle-toy", label: "Rattle toy", group: "Baby", story: "Shakes", color: "#4A90FF", accent: "#FF8A3D",
  body: "plastic", size: 0.2,
  glass: { front: ["ball"], back: ["stick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stick">
    <path class="sh" d="M24.07 28.58 A2.5 2.5 0 0 1 27.93 25.42 L36.93 36.42 A2.5 2.5 0 0 1 33.07 39.58 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24.07 28.58 A2.5 2.5 0 0 1 27.93 25.42 L36.93 36.42 A2.5 2.5 0 0 1 33.07 39.58 Z" fill="#FF8A3D"/>
    <path class="sh" d="M32.4 40.4 A5 5 0 1 0 42.4 40.4 A5 5 0 1 0 32.4 40.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M32.4 40.4 A5 5 0 1 0 42.4 40.4 A5 5 0 1 0 32.4 40.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="ball">
    <path class="sh" d="M3.6 18 A15 15 0 1 0 33.6 18 A15 15 0 1 0 3.6 18 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 18 A15 15 0 1 0 33.6 18 A15 15 0 1 0 3.6 18 Z" fill="#4A90FF"/>
    <circle cx="13" cy="14" r="2.3" fill="#fff"/>
    <circle cx="23.4" cy="13" r="2.3" fill="#fff"/>
    <circle cx="18.4" cy="23.6" r="2.3" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stick">
    <path class="gap" d="M24.07 28.58 A2.5 2.5 0 0 1 27.93 25.42 L36.93 36.42 A2.5 2.5 0 0 1 33.07 39.58 Z"/>
    <path d="M24.07 28.58 A2.5 2.5 0 0 1 27.93 25.42 L36.93 36.42 A2.5 2.5 0 0 1 33.07 39.58 Z"/>
    <path class="gap" d="M32.4 40.4 A5 5 0 1 0 42.4 40.4 A5 5 0 1 0 32.4 40.4 Z"/>
    <path d="M32.4 40.4 A5 5 0 1 0 42.4 40.4 A5 5 0 1 0 32.4 40.4 Z"/>
    </g>
    <g data-part="ball">
    <path class="gap" d="M3.6 18 A15 15 0 1 0 33.6 18 A15 15 0 1 0 3.6 18 Z"/>
    <path d="M3.6 18 A15 15 0 1 0 33.6 18 A15 15 0 1 0 3.6 18 Z"/>
    <circle class="ko" cx="13" cy="14" r="2.3"/>
    <circle class="ko" cx="23.4" cy="13" r="2.3"/>
    <circle class="ko" cx="18.4" cy="23.6" r="2.3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stick">
    <path class="s ac" d="M24.07 28.58 A2.5 2.5 0 0 1 27.93 25.42 L36.93 36.42 A2.5 2.5 0 0 1 33.07 39.58 Z"/>
    <path class="s ac" d="M32.4 40.4 A5 5 0 1 0 42.4 40.4 A5 5 0 1 0 32.4 40.4 Z"/>
    </g>
    <g data-part="ball">
    <path class="s" d="M3.6 18 A15 15 0 1 0 33.6 18 A15 15 0 1 0 3.6 18 Z"/>
    <circle class="dot" cx="13" cy="14" r="1.95"/>
    <circle class="dot" cx="23.4" cy="13" r="1.95"/>
    <circle class="dot" cx="18.4" cy="23.6" r="1.95"/>
    </g>
    </g>`,
  pen: { 0: "M25.37 26.23 L35.63 38.77", 2: [52.4, 6.7] },
  parts: { all: null, stick: "all", ball: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [36, 40], style: "rattle", amp: 14, cycles: 5, tone: "none", sfx: "rattle" },
  ],
};
