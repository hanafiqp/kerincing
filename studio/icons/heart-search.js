// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-search", label: "Heart search", group: "Interface", story: "Heart beats, lens looks round", color: "#FF4D7D", accent: "#46C8FF",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z" fill="#46C8FF"/>
    <path d="M30.37 32.8 A3.83 3.83 0 1 0 38.03 32.8 A3.83 3.83 0 1 0 30.37 32.8 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z"/>
    <path class="gap" d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z"/>
    <path d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z"/>
    <path d="M27.6 32.8 A6.6 6.6 0 1 0 40.8 32.8 A6.6 6.6 0 1 0 27.6 32.8 Z"/>
    <path class="ko" d="M30.57 32.8 A3.63 3.63 0 1 0 37.83 32.8 A3.63 3.63 0 1 0 30.57 32.8 Z"/>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.34 39.77 A2 2 0 0 1 41.17 36.94 L44.41 40.19 A2 2 0 0 1 41.59 43.01 Z"/>
    <circle class="s lt" cx="34.2" cy="32.8" r="6.6"/>
    </g>`,
  pen: { 0: [78.8, 7.4], 1: "M39.4 38 L43.35 41.95" },
  parts: { heart: null, mark: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
