// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bar-chart-edit", label: "Bar chart edit", group: "Chart actions", story: "Bars grow, pencil scribbles", color: "#3B82F6", accent: "#FF8F4A",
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
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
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
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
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
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [35, 7.4], 1: "M14 27.3 L14 33.7", 3: "M24 20.8 L24 33.7", 5: "M34 14.3 L34 33.7" },
  parts: { base: null, bar1: "base", bar2: "base", bar3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "count", part: "base" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
