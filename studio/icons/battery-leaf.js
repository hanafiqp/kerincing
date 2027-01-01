// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-leaf", label: "Battery leaf", group: "Device states", story: "Cells fill up, leaf flutters", color: "#84CC16", accent: "#2FC274",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#5F9A0B" transform="translate(0 2)"/>
    <path d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#84CC16"/>
    <rect x="7.5" y="16.5" width="29" height="15" rx="3" fill="#EAF8CF"/>
    <rect data-part="cell1" fill="#65A30D" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" fill="#65A30D" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" fill="#65A30D" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect class="hl" x="9" y="14.2" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M33.8 36.8 Q33.25 36.25 32.69 36.8 L31.6 37.89 Q31.05 38.45 31.6 39 L31.6 39 Q32.15 39.55 32.71 39 L33.8 37.91 Q34.35 37.35 33.8 36.8 Z" fill="#fff"/>
    <path d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z M34.3 36 Q34.87 36.53 35.41 35.96 L37.04 34.21 Q37.57 33.63 37 33.1 L37 33.1 Q36.43 32.57 35.89 33.14 L34.26 34.89 Q33.73 35.47 34.3 36 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <rect class="ko" x="7.5" y="16.5" width="29" height="15" rx="3"/>
    <rect data-part="cell1" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M33.8 36.8 Q33.25 36.25 32.69 36.8 L31.6 37.89 Q31.05 38.45 31.6 39 L31.6 39 Q32.15 39.55 32.71 39 L33.8 37.91 Q34.35 37.35 33.8 36.8 Z"/>
    <path class="ko" d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z M34.3 36 Q34.87 36.53 35.41 35.96 L37.04 34.21 Q37.57 33.63 37 33.1 L37 33.1 Q36.43 32.57 35.89 33.14 L34.26 34.89 Q33.73 35.47 34.3 36 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <rect class="s lt" x="7.5" y="16.5" width="29" height="15" rx="3"/>
    <rect data-part="cell1" class="s" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" class="s" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" class="s" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z"/>
    <path d="M33.8 36.8 L31.6 39 M37 33.1 L34.3 36"/>
    </g>`,
  pen: { 0: [17, 7.4], 1: 0 },
  parts: { base: null, cell1: "base", cell2: "base", cell3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150 },
  ],
};
