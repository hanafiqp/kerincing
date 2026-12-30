// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-search", label: "Phone search", group: "Calls & calendar", story: "Handset rattles, lens looks round", color: "#22C55E", accent: "#46C8FF",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 18.37 A2 2 0 0 1 40.97 15.54 L44.21 18.79 A2 2 0 0 1 41.39 21.61 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 18.37 A2 2 0 0 1 40.97 15.54 L44.21 18.79 A2 2 0 0 1 41.39 21.61 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 11.4 A6.6 6.6 0 1 0 40.6 11.4 A6.6 6.6 0 1 0 27.4 11.4 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 11.4 A6.6 6.6 0 1 0 40.6 11.4 A6.6 6.6 0 1 0 27.4 11.4 Z" fill="#46C8FF"/>
    <path d="M30.17 11.4 A3.83 3.83 0 1 0 37.83 11.4 A3.83 3.83 0 1 0 30.17 11.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 18.37 A2 2 0 0 1 40.97 15.54 L44.21 18.79 A2 2 0 0 1 41.39 21.61 Z"/>
    <path class="gap" d="M27.4 11.4 A6.6 6.6 0 1 0 40.6 11.4 A6.6 6.6 0 1 0 27.4 11.4 Z"/>
    <path d="M38.14 18.37 A2 2 0 0 1 40.97 15.54 L44.21 18.79 A2 2 0 0 1 41.39 21.61 Z"/>
    <path d="M27.4 11.4 A6.6 6.6 0 1 0 40.6 11.4 A6.6 6.6 0 1 0 27.4 11.4 Z"/>
    <path class="ko" d="M30.37 11.4 A3.63 3.63 0 1 0 37.63 11.4 A3.63 3.63 0 1 0 30.37 11.4 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 18.37 A2 2 0 0 1 40.97 15.54 L44.21 18.79 A2 2 0 0 1 41.39 21.61 Z"/>
    <circle class="s lt" cx="34" cy="11.4" r="6.6"/>
    </g>`,
  pen: { 0: [50, 7.4], 1: "M39.2 16.6 L43.15 20.55" },
  parts: { handset: null, mark: null },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
