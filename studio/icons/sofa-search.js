// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sofa-search", label: "Sofa search", group: "Room & key actions", story: "Cushions sink, lens looks round", color: "#4C7DF0", accent: "#FFC83D", accent2: "#FFC23D",
  body: "cloth", size: 2.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g fill="#8A5A2B">
    <rect x="5.5" y="35" width="3.5" height="4" rx="1.2"/>
    <rect x="39" y="35" width="3.5" height="4" rx="1.2"/>
    </g>
    <path class="sh" d="M10 14 H38 A4 4 0 0 1 42 18 V28 H6 V18 A4 4 0 0 1 10 14 Z" fill="#3458C4" transform="translate(0 1)"/>
    <path d="M10 14 H38 A4 4 0 0 1 42 18 V28 H6 V18 A4 4 0 0 1 10 14 Z" fill="#4C7DF0"/>
    <rect class="hl" x="26" y="16" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="M10 30.5 H38 V36 H10 Z" fill="#3458C4"/>
    <path d="M12 25 H24 V30.5 H10 V27 A2 2 0 0 1 12 25 Z" fill="#4C7DF0"/>
    <path d="M24 25 H36 A2 2 0 0 1 38 27 V30.5 H24 Z" fill="#4C7DF0"/>
    <rect x="23.4" y="25" width="1.2" height="5.5" fill="#3458C4"/>
    <g data-part="pillow">
    <g fill="#FFC23D">
    <rect x="13" y="15.8" width="9.5" height="9.5" rx="3" transform="rotate(-10 17.75 20.5)"/>
    </g>
    <circle class="dt" cx="17.75" cy="20.5" r="1.2" fill="#E09B00"/>
    </g>
    <path class="sh" d="M7 20 A4 4 0 0 1 11 24 V34.5 A1.5 1.5 0 0 1 9.5 36 H4.5 A1.5 1.5 0 0 1 3 34.5 V24 A4 4 0 0 1 7 20 Z" fill="#3458C4" transform="translate(0 1.2)"/>
    <path d="M7 20 A4 4 0 0 1 11 24 V34.5 A1.5 1.5 0 0 1 9.5 36 H4.5 A1.5 1.5 0 0 1 3 34.5 V24 A4 4 0 0 1 7 20 Z" fill="#4C7DF0"/>
    <path class="sh" d="M41 20 A4 4 0 0 1 45 24 V34.5 A1.5 1.5 0 0 1 43.5 36 H38.5 A1.5 1.5 0 0 1 37 34.5 V24 A4 4 0 0 1 41 20 Z" fill="#3458C4" transform="translate(0 1.2)"/>
    <path d="M41 20 A4 4 0 0 1 45 24 V34.5 A1.5 1.5 0 0 1 43.5 36 H38.5 A1.5 1.5 0 0 1 37 34.5 V24 A4 4 0 0 1 41 20 Z" fill="#4C7DF0"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#FFC83D"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect x="5.5" y="35" width="3.5" height="4" rx="1.2"/>
    <rect x="39" y="35" width="3.5" height="4" rx="1.2"/>
    <path d="M10 14 H38 A4 4 0 0 1 42 18 V28 H6 V18 A4 4 0 0 1 10 14 Z"/>
    <path class="gap" d="M10 30.5 H38 V36 H10 Z"/>
    <path d="M10 30.5 H38 V36 H10 Z"/>
    <path class="gap" d="M12 25 H24 V30.5 H10 V27 A2 2 0 0 1 12 25 Z"/>
    <path d="M12 25 H24 V30.5 H10 V27 A2 2 0 0 1 12 25 Z"/>
    <path class="gap" d="M24 25 H36 A2 2 0 0 1 38 27 V30.5 H24 Z"/>
    <path d="M24 25 H36 A2 2 0 0 1 38 27 V30.5 H24 Z"/>
    <g data-part="pillow">
    <rect class="gap" x="13" y="15.8" width="9.5" height="9.5" rx="3" transform="rotate(-10 17.75 20.5)"/>
    <rect x="13" y="15.8" width="9.5" height="9.5" rx="3" transform="rotate(-10 17.75 20.5)"/>
    </g>
    <path class="gap" d="M7 20 A4 4 0 0 1 11 24 V34.5 A1.5 1.5 0 0 1 9.5 36 H4.5 A1.5 1.5 0 0 1 3 34.5 V24 A4 4 0 0 1 7 20 Z"/>
    <path d="M7 20 A4 4 0 0 1 11 24 V34.5 A1.5 1.5 0 0 1 9.5 36 H4.5 A1.5 1.5 0 0 1 3 34.5 V24 A4 4 0 0 1 7 20 Z"/>
    <path class="gap" d="M41 20 A4 4 0 0 1 45 24 V34.5 A1.5 1.5 0 0 1 43.5 36 H38.5 A1.5 1.5 0 0 1 37 34.5 V24 A4 4 0 0 1 41 20 Z"/>
    <path d="M41 20 A4 4 0 0 1 45 24 V34.5 A1.5 1.5 0 0 1 43.5 36 H38.5 A1.5 1.5 0 0 1 37 34.5 V24 A4 4 0 0 1 41 20 Z"/>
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
    <rect class="s" x="5.5" y="35" width="3.5" height="4" rx="1.2"/>
    <rect class="s" x="39" y="35" width="3.5" height="4" rx="1.2"/>
    <path class="s" d="M10 14 H38 A4 4 0 0 1 42 18 V28 H6 V18 A4 4 0 0 1 10 14 Z"/>
    <path class="s" d="M10 30.5 H38 V36 H10 Z"/>
    <path class="s" d="M12 25 H24 V30.5 H10 V27 A2 2 0 0 1 12 25 Z"/>
    <path class="s" d="M24 25 H36 A2 2 0 0 1 38 27 V30.5 H24 Z"/>
    <g data-part="pillow">
    <rect class="s a2" x="13" y="15.8" width="9.5" height="9.5" rx="3" transform="rotate(-10 17.75 20.5)"/>
    </g>
    <path class="s" d="M7 20 A4 4 0 0 1 11 24 V34.5 A1.5 1.5 0 0 1 9.5 36 H4.5 A1.5 1.5 0 0 1 3 34.5 V24 A4 4 0 0 1 7 20 Z"/>
    <path class="s" d="M41 20 A4 4 0 0 1 45 24 V34.5 A1.5 1.5 0 0 1 43.5 36 H38.5 A1.5 1.5 0 0 1 37 34.5 V24 A4 4 0 0 1 41 20 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 2: [19.4, 6.8], 3: "M11.3 33.25 L36.7 33.25", 4: "M22.7 27.75 L11.3 27.75", 5: "M36.7 27.75 L25.3 27.75", 9: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, pillow: "base", mark: null },
  motion: [
    { verb: "press", depth: 2, sfx: "boing", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
