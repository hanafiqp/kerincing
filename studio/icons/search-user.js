// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-user", label: "Search user", group: "Basic tools", story: "Lens looks round, face nods", color: "#2F9BFF", accent: "#20C997",
  body: "glass", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="glass">
    <path class="sh" d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z" fill="#D98A00" transform="translate(0 1.4)"/>
    <path d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z" fill="#FFB020"/>
    <path class="dt" d="M34 34 L37 37" fill="none" stroke="#D98A00" stroke-width="1.6" stroke-linecap="round"/>
    <path class="sh" d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z" fill-rule="evenodd" fill="#1A74D1" transform="translate(0 1.6)"/>
    <path d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z" fill-rule="evenodd" fill="#2F9BFF"/>
    <path d="M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z" fill="#DDF0FF"/>
    <path class="hl" d="M11.5 16 A8 8 0 0 1 16 11" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
    <path data-part="glint" d="M14.5 10.5 Q15.2 14.3 19 15 Q15.2 15.7 14.5 19.5 Q13.8 15.7 10 15 Q13.8 14.3 14.5 10.5 Z" fill="#fff" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.68 45.58 V44.28 A6.24 6.24 0 0 1 34.92 38.56 H39.08 A6.24 6.24 0 0 1 45.32 44.28 V45.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M28.68 45.58 V44.28 A6.24 6.24 0 0 1 34.92 38.56 H39.08 A6.24 6.24 0 0 1 45.32 44.28 V45.58 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M32.71 32.58 A4.29 4.29 0 1 0 41.29 32.58 A4.29 4.29 0 1 0 32.71 32.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M32.71 32.58 A4.29 4.29 0 1 0 41.29 32.58 A4.29 4.29 0 1 0 32.71 32.58 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="glass">
    <path d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z"/>
    <path class="gap" d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z"/>
    <path d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z"/>
    <path class="ko" d="M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z"/>
    <path data-part="glint" d="M14.5 10.5 Q15.2 14.3 19 15 Q15.2 15.7 14.5 19.5 Q13.8 15.7 10 15 Q13.8 14.3 14.5 10.5 Z" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.68 45.58 V44.28 A6.24 6.24 0 0 1 34.92 38.56 H39.08 A6.24 6.24 0 0 1 45.32 44.28 V45.58 Z"/>
    <path d="M28.68 45.58 V44.28 A6.24 6.24 0 0 1 34.92 38.56 H39.08 A6.24 6.24 0 0 1 45.32 44.28 V45.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M32.71 32.58 A4.29 4.29 0 1 0 41.29 32.58 A4.29 4.29 0 1 0 32.71 32.58 Z"/>
    <path d="M32.71 32.58 A4.29 4.29 0 1 0 41.29 32.58 A4.29 4.29 0 1 0 32.71 32.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="glass">
    <path class="s" d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z"/>
    <path class="s" d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z"/>
    <path class="s lt" d="M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z"/>
    <path class="dt" d="M13 18 A6 6 0 0 1 16 13.4"/>
    <path data-part="glint" d="M14.5 11 V19 M10.5 15 H18.5" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.68 45.58 V44.28 A6.24 6.24 0 0 1 34.92 38.56 H39.08 A6.24 6.24 0 0 1 45.32 44.28 V45.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M32.71 32.58 A4.29 4.29 0 1 0 41.29 32.58 A4.29 4.29 0 1 0 32.71 32.58 Z"/>
    </g>
    </g>`,
  pen: { 0: "M42.4 42.4 L25.6 25.6", 1: [45.2, 6.2], 2: 0 },
  parts: { base: null, glass: "base", glint: "glass", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base", sfx: "touch" },
    { verb: "ring", part: "face", pivot: [37, 37], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
