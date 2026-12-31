// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "graduation-cap-search", label: "Graduation cap search", group: "Work & school", story: "Cap is thrown, lens looks round", color: "#5B6BB5", accent: "#46C8FF", accent2: "#FFBE2E",
  body: "cloth", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="tassel">
    <path class="sh" d="M39.2 18 A1.8 1.8 0 0 1 42.8 18 L42.8 33 A1.8 1.8 0 0 1 39.2 33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M39.2 18 A1.8 1.8 0 0 1 42.8 18 L42.8 33 A1.8 1.8 0 0 1 39.2 33 Z" fill="#FFBE2E"/>
    <path class="sh" d="M37.2 35.6 A3.8 3.8 0 1 0 44.8 35.6 A3.8 3.8 0 1 0 37.2 35.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M37.2 35.6 A3.8 3.8 0 1 0 44.8 35.6 A3.8 3.8 0 1 0 37.2 35.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="base0">
    <path class="sh" d="M12 23 H36 V34 C32 40 16 40 12 34 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M12 23 H36 V34 C32 40 16 40 12 34 Z" fill="#5B6BB5"/>
    </g>
    <g data-part="board">
    <path class="sh" d="M22.6 7 A3.4 3.4 0 0 1 25.4 7 L44 15.4 A2 2 0 0 1 44 19 L25.4 27.6 A3.4 3.4 0 0 1 22.6 27.6 L4 19 A2 2 0 0 1 4 15.4 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M22.6 7 A3.4 3.4 0 0 1 25.4 7 L44 15.4 A2 2 0 0 1 44 19 L25.4 27.6 A3.4 3.4 0 0 1 22.6 27.6 L4 19 A2 2 0 0 1 4 15.4 Z" fill="#5B6BB5"/>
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
    <g data-part="all">
    <g data-part="tassel">
    <path class="gap" d="M39.2 18 A1.8 1.8 0 0 1 42.8 18 L42.8 33 A1.8 1.8 0 0 1 39.2 33 Z"/>
    <path d="M39.2 18 A1.8 1.8 0 0 1 42.8 18 L42.8 33 A1.8 1.8 0 0 1 39.2 33 Z"/>
    <path class="gap" d="M37.2 35.6 A3.8 3.8 0 1 0 44.8 35.6 A3.8 3.8 0 1 0 37.2 35.6 Z"/>
    <path d="M37.2 35.6 A3.8 3.8 0 1 0 44.8 35.6 A3.8 3.8 0 1 0 37.2 35.6 Z"/>
    </g>
    <g data-part="base0">
    <path class="gap" d="M12 23 H36 V34 C32 40 16 40 12 34 Z"/>
    <path d="M12 23 H36 V34 C32 40 16 40 12 34 Z"/>
    </g>
    <g data-part="board">
    <path class="gap" d="M22.6 7 A3.4 3.4 0 0 1 25.4 7 L44 15.4 A2 2 0 0 1 44 19 L25.4 27.6 A3.4 3.4 0 0 1 22.6 27.6 L4 19 A2 2 0 0 1 4 15.4 Z"/>
    <path d="M22.6 7 A3.4 3.4 0 0 1 25.4 7 L44 15.4 A2 2 0 0 1 44 19 L25.4 27.6 A3.4 3.4 0 0 1 22.6 27.6 L4 19 A2 2 0 0 1 4 15.4 Z"/>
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
    <g data-part="all">
    <g data-part="tassel">
    <path class="s a2" d="M39.2 18 A1.8 1.8 0 0 1 42.8 18 L42.8 33 A1.8 1.8 0 0 1 39.2 33 Z"/>
    <path class="s a2" d="M37.2 35.6 A3.8 3.8 0 1 0 44.8 35.6 A3.8 3.8 0 1 0 37.2 35.6 Z"/>
    </g>
    <g data-part="base0">
    <path class="s" d="M12 23 H36 V34 C32 40 16 40 12 34 Z"/>
    </g>
    <g data-part="board">
    <path class="s" d="M22.6 7 A3.4 3.4 0 0 1 25.4 7 L44 15.4 A2 2 0 0 1 44 19 L25.4 27.6 A3.4 3.4 0 0 1 22.6 27.6 L4 19 A2 2 0 0 1 4 15.4 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M41 17.7 L41 33.3", 2: [50.6, 6.2], 3: [9.8, 6.8], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, all: "base", tassel: "all", base0: "all", board: "all", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "base0" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
