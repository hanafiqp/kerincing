// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "leaf-search", label: "Leaf search", group: "Plant & pet actions", story: "Leaf turns, lens looks round", color: "#6CC24A", accent: "#46C8FF",
  body: "plant", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="leaf">
    <path d="M13 35 L6.5 41.5" fill="none" stroke="#4C9A2E" stroke-width="2.6" stroke-linecap="round"/>
    <path class="sh" d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z" fill="#4C9A2E" transform="translate(0 1.5)"/>
    <path d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z" fill="#6CC24A"/>
    <path d="M14.5 33.5 L33 15" fill="none" stroke="#4C9A2E" stroke-width="2" stroke-linecap="round"/>
    <path class="dt" d="M19.5 28.5 L17.5 22.5 M19.5 28.5 L25.5 30.5 M25.5 22.5 L24.5 16 M25.5 22.5 L32 23.5" fill="none" stroke="#4C9A2E" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="M14 30 C13 22 21 12 30 9.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
    </g>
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
    <g data-part="leaf">
    <path d="M12.01 34.01 L5.51 40.51 A1.4 1.4 0 0 0 7.49 42.49 L13.99 35.99 A1.4 1.4 0 0 0 12.01 34.01 Z"/>
    <path d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z"/>
    <path class="ko" d="M15.21 34.21 L33.71 15.71 A1 1 0 0 0 32.29 14.29 L13.79 32.79 A1 1 0 0 0 15.21 34.21 Z"/>
    </g>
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
    <g data-part="leaf">
    <path d="M12.5 35.5 L6.5 41.5"/>
    <path class="s" d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z"/>
    <path d="M14.5 33.5 L33 15"/>
    <path class="dt" d="M19.5 28.5 L17.5 22.5 M19.5 28.5 L25.5 30.5 M25.5 22.5 L24.5 16 M25.5 22.5 L32 23.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: [50.6, 6.8], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, leaf: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
