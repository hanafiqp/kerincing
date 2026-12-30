// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-code", label: "Search code", group: "Basic tools", story: "Lens looks round, brackets type", color: "#2F9BFF", accent: "#B98CFF",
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
    <path class="sh" d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z" fill="#B98CFF"/>
    <path d="M34.06 33.09 A1.45 1.45 0 0 1 36.14 35.11 L33.34 38.01 A1.45 1.45 0 0 1 31.26 35.99 Z" fill="#fff"/>
    <path d="M31.26 38.01 A1.45 1.45 0 0 1 33.34 35.99 L36.14 38.89 A1.45 1.45 0 0 1 34.06 40.91 Z" fill="#fff"/>
    <path d="M37.86 35.11 A1.45 1.45 0 0 1 39.94 33.09 L42.74 35.99 A1.45 1.45 0 0 1 40.66 38.01 Z" fill="#fff"/>
    <path d="M40.66 35.99 A1.45 1.45 0 0 1 42.74 38.01 L39.94 40.91 A1.45 1.45 0 0 1 37.86 38.89 Z" fill="#fff"/>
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
    <path class="gap" d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z"/>
    <path d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z"/>
    <path class="ko" d="M34.06 33.09 A1.45 1.45 0 0 1 36.14 35.11 L33.34 38.01 A1.45 1.45 0 0 1 31.26 35.99 Z"/>
    <path class="ko" d="M31.26 38.01 A1.45 1.45 0 0 1 33.34 35.99 L36.14 38.89 A1.45 1.45 0 0 1 34.06 40.91 Z"/>
    <path class="ko" d="M37.86 35.11 A1.45 1.45 0 0 1 39.94 33.09 L42.74 35.99 A1.45 1.45 0 0 1 40.66 38.01 Z"/>
    <path class="ko" d="M40.66 35.99 A1.45 1.45 0 0 1 42.74 38.01 L39.94 40.91 A1.45 1.45 0 0 1 37.86 38.89 Z"/>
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
    <circle class="s ac" cx="37" cy="37" r="8.7"/>
    <path d="M35.1 34.1 L32.3 37 L35.1 39.9 M38.9 34.1 L41.7 37 L38.9 39.9"/>
    </g>`,
  pen: { 0: "M42.4 42.4 L25.6 25.6", 1: [45.2, 6.2], 2: 0, 5: [46.4, 6.2] },
  parts: { base: null, glass: "base", glint: "glass", mark: null },
  motion: [
    { verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base", sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
