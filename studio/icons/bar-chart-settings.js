// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bar-chart-settings", label: "Bar chart settings", group: "Chart actions", story: "Bars grow, gear turns", color: "#3B82F6", accent: "#B98CFF",
  body: "ui", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z" fill="#2563D6" transform="translate(0 2)"/>
    <path d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z" fill="#3B82F6"/>
    <rect class="hl" x="11" y="9.2" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path class="dt" d="M13 21 L23 15.5 L28 18 L36 10.5" fill="none" stroke="#D3E3FF" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="10.5" y="26" width="7" height="9" rx="2" fill="#D3E3FF"/>
    <rect data-part="bar1" x="10.5" y="26" width="7" height="9" rx="2" fill="#FFD23F" opacity="0"/>
    <rect x="20.5" y="19.5" width="7" height="15.5" rx="2" fill="#D3E3FF"/>
    <rect data-part="bar2" x="20.5" y="19.5" width="7" height="15.5" rx="2" fill="#FFD23F" opacity="0"/>
    <rect x="30.5" y="13" width="7" height="22" rx="2" fill="#D3E3FF"/>
    <rect data-part="bar3" x="30.5" y="13" width="7" height="22" rx="2" fill="#FFD23F" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z"/>
    <rect class="ko" x="10.5" y="26" width="7" height="9" rx="2"/>
    <rect data-part="bar1" x="12.1" y="27.6" width="3.8" height="5.8" rx="1.2" opacity="0"/>
    <rect class="ko" x="20.5" y="19.5" width="7" height="15.5" rx="2"/>
    <rect data-part="bar2" x="22.1" y="21.1" width="3.8" height="12.3" rx="1.2" opacity="0"/>
    <rect class="ko" x="30.5" y="13" width="7" height="22" rx="2"/>
    <rect data-part="bar3" x="32.1" y="14.6" width="3.8" height="18.8" rx="1.2" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z"/>
    <rect class="s lt" x="10.5" y="26" width="7" height="9" rx="2"/>
    <rect data-part="bar1" class="lit" x="12.3" y="27.8" width="3.4" height="5.4" rx="1.1" opacity="0"/>
    <rect class="s lt" x="20.5" y="19.5" width="7" height="15.5" rx="2"/>
    <rect data-part="bar2" class="lit" x="22.3" y="21.3" width="3.4" height="11.9" rx="1.1" opacity="0"/>
    <rect class="s lt" x="30.5" y="13" width="7" height="22" rx="2"/>
    <rect data-part="bar3" class="lit" x="32.3" y="14.8" width="3.4" height="18.4" rx="1.1" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [35.6, 7.4], 1: "M14 27.3 L14 33.7", 3: "M24 20.8 L24 33.7", 5: "M34 14.3 L34 33.7" },
  parts: { base: null, bar1: "base", bar2: "base", bar3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "count", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
