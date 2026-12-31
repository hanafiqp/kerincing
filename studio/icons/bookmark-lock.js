// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-lock", label: "Bookmark lock", group: "Reading & notes", story: "Ribbon drops, lock snaps", color: "#FF6B57", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M31.1 35 V28.6 A5.3 5.3 0 0 1 41.7 28.6 V35 H38.9 V28.6 A2.5 2.5 0 0 0 33.9 28.6 V35 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.1 35 V28.6 A5.3 5.3 0 0 1 41.7 28.6 V35 H38.9 V28.6 A2.5 2.5 0 0 0 33.9 28.6 V35 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M32 30.4 H40.8 A2.6 2.6 0 0 1 43.4 33 V38.2 A2.6 2.6 0 0 1 40.8 40.8 H32 A2.6 2.6 0 0 1 29.4 38.2 V33 A2.6 2.6 0 0 1 32 30.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M32 30.4 H40.8 A2.6 2.6 0 0 1 43.4 33 V38.2 A2.6 2.6 0 0 1 40.8 40.8 H32 A2.6 2.6 0 0 1 29.4 38.2 V33 A2.6 2.6 0 0 1 32 30.4 Z" fill="#FFC83D"/>
    <path d="M34.8 35.5 A1.6 1.6 0 1 0 38 35.5 A1.6 1.6 0 1 0 34.8 35.5 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M31.1 35 V28.6 A5.3 5.3 0 0 1 41.7 28.6 V35 H38.9 V28.6 A2.5 2.5 0 0 0 33.9 28.6 V35 Z"/>
    <path d="M31.1 35 V28.6 A5.3 5.3 0 0 1 41.7 28.6 V35 H38.9 V28.6 A2.5 2.5 0 0 0 33.9 28.6 V35 Z"/>
    </g>
    <path class="gap" d="M32 30.4 H40.8 A2.6 2.6 0 0 1 43.4 33 V38.2 A2.6 2.6 0 0 1 40.8 40.8 H32 A2.6 2.6 0 0 1 29.4 38.2 V33 A2.6 2.6 0 0 1 32 30.4 Z"/>
    <path d="M32 30.4 H40.8 A2.6 2.6 0 0 1 43.4 33 V38.2 A2.6 2.6 0 0 1 40.8 40.8 H32 A2.6 2.6 0 0 1 29.4 38.2 V33 A2.6 2.6 0 0 1 32 30.4 Z"/>
    <path class="ko" d="M34.7 35.5 A1.7 1.7 0 1 0 38.1 35.5 A1.7 1.7 0 1 0 34.7 35.5 Z"/>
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
    <g data-part="shackle">
    <path d="M32.4 32 V28.6 A4 4 0 0 1 40.4 28.6 V32"/>
    </g>
    <path class="s ac" d="M32 30.4 H40.8 A2.6 2.6 0 0 1 43.4 33 V38.2 A2.6 2.6 0 0 1 40.8 40.8 H32 A2.6 2.6 0 0 1 29.4 38.2 V33 A2.6 2.6 0 0 1 32 30.4 Z"/>
    <circle class="dot" cx="36.4" cy="35.5" r="1.4"/>
    </g>`,
  pen: { 1: [29.6, 7.4] },
  parts: { base: null, ribbon: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
