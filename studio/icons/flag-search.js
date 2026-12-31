// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-search", label: "Flag search", group: "Goals & flags", story: "Flag waves, lens looks round", color: "#FF5263", accent: "#46C8FF", accent2: "#8C99AA",
  body: "cloth", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="cloth">
    <path class="sh" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z" fill="#FF5263"/>
    </g>
    <g data-part="pole">
    <path class="sh" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z" fill="#8C99AA"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.54 39.37 A2 2 0 0 1 41.37 36.54 L44.61 39.79 A2 2 0 0 1 41.79 42.61 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.54 39.37 A2 2 0 0 1 41.37 36.54 L44.61 39.79 A2 2 0 0 1 41.79 42.61 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.8 32.4 A6.6 6.6 0 1 0 41 32.4 A6.6 6.6 0 1 0 27.8 32.4 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.8 32.4 A6.6 6.6 0 1 0 41 32.4 A6.6 6.6 0 1 0 27.8 32.4 Z" fill="#46C8FF"/>
    <path d="M30.57 32.4 A3.83 3.83 0 1 0 38.23 32.4 A3.83 3.83 0 1 0 30.57 32.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="cloth">
    <path class="gap" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    <path d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    </g>
    <g data-part="pole">
    <path class="gap" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    <path d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.54 39.37 A2 2 0 0 1 41.37 36.54 L44.61 39.79 A2 2 0 0 1 41.79 42.61 Z"/>
    <path class="gap" d="M27.8 32.4 A6.6 6.6 0 1 0 41 32.4 A6.6 6.6 0 1 0 27.8 32.4 Z"/>
    <path d="M38.54 39.37 A2 2 0 0 1 41.37 36.54 L44.61 39.79 A2 2 0 0 1 41.79 42.61 Z"/>
    <path d="M27.8 32.4 A6.6 6.6 0 1 0 41 32.4 A6.6 6.6 0 1 0 27.8 32.4 Z"/>
    <path class="ko" d="M30.77 32.4 A3.63 3.63 0 1 0 38.03 32.4 A3.63 3.63 0 1 0 30.77 32.4 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="cloth">
    <path class="s" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    </g>
    <g data-part="pole">
    <path class="s a2" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.54 39.37 A2 2 0 0 1 41.37 36.54 L44.61 39.79 A2 2 0 0 1 41.79 42.61 Z"/>
    <circle class="s lt" cx="34.4" cy="32.4" r="6.6"/>
    </g>`,
  pen: { 0: [36.2, 7.3], 1: "M8.6 4.7 L8.6 43.3", 2: "M39.6 37.6 L43.55 41.55" },
  parts: { base: null, cloth: "base", pole: "base", mark: null },
  motion: [
    { verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
