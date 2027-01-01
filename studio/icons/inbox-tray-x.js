// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "inbox-tray-x", label: "Inbox tray x", group: "Desk & paper actions", story: "Tray fills, x shakes no", color: "#F783AC", accent: "#FFC83D", accent2: "#E64980",
  body: "paper", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z" fill="#C2255C" transform="translate(0 0)"/>
    <path d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z" fill="#E64980"/>
    <g data-part="letter">
    <rect x="12.5" y="14" width="23" height="23" rx="2" fill="#FFF0F5"/>
    <path d="M14 16 L24 23.5 L34 16" fill="none" stroke="#D6336C" stroke-opacity=".45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path class="sh" d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z" fill="#D6336C" transform="translate(0 1.5)"/>
    <path d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z" fill="#F783AC"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="t2" d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z"/>
    <g data-part="letter">
    <rect class="gap" x="12.5" y="14" width="23" height="23" rx="2"/>
    <rect x="12.5" y="14" width="23" height="23" rx="2"/>
    <path class="ko" d="M15 16 H33 L24 22.8 Z"/>
    </g>
    <path class="gap" d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s a2" d="M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z"/>
    <g data-part="letter">
    <rect class="s lt" x="12.5" y="14" width="23" height="23" rx="2"/>
    <path d="M14 16 L24 23.5 L34 16"/>
    </g>
    <path class="s" d="M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 1: [6.8, 6.4], 3: [78.8, 7.4] },
  parts: { base: null, letter: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
