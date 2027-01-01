// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "graduation-cap-user", label: "Graduation cap user", group: "Money states", story: "Cap is thrown, face nods", color: "#5B6BB5", accent: "#20C997", accent2: "#FFBE2E",
  body: "cloth", size: 0.2,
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: "M41 17.7 L41 33.3", 2: [51.8, 6.2], 3: [9.8, 6.8] },
  parts: { base: null, all: "base", tassel: "all", base0: "all", board: "all", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.6], hold: 50, sfx: "cheer", part: "base0" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
