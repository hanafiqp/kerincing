// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cpu-search", label: "CPU search", group: "Hardware", story: "Chip clicks, lens looks round", color: "#22B07D", accent: "#46C8FF",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="chip">
    <g fill="#F2B33D">
    <rect x="14.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="14.4" width="40" height="3.2" rx="1.6"/>
    <rect x="22.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="22.4" width="40" height="3.2" rx="1.6"/>
    <rect x="30.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="30.4" width="40" height="3.2" rx="1.6"/>
    </g>
    <path class="sh" d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z" fill="#14805A" transform="translate(0 1.6)"/>
    <path d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z" fill="#22B07D"/>
    <rect x="16" y="16" width="16" height="16" rx="2.5" fill="#D8F7EA"/>
    <rect data-part="glow" x="16" y="16" width="16" height="16" rx="2.5" fill="#FFD65C" opacity="0"/>
    <circle class="dt" cx="13.6" cy="34.4" r="1.4" fill="#D8F7EA"/>
    <rect class="hl" x="14" y="11.2" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="chip">
    <g>
    <rect x="14.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="14.4" width="40" height="3.2" rx="1.6"/>
    <rect x="22.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="22.4" width="40" height="3.2" rx="1.6"/>
    <rect x="30.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="30.4" width="40" height="3.2" rx="1.6"/>
    </g>
    <path d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z"/>
    <rect class="ko" x="16" y="16" width="16" height="16" rx="2.5"/>
    <rect data-part="glow" x="19" y="19" width="10" height="10" rx="2" opacity="0"/>
    <circle class="ko dt" cx="13.6" cy="34.4" r="1.4"/>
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
    <g data-part="chip">
    <path d="M16 4.5 V9 M16 39 V43.5 M4.5 16 H9 M39 16 H43.5 M24 4.5 V9 M24 39 V43.5 M4.5 24 H9 M39 24 H43.5 M32 4.5 V9 M32 39 V43.5 M4.5 32 H9 M39 32 H43.5"/>
    <path class="s" d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z"/>
    <rect class="s lt" x="16" y="16" width="16" height="16" rx="2.5"/>
    <rect data-part="glow" class="lit" x="17" y="17" width="14" height="14" rx="1.8" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 2: [3.2, 6.2], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, chip: "base", glow: "chip", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "click", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
