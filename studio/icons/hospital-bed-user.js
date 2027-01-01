// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hospital-bed-user", label: "Hospital bed user", group: "Care actions", story: "Bed rolls in, face nods", color: "#3B82F6", accent: "#20C997",
  body: "metal", size: 2.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <circle cx="12" cy="40.5" r="3.5" fill="#3A4560"/>
    <circle cx="36" cy="40.5" r="3.5" fill="#3A4560"/>
    <circle class="dt" cx="12" cy="40.5" r="1.2" fill="#DCEAFF"/>
    <circle class="dt" cx="36" cy="40.5" r="1.2" fill="#DCEAFF"/>
    <g data-part="back">
    <path class="sh" d="M10 22 H24.5 V31 H10 Z" fill="#E8DCC6" transform="translate(0 1)"/>
    <path d="M10 22 H24.5 V31 H10 Z" fill="#FFF8EC"/>
    <path d="M13.5 16.5 H19 A2.5 2.5 0 0 1 21.5 19 V22 H11 V19 A2.5 2.5 0 0 1 13.5 16.5 Z" fill="#fff"/>
    </g>
    <path class="sh" d="M24.5 22 H38 V31 H24.5 Z" fill="#E8DCC6" transform="translate(0 1)"/>
    <path d="M24.5 22 H38 V31 H24.5 Z" fill="#FFF8EC"/>
    <path class="sh" d="M5 13.5 A2.5 2.5 0 0 1 10 13.5 V31 H38 V21.5 A2.5 2.5 0 0 1 43 21.5 V35 A2 2 0 0 1 41 37 H7 A2 2 0 0 1 5 35 Z" fill="#2563D0" transform="translate(0 1.2)"/>
    <path d="M5 13.5 A2.5 2.5 0 0 1 10 13.5 V31 H38 V21.5 A2.5 2.5 0 0 1 43 21.5 V35 A2 2 0 0 1 41 37 H7 A2 2 0 0 1 5 35 Z" fill="#3B82F6"/>
    <rect class="dt" x="28" y="32" width="8" height="1.6" rx=".8" fill="#DCEAFF"/>
    <rect class="hl" x="12" y="32.5" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <circle class="gap" cx="12" cy="40.5" r="3.5"/>
    <circle cx="12" cy="40.5" r="3.5"/>
    <circle class="gap" cx="36" cy="40.5" r="3.5"/>
    <circle cx="36" cy="40.5" r="3.5"/>
    <g data-part="back">
    <path d="M10 22 H24.5 V31 H10 Z"/>
    <path class="gap" d="M13.5 16.5 H19 A2.5 2.5 0 0 1 21.5 19 V22 H11 V19 A2.5 2.5 0 0 1 13.5 16.5 Z"/>
    <path d="M13.5 16.5 H19 A2.5 2.5 0 0 1 21.5 19 V22 H11 V19 A2.5 2.5 0 0 1 13.5 16.5 Z"/>
    </g>
    <path class="gap" d="M24.5 22 H38 V31 H24.5 Z"/>
    <path d="M24.5 22 H38 V31 H24.5 Z"/>
    <path class="gap" d="M5 13.5 A2.5 2.5 0 0 1 10 13.5 V31 H38 V21.5 A2.5 2.5 0 0 1 43 21.5 V35 A2 2 0 0 1 41 37 H7 A2 2 0 0 1 5 35 Z"/>
    <path d="M5 13.5 A2.5 2.5 0 0 1 10 13.5 V31 H38 V21.5 A2.5 2.5 0 0 1 43 21.5 V35 A2 2 0 0 1 41 37 H7 A2 2 0 0 1 5 35 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <circle class="s" cx="12" cy="40.5" r="3.5"/>
    <circle class="s" cx="36" cy="40.5" r="3.5"/>
    <g data-part="back">
    <path class="s lt" d="M10 22 H24.5 V31 H10 Z"/>
    <path class="s lt" d="M13.5 16.5 H19 A2.5 2.5 0 0 1 21.5 19 V22 H11 V19 A2.5 2.5 0 0 1 13.5 16.5 Z"/>
    </g>
    <path class="s lt" d="M24.5 22 H38 V31 H24.5 Z"/>
    <path class="s" d="M5 13.5 A2.5 2.5 0 0 1 10 13.5 V31 H38 V21.5 A2.5 2.5 0 0 1 43 21.5 V35 A2 2 0 0 1 41 37 H7 A2 2 0 0 1 5 35 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 5: [68.6, 7.4] },
  parts: { base: null, back: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "rattle", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
