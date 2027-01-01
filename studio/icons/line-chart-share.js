// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-chart-share", label: "Line chart share", group: "Chart actions", story: "Line climbs, share spreads", color: "#8B6CFF", accent: "#3F9BFF", accent2: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z" fill="#fff"/>
    <path d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z" fill="#fff"/>
    <path d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z" fill="#fff"/>
    <path d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z"/>
    <path class="ko" d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z"/>
    <path class="ko" d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z"/>
    <path class="ko" d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M38.5 31.6 L32.7 34.6 L38.5 37.6"/>
    <circle class="s lt" cx="38.5" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.7" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.5" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 0: [18.8, 7.4], 1: "M11.45 31.21 L19 21.5 L26.5 27 L35.52 14.26" },
  parts: { base: null, leg1: "base", leg2: "leg1", leg3: "leg2", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
