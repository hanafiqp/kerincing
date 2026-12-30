// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tow-truck", label: "Tow truck", group: "Vehicles", story: "Hooks a car", color: "#FFBE2E", accent: "#7A88B8",
  body: "metal", size: 5,
  glass: { front: ["body"], back: ["crane", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="crane">
    <path class="sh" d="M21.22 26.8 Q22.72 25.48 21.4 23.98 L4.63 4.97 Q3.7 3.92 3.7 5.32 L3.7 17 Q3.7 19 5.7 19 L6.84 19 Q8.3 19 8.3 17.54 L8.3 17.48 Q8.3 16.08 9.23 17.13 L17.95 27.02 Q19.28 28.52 20.78 27.2 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M21.22 26.8 Q22.72 25.48 21.4 23.98 L4.63 4.97 Q3.7 3.92 3.7 5.32 L3.7 17 Q3.7 19 5.7 19 L6.84 19 Q8.3 19 8.3 17.54 L8.3 17.48 Q8.3 16.08 9.23 17.13 L17.95 27.02 Q19.28 28.52 20.78 27.2 Z" fill="#7A88B8"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M4 27 H24 V15 A3 3 0 0 1 27 12 H34 A4 4 0 0 1 37.6 14.4 L41 22 L43 23 A3 3 0 0 1 44.4 25.4 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V27.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4 27 H24 V15 A3 3 0 0 1 27 12 H34 A4 4 0 0 1 37.6 14.4 L41 22 L43 23 A3 3 0 0 1 44.4 25.4 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V27.4 Z" fill="#FFBE2E"/>
    <path d="M28 16 H33.6 L37 22.6 H28 Z" fill="#fff1d1"/>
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
    <g data-part="crane">
    <path class="gap" d="M21.22 26.8 Q22.72 25.48 21.4 23.98 L4.63 4.97 Q3.7 3.92 3.7 5.32 L3.7 17 Q3.7 19 5.7 19 L6.84 19 Q8.3 19 8.3 17.54 L8.3 17.48 Q8.3 16.08 9.23 17.13 L17.95 27.02 Q19.28 28.52 20.78 27.2 Z"/>
    <path d="M21.22 26.8 Q22.72 25.48 21.4 23.98 L4.63 4.97 Q3.7 3.92 3.7 5.32 L3.7 17 Q3.7 19 5.7 19 L6.84 19 Q8.3 19 8.3 17.54 L8.3 17.48 Q8.3 16.08 9.23 17.13 L17.95 27.02 Q19.28 28.52 20.78 27.2 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M4 27 H24 V15 A3 3 0 0 1 27 12 H34 A4 4 0 0 1 37.6 14.4 L41 22 L43 23 A3 3 0 0 1 44.4 25.4 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V27.4 Z"/>
    <path d="M4 27 H24 V15 A3 3 0 0 1 27 12 H34 A4 4 0 0 1 37.6 14.4 L41 22 L43 23 A3 3 0 0 1 44.4 25.4 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V27.4 Z"/>
    <path class="ko" d="M28 16 H33.6 L37 22.6 H28 Z"/>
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
    <g data-part="crane">
    <path class="s ac" d="M21.22 26.8 Q22.72 25.48 21.4 23.98 L4.63 4.97 Q3.7 3.92 3.7 5.32 L3.7 17 Q3.7 19 5.7 19 L6.84 19 Q8.3 19 8.3 17.54 L8.3 17.48 Q8.3 16.08 9.23 17.13 L17.95 27.02 Q19.28 28.52 20.78 27.2 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M4 27 H24 V15 A3 3 0 0 1 27 12 H34 A4 4 0 0 1 37.6 14.4 L41 22 L43 23 A3 3 0 0 1 44.4 25.4 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 V27.4 Z"/>
    <path class="s lt" d="M28 16 H33.6 L37 22.6 H28 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M6.8 37.4 A5.8 5.8 0 1 0 18.4 37.4 A5.8 5.8 0 1 0 6.8 37.4 Z"/>
    <path class="s ac" d="M29.6 37.4 A5.8 5.8 0 1 0 41.2 37.4 A5.8 5.8 0 1 0 29.6 37.4 Z"/>
    <circle class="dot" cx="12.6" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35.4" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: "M21 27 L6 10 L6 19", 1: [47, 7.4] },
  parts: { crane: null, body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [3, 0], hold: 50, sfx: "motor" },
    { verb: "slide", part: "wheels", by: [3, 0], hold: 50, sfx: "none" },
    { verb: "ring", part: "crane", pivot: [21, 25], amp: 7, cycles: 2, tone: "none", sfx: "none" },
  ],
};
