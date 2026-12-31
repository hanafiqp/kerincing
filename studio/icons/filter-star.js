// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filter-star", label: "Filter star", group: "Lists & layers", story: "Funnel shakes, star twirls", color: "#B565F2", accent: "#FFC83D",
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
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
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
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 1: [41, 7.4] },
  parts: { base: null, stream: "base", funnel: "base", body: "funnel", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 37], amp: 5, cycles: 3, tone: "none", sfx: "rattle", style: "rattle", part: "funnel" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
