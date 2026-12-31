// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-user", label: "Bookmark user", group: "Reading & notes", story: "Ribbon drops, face nods", color: "#FF6B57", accent: "#20C997",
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
    <path class="sh" d="M28.08 40.58 V39.28 A6.24 6.24 0 0 1 34.32 33.56 H38.48 A6.24 6.24 0 0 1 44.72 39.28 V40.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M28.08 40.58 V39.28 A6.24 6.24 0 0 1 34.32 33.56 H38.48 A6.24 6.24 0 0 1 44.72 39.28 V40.58 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M32.11 27.58 A4.29 4.29 0 1 0 40.69 27.58 A4.29 4.29 0 1 0 32.11 27.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M32.11 27.58 A4.29 4.29 0 1 0 40.69 27.58 A4.29 4.29 0 1 0 32.11 27.58 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M28.08 40.58 V39.28 A6.24 6.24 0 0 1 34.32 33.56 H38.48 A6.24 6.24 0 0 1 44.72 39.28 V40.58 Z"/>
    <path d="M28.08 40.58 V39.28 A6.24 6.24 0 0 1 34.32 33.56 H38.48 A6.24 6.24 0 0 1 44.72 39.28 V40.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M32.11 27.58 A4.29 4.29 0 1 0 40.69 27.58 A4.29 4.29 0 1 0 32.11 27.58 Z"/>
    <path d="M32.11 27.58 A4.29 4.29 0 1 0 40.69 27.58 A4.29 4.29 0 1 0 32.11 27.58 Z"/>
    </g>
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
    <path class="s ac" d="M28.08 40.58 V39.28 A6.24 6.24 0 0 1 34.32 33.56 H38.48 A6.24 6.24 0 0 1 44.72 39.28 V40.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M32.11 27.58 A4.29 4.29 0 1 0 40.69 27.58 A4.29 4.29 0 1 0 32.11 27.58 Z"/>
    </g>
    </g>`,
  pen: { 1: [29, 7.4] },
  parts: { base: null, ribbon: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon" },
    { verb: "ring", part: "face", pivot: [36.4, 32], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
