// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-search", label: "Battery search", group: "Device states", story: "Cells fill up, lens looks round", color: "#84CC16", accent: "#46C8FF",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#5F9A0B" transform="translate(0 2)"/>
    <path d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#84CC16"/>
    <rect x="7.5" y="16.5" width="29" height="15" rx="3" fill="#EAF8CF"/>
    <rect data-part="cell1" fill="#65A30D" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" fill="#65A30D" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" fill="#65A30D" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect class="hl" x="9" y="14.2" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <rect class="ko" x="7.5" y="16.5" width="29" height="15" rx="3"/>
    <rect data-part="cell1" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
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
    <path class="s" d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <rect class="s lt" x="7.5" y="16.5" width="29" height="15" rx="3"/>
    <rect data-part="cell1" class="s" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" class="s" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" class="s" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [17, 7.4], 1: 0, 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, cell1: "base", cell2: "base", cell3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
