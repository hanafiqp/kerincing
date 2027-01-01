// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hospital-bed-clock", label: "Hospital bed clock", group: "Care actions", story: "Bed rolls in, hands tick", color: "#3B82F6", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 5: [137, 7.4] },
  parts: { base: null, back: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "rattle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
