// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-settings", label: "Search settings", group: "Find & link", story: "Lens looks round, gear turns", color: "#2F9BFF", accent: "#B98CFF",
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
    <path class="sh" d="M44.1 35.32 L46.49 35.54 L46.49 38.46 L44.1 38.68 L43.21 40.83 L44.74 42.68 L42.68 44.74 L40.83 43.21 L38.68 44.1 L38.46 46.49 L35.54 46.49 L35.32 44.1 L33.17 43.21 L31.32 44.74 L29.26 42.68 L30.79 40.83 L29.9 38.68 L27.51 38.46 L27.51 35.54 L29.9 35.32 L30.79 33.17 L29.26 31.32 L31.32 29.26 L33.17 30.79 L35.32 29.9 L35.54 27.51 L38.46 27.51 L38.68 29.9 L40.83 30.79 L42.68 29.26 L44.74 31.32 L43.21 33.17 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M44.1 35.32 L46.49 35.54 L46.49 38.46 L44.1 38.68 L43.21 40.83 L44.74 42.68 L42.68 44.74 L40.83 43.21 L38.68 44.1 L38.46 46.49 L35.54 46.49 L35.32 44.1 L33.17 43.21 L31.32 44.74 L29.26 42.68 L30.79 40.83 L29.9 38.68 L27.51 38.46 L27.51 35.54 L29.9 35.32 L30.79 33.17 L29.26 31.32 L31.32 29.26 L33.17 30.79 L35.32 29.9 L35.54 27.51 L38.46 27.51 L38.68 29.9 L40.83 30.79 L42.68 29.26 L44.74 31.32 L43.21 33.17 Z" fill="#B98CFF"/>
    <path d="M33.93 37 A3.07 3.07 0 1 0 40.07 37 A3.07 3.07 0 1 0 33.93 37 Z" fill="#fff"/>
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
    <path class="gap" d="M44.1 35.32 L46.49 35.54 L46.49 38.46 L44.1 38.68 L43.21 40.83 L44.74 42.68 L42.68 44.74 L40.83 43.21 L38.68 44.1 L38.46 46.49 L35.54 46.49 L35.32 44.1 L33.17 43.21 L31.32 44.74 L29.26 42.68 L30.79 40.83 L29.9 38.68 L27.51 38.46 L27.51 35.54 L29.9 35.32 L30.79 33.17 L29.26 31.32 L31.32 29.26 L33.17 30.79 L35.32 29.9 L35.54 27.51 L38.46 27.51 L38.68 29.9 L40.83 30.79 L42.68 29.26 L44.74 31.32 L43.21 33.17 Z"/>
    <path d="M44.1 35.32 L46.49 35.54 L46.49 38.46 L44.1 38.68 L43.21 40.83 L44.74 42.68 L42.68 44.74 L40.83 43.21 L38.68 44.1 L38.46 46.49 L35.54 46.49 L35.32 44.1 L33.17 43.21 L31.32 44.74 L29.26 42.68 L30.79 40.83 L29.9 38.68 L27.51 38.46 L27.51 35.54 L29.9 35.32 L30.79 33.17 L29.26 31.32 L31.32 29.26 L33.17 30.79 L35.32 29.9 L35.54 27.51 L38.46 27.51 L38.68 29.9 L40.83 30.79 L42.68 29.26 L44.74 31.32 L43.21 33.17 Z"/>
    <path class="ko" d="M33.93 37 A3.07 3.07 0 1 0 40.07 37 A3.07 3.07 0 1 0 33.93 37 Z"/>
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
    <path class="s ac" d="M44.1 35.32 L46.49 35.54 L46.49 38.46 L44.1 38.68 L43.21 40.83 L44.74 42.68 L42.68 44.74 L40.83 43.21 L38.68 44.1 L38.46 46.49 L35.54 46.49 L35.32 44.1 L33.17 43.21 L31.32 44.74 L29.26 42.68 L30.79 40.83 L29.9 38.68 L27.51 38.46 L27.51 35.54 L29.9 35.32 L30.79 33.17 L29.26 31.32 L31.32 29.26 L33.17 30.79 L35.32 29.9 L35.54 27.51 L38.46 27.51 L38.68 29.9 L40.83 30.79 L42.68 29.26 L44.74 31.32 L43.21 33.17 Z"/>
    <circle class="s lt" cx="37" cy="37" r="2.88"/>
    </g>`,
  pen: { 0: "M42.4 42.4 L25.6 25.6", 1: [45.2, 6.2], 2: 0 },
  parts: { base: null, glass: "base", glint: "glass", mark: null },
  motion: [
    { verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base" },
    { verb: "spin", part: "mark", pivot: [37, 37], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
