// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-plus", label: "Battery plus", group: "Basic devices", story: "Battery drops, plus spins in", color: "#84CC16", accent: "#5B7CFF",
  body: "plastic", size: 0.7,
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
    <path class="sh" d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z" fill="#5B7CFF"/>
    <path d="M32.1 35.45 A1.45 1.45 0 0 1 32.1 32.55 L39.9 32.55 A1.45 1.45 0 0 1 39.9 35.45 Z" fill="#fff"/>
    <path d="M34.55 30.1 A1.45 1.45 0 0 1 37.45 30.1 L37.45 37.9 A1.45 1.45 0 0 1 34.55 37.9 Z" fill="#fff"/>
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
    <path class="gap" d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z"/>
    <path d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z"/>
    <path class="ko" d="M32.1 35.45 A1.45 1.45 0 0 1 32.1 32.55 L39.9 32.55 A1.45 1.45 0 0 1 39.9 35.45 Z"/>
    <path class="ko" d="M34.55 30.1 A1.45 1.45 0 0 1 37.45 30.1 L37.45 37.9 A1.45 1.45 0 0 1 34.55 37.9 Z"/>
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
    <circle class="s ac" cx="36" cy="34" r="8.7"/>
    <path d="M32.1 34 L39.9 34 M36 30.1 L36 37.9"/>
    </g>`,
  pen: { 0: [17, 7.4], 1: 0 },
  parts: { base: null, cell1: "base", cell2: "base", cell3: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "touch", part: "base" },
    { verb: "spin", part: "mark", pivot: [36, 34], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
