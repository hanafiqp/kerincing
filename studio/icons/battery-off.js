// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-off", label: "Battery off", group: "Basic devices", story: "Battery drops, line strikes it out", color: "#84CC16", accent: "#FF5263",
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
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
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
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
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
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [17, 7.4], 1: 0, 5: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, cell1: "base", cell2: "base", cell3: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "touch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
