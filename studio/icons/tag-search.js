// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tag-search", label: "Tag search", group: "Goals & flags", story: "Tag swings, lens looks round", color: "#FFB020", accent: "#46C8FF",
  body: "paper", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tag">
    <path class="sh" d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z" fill="#D98A00" transform="translate(0 1.5)"/>
    <path d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z" fill="#FFB020"/>
    <circle cx="24" cy="16.5" r="2.4" fill="#D98A00"/>
    <rect x="16" y="26" width="16" height="9" rx="2.5" fill="#FFE6A8"/>
    <rect class="dt" x="19" y="29" width="10" height="1.6" rx=".8" fill="#D98A00"/>
    <rect class="dt" x="19" y="31.6" width="6" height="1.6" rx=".8" fill="#D98A00"/>
    <path d="M24 16.5 C21.6 12.5 22 7.5 24 4.5" fill="none" stroke="#E5484D" stroke-width="2" stroke-linecap="round"/>
    <rect class="hl" x="15" y="21" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <circle cx="24" cy="4.5" r="2.2" fill="#8A94A8"/>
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
    <g data-part="tag">
    <path d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z"/>
    <circle class="ko" cx="24" cy="16.5" r="2.4"/>
    <rect class="ko" x="16" y="26" width="16" height="9" rx="2.5"/>
    <rect x="23" y="4.5" width="2" height="10" rx="1"/>
    </g>
    <circle cx="24" cy="4.5" r="2.2"/>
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
    <g data-part="tag">
    <path class="s" d="M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z"/>
    <circle cx="24" cy="16.5" r="2.2"/>
    <rect class="s lt" x="16" y="26" width="16" height="9" rx="2.5"/>
    <path d="M24 14.3 C22.4 11.5 22.6 8 24 5.5"/>
    <path class="dt" d="M19.5 30.5 H28.5"/>
    </g>
    <circle class="dot" cx="24" cy="4.5" r="1.6"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [7.4, 6.9], 6: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, tag: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
