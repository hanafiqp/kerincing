// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-arrow-up", label: "Bookmark arrow up", group: "Reading & notes", story: "Ribbon drops, arrow darts", color: "#FF6B57", accent: "#2FC274",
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
    <path class="sh" d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z" fill="#2FC274"/>
    <path d="M36.4 36.1 Q37.85 36.1 37.85 34.65 L37.85 29.75 Q37.85 28.3 36.4 28.3 L36.4 28.3 Q34.95 28.3 34.95 29.75 L34.95 34.65 Q34.95 36.1 36.4 36.1 Z" fill="#fff"/>
    <path d="M32.9 31.6 Q33.93 32.63 34.95 31.6 L35.83 30.72 Q36.4 30.15 36.97 30.72 L37.85 31.6 Q38.87 32.63 39.9 31.6 L39.9 31.6 Q40.93 30.57 39.9 29.55 L36.97 26.62 Q36.4 26.05 35.83 26.62 L32.9 29.55 Q31.87 30.57 32.9 31.6 Z" fill="#fff"/>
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
    <path class="ko" d="M36.4 36.1 Q37.85 36.1 37.85 34.65 L37.85 29.75 Q37.85 28.3 36.4 28.3 L36.4 28.3 Q34.95 28.3 34.95 29.75 L34.95 34.65 Q34.95 36.1 36.4 36.1 Z"/>
    <path class="ko" d="M32.9 31.6 Q33.93 32.63 34.95 31.6 L35.83 30.72 Q36.4 30.15 36.97 30.72 L37.85 31.6 Q38.87 32.63 39.9 31.6 L39.9 31.6 Q40.93 30.57 39.9 29.55 L36.97 26.62 Q36.4 26.05 35.83 26.62 L32.9 29.55 Q31.87 30.57 32.9 31.6 Z"/>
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
    <path d="M36.4 36.1 L36.4 28.3 M32.9 31.6 L36.4 28.1 L39.9 31.6"/>
    </g>`,
  pen: { 1: [29, 7.4] },
  parts: { base: null, ribbon: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon" },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
