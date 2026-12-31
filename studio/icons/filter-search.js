// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filter-search", label: "Filter search", group: "Lists & layers", story: "Funnel shakes, lens looks round", color: "#B565F2", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: [41, 7.4], 3: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, stream: "base", funnel: "base", body: "funnel", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 37], amp: 5, cycles: 3, tone: "none", sfx: "rattle", style: "rattle", part: "funnel" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
