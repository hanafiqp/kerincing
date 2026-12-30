// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filter-off", label: "Filter off", group: "Basic tools", story: "Funnel shakes, line strikes it out", color: "#B565F2", accent: "#FF5263",
  body: "plastic", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect data-part="stream" x="22.5" y="38.5" width="3" height="5.5" rx="1.5" fill="#8E3FD0" opacity="0"/>
    <g data-part="funnel">
    <g data-part="body">
    <path class="sh" d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z" fill="#8E3FD0" transform="translate(0 1.6)"/>
    <path d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z" fill="#B565F2"/>
    <rect class="dt" x="11" y="8" width="26" height="2" rx="1" fill="#F1E1FF" opacity=".7"/>
    <rect class="hl" x="21" y="27" width="2" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect data-part="stream" x="22.5" y="38.5" width="3" height="5.5" rx="1.5" opacity="0"/>
    <g data-part="funnel">
    <g data-part="body">
    <path d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z"/>
    <rect class="ko dt" x="11" y="8" width="26" height="2" rx="1"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="stream" d="M24 40 V43.5" opacity="0"/>
    <g data-part="funnel">
    <g data-part="body">
    <path class="s" d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z"/>
    <path class="dt" d="M12 9 H36"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 1: [41, 7.4], 3: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, stream: "base", funnel: "base", body: "funnel", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 37], amp: 5, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "funnel" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
