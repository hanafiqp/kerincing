// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "itinerary", label: "Itinerary", group: "Trips", story: "Stop by stop", color: "#8B5CF6",
  body: "paper", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M11 3.6 H37 A5 5 0 0 1 42 8.6 V39.6 A5 5 0 0 1 37 44.6 H11 A5 5 0 0 1 6 39.6 V8.6 A5 5 0 0 1 11 3.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M11 3.6 H37 A5 5 0 0 1 42 8.6 V39.6 A5 5 0 0 1 37 44.6 H11 A5 5 0 0 1 6 39.6 V8.6 A5 5 0 0 1 11 3.6 Z" fill="#8B5CF6"/>
    <path d="M14.6 14 L14.6 34 M23 13 L34 13 M23 24 L34 24 M23 35 L31 35" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="14.6" cy="13" r="3" fill="#fff"/>
    <circle cx="14.6" cy="24" r="3" fill="#fff"/>
    <circle cx="14.6" cy="35" r="3" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="gap" d="M11 3.6 H37 A5 5 0 0 1 42 8.6 V39.6 A5 5 0 0 1 37 44.6 H11 A5 5 0 0 1 6 39.6 V8.6 A5 5 0 0 1 11 3.6 Z"/>
    <path d="M11 3.6 H37 A5 5 0 0 1 42 8.6 V39.6 A5 5 0 0 1 37 44.6 H11 A5 5 0 0 1 6 39.6 V8.6 A5 5 0 0 1 11 3.6 Z"/>
    <path class="ko" d="M14.46 14 Q12.76 14 12.76 15.7 L12.76 32.3 Q12.76 34 14.46 34 L14.74 34 Q16.44 34 16.44 32.3 L16.44 15.7 Q16.44 14 14.74 14 Z"/>
    <path class="ko" d="M23 13.14 Q23 14.84 24.7 14.84 L32.3 14.84 Q34 14.84 34 13.14 L34 12.86 Q34 11.16 32.3 11.16 L24.7 11.16 Q23 11.16 23 12.86 Z"/>
    <path class="ko" d="M23 24.14 Q23 25.84 24.7 25.84 L32.3 25.84 Q34 25.84 34 24.14 L34 23.86 Q34 22.16 32.3 22.16 L24.7 22.16 Q23 22.16 23 23.86 Z"/>
    <path class="ko" d="M23 35.14 Q23 36.84 24.7 36.84 L29.3 36.84 Q31 36.84 31 35.14 L31 34.86 Q31 33.16 29.3 33.16 L24.7 33.16 Q23 33.16 23 34.86 Z"/>
    <circle class="ko" cx="14.6" cy="13" r="3"/>
    <circle class="ko" cx="14.6" cy="24" r="3"/>
    <circle class="ko" cx="14.6" cy="35" r="3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="s" d="M11 3.6 H37 A5 5 0 0 1 42 8.6 V39.6 A5 5 0 0 1 37 44.6 H11 A5 5 0 0 1 6 39.6 V8.6 A5 5 0 0 1 11 3.6 Z"/>
    <path d="M14.6 14 L14.6 34 M23 13 L34 13 M23 24 L34 24 M23 35 L31 35"/>
    <circle class="dot" cx="14.6" cy="13" r="2.55"/>
    <circle class="dot" cx="14.6" cy="24" r="2.55"/>
    <circle class="dot" cx="14.6" cy="35" r="2.55"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { all: null, sheet: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "rows" },
  ],
};
