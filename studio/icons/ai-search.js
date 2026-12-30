// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ai-search", label: "Ai search", group: "AI & data", story: "Finds what you meant", color: "#16B8C4", accent: "#FF8A3D",
  body: "glass", size: 0.3,
  glass: { front: ["lens"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M29.53 34.47 A3.5 3.5 0 0 1 34.47 29.53 L44.47 39.53 A3.5 3.5 0 0 1 39.53 44.47 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29.53 34.47 A3.5 3.5 0 0 1 34.47 29.53 L44.47 39.53 A3.5 3.5 0 0 1 39.53 44.47 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="lens">
    <path class="sh" d="M3.4 21 A16.6 16.6 0 1 0 36.6 21 A16.6 16.6 0 1 0 3.4 21 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.4 21 A16.6 16.6 0 1 0 36.6 21 A16.6 16.6 0 1 0 3.4 21 Z" fill="#16B8C4"/>
    <path d="M20 10.4 C21.6 18 23 19.4 30.6 21 C23 22.6 21.6 24 20 31.6 C18.4 24 17 22.6 9.4 21 C17 19.4 18.4 18 20 10.4 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M29.53 34.47 A3.5 3.5 0 0 1 34.47 29.53 L44.47 39.53 A3.5 3.5 0 0 1 39.53 44.47 Z"/>
    <path d="M29.53 34.47 A3.5 3.5 0 0 1 34.47 29.53 L44.47 39.53 A3.5 3.5 0 0 1 39.53 44.47 Z"/>
    </g>
    <g data-part="lens">
    <path class="gap" d="M3.4 21 A16.6 16.6 0 1 0 36.6 21 A16.6 16.6 0 1 0 3.4 21 Z"/>
    <path d="M3.4 21 A16.6 16.6 0 1 0 36.6 21 A16.6 16.6 0 1 0 3.4 21 Z"/>
    <path class="ko" d="M20 10.4 C21.6 18 23 19.4 30.6 21 C23 22.6 21.6 24 20 31.6 C18.4 24 17 22.6 9.4 21 C17 19.4 18.4 18 20 10.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M29.53 34.47 A3.5 3.5 0 0 1 34.47 29.53 L44.47 39.53 A3.5 3.5 0 0 1 39.53 44.47 Z"/>
    </g>
    <g data-part="lens">
    <path class="s" d="M3.4 21 A16.6 16.6 0 1 0 36.6 21 A16.6 16.6 0 1 0 3.4 21 Z"/>
    <path class="s lt" d="M20 10.4 C21.6 18 23 19.4 30.6 21 C23 22.6 21.6 24 20 31.6 C18.4 24 17 22.6 9.4 21 C17 19.4 18.4 18 20 10.4 Z"/>
    </g>
    </g>`,
  pen: { 0: "M30.59 30.59 L43.41 43.41", 1: [58.4, 7.2] },
  parts: { all: null, handle: "all", lens: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [20, 21], amp: 9, cycles: 2, tone: "none", sfx: "sparkle" },
  ],
};
