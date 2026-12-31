// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "restaurant-front-plus", label: "Restaurant front plus", group: "Stays", story: "Door swings, plus spins in", color: "#4CAF50", accent: "#5B7CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [83, 7.4], 6: "M34.2 19 L13.8 19" },
  parts: { base: null, lid: "base", dish: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "bike-bell", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
