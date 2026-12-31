// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-search", label: "Bookmark search", group: "Reading & notes", story: "Ribbon drops, lens looks round", color: "#FF6B57", accent: "#46C8FF",
  body: "paper", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="ribbon">
    <path class="sh" d="M25.5 23.4 Q25.5 22 26.9 22 L32.1 22 Q33.5 22 33.5 23.4 L33.5 42.1 Q33.5 43.5 32.51 42.51 L30.49 40.49 Q29.5 39.5 28.51 40.49 L26.49 42.51 Q25.5 43.5 25.5 42.1 Z" fill="#E09A00" transform="translate(0 1.2)"/>
    <path d="M25.5 23.4 Q25.5 22 26.9 22 L32.1 22 Q33.5 22 33.5 23.4 L33.5 42.1 Q33.5 43.5 32.51 42.51 L30.49 40.49 Q29.5 39.5 28.51 40.49 L26.49 42.51 Q25.5 43.5 25.5 42.1 Z" fill="#FFC233"/>
    </g>
    <path class="sh" d="M13 4 H35 A4 4 0 0 1 39 8 V29 A4 4 0 0 1 35 33 H13 A4 4 0 0 1 9 29 V8 A4 4 0 0 1 13 4 Z" fill="#D94A36" transform="translate(0 1.8)"/>
    <path d="M13 4 H35 A4 4 0 0 1 39 8 V29 A4 4 0 0 1 35 33 H13 A4 4 0 0 1 9 29 V8 A4 4 0 0 1 13 4 Z" fill="#FF6B57"/>
    <rect class="dt" x="12" y="4" width="2" height="29" fill="#D94A36"/>
    <rect x="16" y="10" width="17" height="8" rx="2.5" fill="#FFE0DA"/>
    <rect class="dt" x="19" y="13" width="11" height="2" rx="1" fill="#FF6B57" opacity=".5"/>
    <rect class="hl" x="18" y="22" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.94 37.37 A2 2 0 0 1 41.77 34.54 L45.01 37.79 A2 2 0 0 1 42.19 40.61 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.94 37.37 A2 2 0 0 1 41.77 34.54 L45.01 37.79 A2 2 0 0 1 42.19 40.61 Z" fill="#46C8FF"/>
    <path class="sh" d="M28.2 30.4 A6.6 6.6 0 1 0 41.4 30.4 A6.6 6.6 0 1 0 28.2 30.4 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M28.2 30.4 A6.6 6.6 0 1 0 41.4 30.4 A6.6 6.6 0 1 0 28.2 30.4 Z" fill="#46C8FF"/>
    <path d="M30.97 30.4 A3.83 3.83 0 1 0 38.63 30.4 A3.83 3.83 0 1 0 30.97 30.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="ribbon">
    <path d="M25.5 23.4 Q25.5 22 26.9 22 L32.1 22 Q33.5 22 33.5 23.4 L33.5 42.1 Q33.5 43.5 32.51 42.51 L30.49 40.49 Q29.5 39.5 28.51 40.49 L26.49 42.51 Q25.5 43.5 25.5 42.1 Z"/>
    </g>
    <path class="gap" d="M13 4 H35 A4 4 0 0 1 39 8 V29 A4 4 0 0 1 35 33 H13 A4 4 0 0 1 9 29 V8 A4 4 0 0 1 13 4 Z"/>
    <path d="M13 4 H35 A4 4 0 0 1 39 8 V29 A4 4 0 0 1 35 33 H13 A4 4 0 0 1 9 29 V8 A4 4 0 0 1 13 4 Z"/>
    <rect class="ko" x="16" y="10" width="17" height="8" rx="2.5"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.94 37.37 A2 2 0 0 1 41.77 34.54 L45.01 37.79 A2 2 0 0 1 42.19 40.61 Z"/>
    <path class="gap" d="M28.2 30.4 A6.6 6.6 0 1 0 41.4 30.4 A6.6 6.6 0 1 0 28.2 30.4 Z"/>
    <path d="M38.94 37.37 A2 2 0 0 1 41.77 34.54 L45.01 37.79 A2 2 0 0 1 42.19 40.61 Z"/>
    <path d="M28.2 30.4 A6.6 6.6 0 1 0 41.4 30.4 A6.6 6.6 0 1 0 28.2 30.4 Z"/>
    <path class="ko" d="M31.17 30.4 A3.63 3.63 0 1 0 38.43 30.4 A3.63 3.63 0 1 0 31.17 30.4 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="ribbon">
    <path class="s" d="M25.5 23.4 Q25.5 22 26.9 22 L32.1 22 Q33.5 22 33.5 23.4 L33.5 42.1 Q33.5 43.5 32.51 42.51 L30.49 40.49 Q29.5 39.5 28.51 40.49 L26.49 42.51 Q25.5 43.5 25.5 42.1 Z"/>
    </g>
    <path class="s" d="M13 4 H35 A4 4 0 0 1 39 8 V29 A4 4 0 0 1 35 33 H13 A4 4 0 0 1 9 29 V8 A4 4 0 0 1 13 4 Z"/>
    <rect class="s lt" x="16" y="10" width="17" height="8" rx="2.5"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.94 37.37 A2 2 0 0 1 41.77 34.54 L45.01 37.79 A2 2 0 0 1 42.19 40.61 Z"/>
    <circle class="s lt" cx="34.8" cy="30.4" r="6.6"/>
    </g>`,
  pen: { 1: [29.6, 7.4], 3: "M40 35.6 L43.95 39.55" },
  parts: { base: null, ribbon: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
