// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "restaurant-front-heart", label: "Restaurant front heart", group: "Stays", story: "Door swings, heart beats", color: "#4CAF50", accent: "#FF5C93",
  body: "stone", size: 4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8.5 20 H39.5 A2.5 2.5 0 0 1 42 22.5 V44 H6 V22.5 A2.5 2.5 0 0 1 8.5 20 Z" fill="#2E8B36" transform="translate(0 1.4)"/>
    <path d="M8.5 20 H39.5 A2.5 2.5 0 0 1 42 22.5 V44 H6 V22.5 A2.5 2.5 0 0 1 8.5 20 Z" fill="#4CAF50"/>
    <path d="M9 38.5 V30 A4.25 4.25 0 0 1 17.5 30 V38.5 Z" fill="#E2F5DF"/>
    <path d="M30.5 38.5 V30 A4.25 4.25 0 0 1 39 30 V38.5 Z" fill="#E2F5DF"/>
    <path d="M20.5 44 V31.5 A3.5 3.5 0 0 1 27.5 31.5 V44 Z" fill="#E2F5DF"/>
    <path d="M19 17.5 A5 5 0 0 1 29 17.5 Z" fill="#B8C2CC"/>
    <path data-part="dish" d="M19 17.5 A5 5 0 0 1 29 17.5 Z" fill="#FFD84D" opacity="0"/>
    <g data-part="lid">
    <path class="sh" d="M16 17.5 A8 8 0 0 1 22.5 9.6 V8.5 A1.5 1.5 0 0 1 25.5 8.5 V9.6 A8 8 0 0 1 32 17.5 Z" fill="#B8C2CC" transform="translate(0 0.8)"/>
    <path d="M16 17.5 A8 8 0 0 1 22.5 9.6 V8.5 A1.5 1.5 0 0 1 25.5 8.5 V9.6 A8 8 0 0 1 32 17.5 Z" fill="#E8EDF2"/>
    <path class="hl" d="M19 15.5 A5.5 5.5 0 0 1 21.5 11.8" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
    </g>
    <path class="sh" d="M14.5 17 H33.5 A2 2 0 0 1 35.5 19 A2 2 0 0 1 33.5 21 H14.5 A2 2 0 0 1 12.5 19 A2 2 0 0 1 14.5 17 Z" fill="#B8C2CC" transform="translate(0 1)"/>
    <path d="M14.5 17 H33.5 A2 2 0 0 1 35.5 19 A2 2 0 0 1 33.5 21 H14.5 A2 2 0 0 1 12.5 19 A2 2 0 0 1 14.5 17 Z" fill="#E8EDF2"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8.5 20 H39.5 A2.5 2.5 0 0 1 42 22.5 V44 H6 V22.5 A2.5 2.5 0 0 1 8.5 20 Z"/>
    <path class="ko" d="M9 38.5 V30 A4.25 4.25 0 0 1 17.5 30 V38.5 Z"/>
    <path class="ko" d="M30.5 38.5 V30 A4.25 4.25 0 0 1 39 30 V38.5 Z"/>
    <path class="ko" d="M20.5 44 V31.5 A3.5 3.5 0 0 1 27.5 31.5 V44 Z"/>
    <path data-part="dish" d="M19 17.5 A5 5 0 0 1 29 17.5 Z" opacity="0"/>
    <g data-part="lid">
    <path d="M16 17.5 A8 8 0 0 1 22.5 9.6 V8.5 A1.5 1.5 0 0 1 25.5 8.5 V9.6 A8 8 0 0 1 32 17.5 Z"/>
    </g>
    <rect class="gap" x="12.5" y="17" width="23" height="4" rx="2"/>
    <rect x="12.5" y="17" width="23" height="4" rx="2"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M8.5 20 H39.5 A2.5 2.5 0 0 1 42 22.5 V44 H6 V22.5 A2.5 2.5 0 0 1 8.5 20 Z"/>
    <path class="s lt" d="M9 38.5 V30 A4.25 4.25 0 0 1 17.5 30 V38.5 Z"/>
    <path class="s lt" d="M30.5 38.5 V30 A4.25 4.25 0 0 1 39 30 V38.5 Z"/>
    <path class="s lt" d="M20.5 44 V31.5 A3.5 3.5 0 0 1 27.5 31.5 V44 Z"/>
    <path data-part="dish" class="lit" d="M19 17.5 A5 5 0 0 1 29 17.5 Z" opacity="0"/>
    <g data-part="lid">
    <path class="s lt" d="M16 17.5 A8 8 0 0 1 22.5 9.6 V8.5 A1.5 1.5 0 0 1 25.5 8.5 V9.6 A8 8 0 0 1 32 17.5 Z"/>
    </g>
    <rect class="s" x="12.5" y="17" width="23" height="4" rx="2"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 0: [83, 7.4], 6: "M34.2 19 L13.8 19" },
  parts: { base: null, lid: "base", dish: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "bike-bell", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
