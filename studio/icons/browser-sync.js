// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-sync", label: "Browser sync", group: "World & web", story: "Window clicks, arrows turn", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M16.45 24.24 A8.72 8.72 0 0 1 32.29 25.91 L29.55 26.8 A5.84 5.84 0 0 0 18.94 25.68 Z" fill="#ffffff"/>
    <path d="M31.55 32.96 A8.72 8.72 0 0 1 15.71 31.29 L18.45 30.4 A5.84 5.84 0 0 0 29.06 31.52 Z" fill="#ffffff"/>
    <path d="M27.38 27.37 L34.3 24.85 L30.75 31.33 Z" fill="#ffffff"/>
    <path d="M20.62 29.83 L13.7 32.35 L17.25 25.87 Z" fill="#ffffff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="window">
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="ko" d="M4 16.2 H44 V18.4 H4 Z"/>
    <circle class="ko" cx="10.2" cy="12.4" r="1.7"/>
    <circle class="ko" cx="15.8" cy="12.4" r="1.7"/>
    <g data-part="mark">
    <path class="ko" d="M16.31 24.16 A8.88 8.88 0 0 1 32.45 25.86 L29.4 26.84 A5.68 5.68 0 0 0 19.08 25.76 Z"/>
    <path class="ko" d="M31.69 33.04 A8.88 8.88 0 0 1 15.55 31.34 L18.6 30.36 A5.68 5.68 0 0 0 28.92 31.44 Z"/>
    <path class="ko" d="M27.38 27.37 L34.3 24.85 L30.75 31.33 Z"/>
    <path class="ko" d="M20.62 29.83 L13.7 32.35 L17.25 25.87 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path d="M17.16 26.11 A7.28 7.28 0 0 1 31.26 29.11 M34.37 24.41 L31.26 29.11 L27.38 26.65 M30.84 31.09 A7.28 7.28 0 0 1 16.74 28.09 M13.63 32.79 L16.74 28.09 L20.62 30.55"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { verb: "spin", part: "mark", pivot: [24, 28.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
