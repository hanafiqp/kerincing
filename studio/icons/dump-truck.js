// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dump-truck", label: "Dump truck", group: "Vehicles", story: "Tips its load", color: "#FF8A3D", accent: "#FFBE2E",
  body: "metal", size: 9,
  glass: { front: ["body"], back: ["bed", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bed">
    <path class="sh" d="M3 12 H28 V27 A2 2 0 0 1 26 29 H8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 12 H28 V27 A2 2 0 0 1 26 29 H8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M30 14 H37 A4 4 0 0 1 40.6 16.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31 H30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M30 14 H37 A4 4 0 0 1 40.6 16.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31 H30 Z" fill="#FF8A3D"/>
    <path d="M33.4 18 H37 L40.4 24.6 H33.4 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z" fill="#7A88B8"/>
    <circle cx="12.6" cy="37.4" r="1.9" fill="#fff"/>
    <circle cx="35.4" cy="37.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bed">
    <path class="gap" d="M3 12 H28 V27 A2 2 0 0 1 26 29 H8 Z"/>
    <path d="M3 12 H28 V27 A2 2 0 0 1 26 29 H8 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M30 14 H37 A4 4 0 0 1 40.6 16.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31 H30 Z"/>
    <path d="M30 14 H37 A4 4 0 0 1 40.6 16.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31 H30 Z"/>
    <path class="ko" d="M33.4 18 H37 L40.4 24.6 H33.4 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="gap" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <path d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="ko" cx="12.6" cy="37.4" r="1.9"/>
    <circle class="ko" cx="35.4" cy="37.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="bed">
    <path class="s ac" d="M3 12 H28 V27 A2 2 0 0 1 26 29 H8 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M30 14 H37 A4 4 0 0 1 40.6 16.4 L44.4 24 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V31 H30 Z"/>
    <path class="s lt" d="M33.4 18 H37 L40.4 24.6 H33.4 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="s ac" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="dot" cx="12.6" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35.4" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: [14, 5.9], 1: [10.4, 7.4] },
  parts: { bed: null, body: null, wheels: null },
  motion: [
    { verb: "ring", part: "bed", pivot: [6, 29], amp: -9, cycles: 1, tone: "none", sfx: "crunch" },
    { verb: "slide", part: "body", by: [1, 0], hold: 50, sfx: "none" },
  ],
};
