// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "inbox-tray-search", label: "Inbox tray search", group: "Desk & paper actions", story: "Tray fills, lens looks round", color: "#F783AC", accent: "#46C8FF", accent2: "#E64980",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: [6.8, 6.4], 3: [63.2, 7.4], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, letter: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
