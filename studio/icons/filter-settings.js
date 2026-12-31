// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filter-settings", label: "Filter settings", group: "Lists & layers", story: "Funnel shakes, gear turns", color: "#B565F2", accent: "#FFC83D",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#FFC83D"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 1: [41, 7.4] },
  parts: { base: null, stream: "base", funnel: "base", body: "funnel", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 37], amp: 5, cycles: 3, tone: "none", sfx: "rattle", style: "rattle", part: "funnel" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
