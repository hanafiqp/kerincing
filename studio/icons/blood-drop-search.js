// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blood-drop-search", label: "Blood drop search", group: "Care actions", story: "Drop falls, lens looks round", color: "#EF4444", accent: "#46C8FF",
  body: "ui", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="drop">
    <path class="sh" d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z" fill="#C42B2B" transform="translate(0 1.6)"/>
    <path d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z" fill="#EF4444"/>
    <path d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z" fill="#FFF6F6"/>
    <path class="hl" d="M15 30 A9 9 0 0 1 17.5 21.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>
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
    <g data-part="drop">
    <path d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z"/>
    <path class="ko" d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z"/>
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
    <g data-part="drop">
    <path class="s" d="M24 5 C29 12 37 20 37 29 A13 13 0 0 1 11 29 C11 20 19 12 24 5 Z"/>
    <path class="s lt" d="M22 24.5 H26 V28 H29.5 V32 H26 V35.5 H22 V32 H18.5 V28 H22 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [9.8, 6.8], 1: "M24 25.38 L24 34.63 M19.38 30 L28.63 30", 2: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, drop: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "drip", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
