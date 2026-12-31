// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-share", label: "Bookmark share", group: "Reading & notes", story: "Ribbon drops, share spreads", color: "#FF6B57", accent: "#3F9BFF",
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
    <path class="sh" d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.7 32 A8.7 8.7 0 1 0 45.1 32 A8.7 8.7 0 1 0 27.7 32 Z" fill="#3F9BFF"/>
    <path d="M39.3 29 Q38.9 28.23 38.13 28.63 L32.32 31.63 Q31.61 32 32.32 32.37 L38.13 35.37 Q38.9 35.77 39.3 35 L39.3 35 Q39.7 34.23 38.93 33.83 L36.1 32.37 Q35.39 32 36.1 31.63 L38.93 30.17 Q39.7 29.77 39.3 29 Z" fill="#fff"/>
    <path d="M37.75 29 A1.55 1.55 0 1 0 40.85 29 A1.55 1.55 0 1 0 37.75 29 Z" fill="#fff"/>
    <path d="M31.95 32 A1.55 1.55 0 1 0 35.05 32 A1.55 1.55 0 1 0 31.95 32 Z" fill="#fff"/>
    <path d="M37.75 35 A1.55 1.55 0 1 0 40.85 35 A1.55 1.55 0 1 0 37.75 35 Z" fill="#fff"/>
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
    <path class="ko" d="M39.3 29 Q38.9 28.23 38.13 28.63 L32.32 31.63 Q31.61 32 32.32 32.37 L38.13 35.37 Q38.9 35.77 39.3 35 L39.3 35 Q39.7 34.23 38.93 33.83 L36.1 32.37 Q35.39 32 36.1 31.63 L38.93 30.17 Q39.7 29.77 39.3 29 Z"/>
    <path class="ko" d="M37.75 29 A1.55 1.55 0 1 0 40.85 29 A1.55 1.55 0 1 0 37.75 29 Z"/>
    <path class="ko" d="M31.95 32 A1.55 1.55 0 1 0 35.05 32 A1.55 1.55 0 1 0 31.95 32 Z"/>
    <path class="ko" d="M37.75 35 A1.55 1.55 0 1 0 40.85 35 A1.55 1.55 0 1 0 37.75 35 Z"/>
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
    <path d="M39.3 29 L33.5 32 L39.3 35"/>
    <circle class="s lt" cx="39.3" cy="29" r="1.4"/>
    <circle class="s lt" cx="33.5" cy="32" r="1.4"/>
    <circle class="s lt" cx="39.3" cy="35" r="1.4"/>
    </g>`,
  pen: { 1: [29, 7.4] },
  parts: { base: null, ribbon: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
