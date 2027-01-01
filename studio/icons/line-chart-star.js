// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-chart-star", label: "Line chart star", group: "Chart actions", story: "Line climbs, star twirls", color: "#8B6CFF", accent: "#FFC83D", accent2: "#FFC83D",
  body: "ui", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z" fill="#6447E0" transform="translate(0 2)"/>
    <path d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z" fill="#8B6CFF"/>
    <rect class="hl" x="11" y="9.2" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="M10.26 29.15 L17.26 20.15 A2.2 2.2 0 0 1 20.3 19.73 L26 23.9 L33.2 13.73 A2.2 2.2 0 0 1 36.8 16.27 L28.3 28.27 A2.2 2.2 0 0 1 25.2 28.77 L19.42 24.54 L13.74 31.85 A2.2 2.2 0 0 1 10.26 29.15 Z" fill="#ECE6FF"/>
    <g data-part="leg1">
    <g data-part="leg2">
    <g data-part="leg3">
    <circle class="sh" cx="35" cy="16" r="4" fill="#DB9E0F"/>
    <circle cx="35" cy="15" r="4" fill="#FFC83D"/>
    </g>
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
    <path d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z"/>
    <path class="ko" d="M10.26 29.15 L17.26 20.15 A2.2 2.2 0 0 1 20.3 19.73 L26 23.9 L33.2 13.73 A2.2 2.2 0 0 1 36.8 16.27 L28.3 28.27 A2.2 2.2 0 0 1 25.2 28.77 L19.42 24.54 L13.74 31.85 A2.2 2.2 0 0 1 10.26 29.15 Z"/>
    <g data-part="leg1">
    <g data-part="leg2">
    <g data-part="leg3">
    <circle class="ko" cx="35" cy="15" r="5.2"/>
    <circle cx="35" cy="15" r="2.6"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z"/>
    <path class="s lt" d="M10.26 29.15 L17.26 20.15 A2.2 2.2 0 0 1 20.3 19.73 L26 23.9 L33.2 13.73 A2.2 2.2 0 0 1 36.8 16.27 L28.3 28.27 A2.2 2.2 0 0 1 25.2 28.77 L19.42 24.54 L13.74 31.85 A2.2 2.2 0 0 1 10.26 29.15 Z"/>
    <g data-part="leg1">
    <g data-part="leg2">
    <g data-part="leg3">
    <circle class="s a2" cx="35" cy="15" r="4"/>
    </g>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [18.8, 7.4], 1: "M11.45 31.21 L19 21.5 L26.5 27 L35.52 14.26" },
  parts: { base: null, leg1: "base", leg2: "leg1", leg3: "leg2", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
