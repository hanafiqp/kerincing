// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hospital-bed-check", label: "Hospital bed check", group: "Care actions", story: "Bed rolls in, check lands", color: "#3B82F6", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 5: [137, 7.4] },
  parts: { base: null, back: "base", mark: null },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "rattle", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
