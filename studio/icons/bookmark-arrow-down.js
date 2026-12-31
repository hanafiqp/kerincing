// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-arrow-down", label: "Bookmark arrow down", group: "Reading & notes", story: "Ribbon drops, arrow darts", color: "#FF6B57", accent: "#FFC83D",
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
    <path class="sh" d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z" fill="#FFC83D"/>
    <path d="M36.4 27.9 Q34.95 27.9 34.95 29.35 L34.95 34.25 Q34.95 35.7 36.4 35.7 L36.4 35.7 Q37.85 35.7 37.85 34.25 L37.85 29.35 Q37.85 27.9 36.4 27.9 Z" fill="#fff"/>
    <path d="M39.9 32.4 Q38.87 31.37 37.85 32.4 L36.97 33.28 Q36.4 33.85 35.83 33.28 L34.95 32.4 Q33.93 31.37 32.9 32.4 L32.9 32.4 Q31.87 33.43 32.9 34.45 L35.83 37.38 Q36.4 37.95 36.97 37.38 L39.9 34.45 Q40.93 33.43 39.9 32.4 Z" fill="#fff"/>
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
    <path class="gap" d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z"/>
    <path d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z"/>
    <path class="ko" d="M36.4 27.9 Q34.95 27.9 34.95 29.35 L34.95 34.25 Q34.95 35.7 36.4 35.7 L36.4 35.7 Q37.85 35.7 37.85 34.25 L37.85 29.35 Q37.85 27.9 36.4 27.9 Z"/>
    <path class="ko" d="M39.9 32.4 Q38.87 31.37 37.85 32.4 L36.97 33.28 Q36.4 33.85 35.83 33.28 L34.95 32.4 Q33.93 31.37 32.9 32.4 L32.9 32.4 Q31.87 33.43 32.9 34.45 L35.83 37.38 Q36.4 37.95 36.97 37.38 L39.9 34.45 Q40.93 33.43 39.9 32.4 Z"/>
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
    <circle class="s ac" cx="36.4" cy="32" r="8.7"/>
    <path d="M36.4 27.9 L36.4 35.7 M39.9 32.4 L36.4 35.9 L32.9 32.4"/>
    </g>`,
  pen: { 1: [29, 7.4] },
  parts: { base: null, ribbon: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
