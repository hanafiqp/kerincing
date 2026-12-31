// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crow", label: "Crow", group: "Play & wonders", story: "Flies off with something shiny", color: "#5B6BB5", accent: "#FFBE2E",
  body: "creature", size: 0.5,
  glass: { front: ["bird"], back: ["beak", "legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="beak">
    <path class="sh" d="M4 14 L15 9 V18 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4 14 L15 9 V18 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bird">
    <path class="sh" d="M12 14 C13 6 23 5 26 12 C28 18 36 22 40 30 L45 40 L35 37 C28 40 17 38 14 29 C12 24 11 18 12 14 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M12 14 C13 6 23 5 26 12 C28 18 36 22 40 30 L45 40 L35 37 C28 40 17 38 14 29 C12 24 11 18 12 14 Z" fill="#5B6BB5"/>
    <path d="M22 24 L28 31 L35 32" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19" cy="13" r="1.9" fill="#fff"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M20.31 35.79 A1.7 1.7 0 0 1 23.69 36.21 L22.69 44.21 A1.7 1.7 0 0 1 19.31 43.79 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.31 35.79 A1.7 1.7 0 0 1 23.69 36.21 L22.69 44.21 A1.7 1.7 0 0 1 19.31 43.79 Z" fill="#FFBE2E"/>
    <path class="sh" d="M26.3 36 A1.7 1.7 0 0 1 29.7 36 L29.7 44 A1.7 1.7 0 0 1 26.3 44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26.3 36 A1.7 1.7 0 0 1 29.7 36 L29.7 44 A1.7 1.7 0 0 1 26.3 44 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="beak">
    <path class="gap" d="M4 14 L15 9 V18 Z"/>
    <path d="M4 14 L15 9 V18 Z"/>
    </g>
    <g data-part="bird">
    <path class="gap" d="M12 14 C13 6 23 5 26 12 C28 18 36 22 40 30 L45 40 L35 37 C28 40 17 38 14 29 C12 24 11 18 12 14 Z"/>
    <path d="M12 14 C13 6 23 5 26 12 C28 18 36 22 40 30 L45 40 L35 37 C28 40 17 38 14 29 C12 24 11 18 12 14 Z"/>
    <path class="ko" d="M21.91 24.07 Q20.85 24.98 21.76 26.05 L26.7 31.81 Q27.22 32.42 28.01 32.53 L33.4 33.3 Q34.79 33.5 34.98 32.11 L35.02 31.89 Q35.21 30.5 33.83 30.31 L29.57 29.7 Q28.78 29.58 28.26 28.98 L24.06 24.08 Q23.15 23.02 22.09 23.93 Z"/>
    <circle class="ko" cx="19" cy="13" r="1.9"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M20.31 35.79 A1.7 1.7 0 0 1 23.69 36.21 L22.69 44.21 A1.7 1.7 0 0 1 19.31 43.79 Z"/>
    <path d="M20.31 35.79 A1.7 1.7 0 0 1 23.69 36.21 L22.69 44.21 A1.7 1.7 0 0 1 19.31 43.79 Z"/>
    <path class="gap" d="M26.3 36 A1.7 1.7 0 0 1 29.7 36 L29.7 44 A1.7 1.7 0 0 1 26.3 44 Z"/>
    <path d="M26.3 36 A1.7 1.7 0 0 1 29.7 36 L29.7 44 A1.7 1.7 0 0 1 26.3 44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="beak">
    <path class="s ac" d="M4 14 L15 9 V18 Z"/>
    </g>
    <g data-part="bird">
    <path class="s" d="M12 14 C13 6 23 5 26 12 C28 18 36 22 40 30 L45 40 L35 37 C28 40 17 38 14 29 C12 24 11 18 12 14 Z"/>
    <path d="M22 24 L28 31 L35 32"/>
    <circle class="dot" cx="19" cy="13" r="1.61"/>
    </g>
    <g data-part="legs">
    <path class="s ac" d="M20.31 35.79 A1.7 1.7 0 0 1 23.69 36.21 L22.69 44.21 A1.7 1.7 0 0 1 19.31 43.79 Z"/>
    <path class="s ac" d="M26.3 36 A1.7 1.7 0 0 1 29.7 36 L29.7 44 A1.7 1.7 0 0 1 26.3 44 Z"/>
    </g>
    </g>`,
  pen: { 1: [27.2, 7.2], 4: "M22.02 35.8 L20.98 44.2", 5: "M28 35.8 L28 44.2" },
  parts: { all: null, beak: "all", bird: "all", legs: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "flap" },
  ],
};
