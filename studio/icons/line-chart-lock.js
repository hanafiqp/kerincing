// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-chart-lock", label: "Line chart lock", group: "Chart actions", story: "Line climbs, lock snaps", color: "#8B6CFF", accent: "#FFC83D", accent2: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [18.8, 7.4], 1: "M11.45 31.21 L19 21.5 L26.5 27 L35.52 14.26" },
  parts: { base: null, leg1: "base", leg2: "leg1", leg3: "leg2", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
