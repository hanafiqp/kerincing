// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-x", label: "Bookmark x", group: "Basic documents", story: "Ribbon drops, x shakes no", color: "#FF6B57", accent: "#FFC83D",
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
    <path d="M32.47 30.13 A1.45 1.45 0 0 1 34.53 28.07 L40.33 33.87 A1.45 1.45 0 0 1 38.27 35.93 Z" fill="#fff"/>
    <path d="M38.27 28.07 A1.45 1.45 0 0 1 40.33 30.13 L34.53 35.93 A1.45 1.45 0 0 1 32.47 33.87 Z" fill="#fff"/>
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
    <path class="ko" d="M32.47 30.13 A1.45 1.45 0 0 1 34.53 28.07 L40.33 33.87 A1.45 1.45 0 0 1 38.27 35.93 Z"/>
    <path class="ko" d="M38.27 28.07 A1.45 1.45 0 0 1 40.33 30.13 L34.53 35.93 A1.45 1.45 0 0 1 32.47 33.87 Z"/>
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
    <path d="M33.5 29.1 L39.3 34.9 M39.3 29.1 L33.5 34.9"/>
    </g>`,
  pen: { 1: [29, 7.4] },
  parts: { base: null, ribbon: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [36.4, 32], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
