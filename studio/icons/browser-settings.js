// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-settings", label: "Browser settings", group: "Browser & web", story: "Window clicks, gear turns", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M31.31 26.87 L33.77 27.1 L33.77 30.1 L31.31 30.33 L30.39 32.54 L31.96 34.45 L29.85 36.56 L27.94 34.99 L25.73 35.91 L25.5 38.37 L22.5 38.37 L22.27 35.91 L20.06 34.99 L18.15 36.56 L16.04 34.45 L17.61 32.54 L16.69 30.33 L14.23 30.1 L14.23 27.1 L16.69 26.87 L17.61 24.66 L16.04 22.75 L18.15 20.64 L20.06 22.21 L22.27 21.29 L22.5 18.83 L25.5 18.83 L25.73 21.29 L27.94 22.21 L29.85 20.64 L31.96 22.75 L30.39 24.66 Z" fill="#ffffff"/>
    <path d="M20.84 28.6 A3.16 3.16 0 1 0 27.16 28.6 A3.16 3.16 0 1 0 20.84 28.6 Z" fill="#FF6FA5"/>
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
    <path class="ko" d="M31.31 26.87 L33.77 27.1 L33.77 30.1 L31.31 30.33 L30.39 32.54 L31.96 34.45 L29.85 36.56 L27.94 34.99 L25.73 35.91 L25.5 38.37 L22.5 38.37 L22.27 35.91 L20.06 34.99 L18.15 36.56 L16.04 34.45 L17.61 32.54 L16.69 30.33 L14.23 30.1 L14.23 27.1 L16.69 26.87 L17.61 24.66 L16.04 22.75 L18.15 20.64 L20.06 22.21 L22.27 21.29 L22.5 18.83 L25.5 18.83 L25.73 21.29 L27.94 22.21 L29.85 20.64 L31.96 22.75 L30.39 24.66 Z"/>
    <path d="M20.84 28.6 A3.16 3.16 0 1 0 27.16 28.6 A3.16 3.16 0 1 0 20.84 28.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path class="s lt" d="M31.31 26.87 L33.77 27.1 L33.77 30.1 L31.31 30.33 L30.39 32.54 L31.96 34.45 L29.85 36.56 L27.94 34.99 L25.73 35.91 L25.5 38.37 L22.5 38.37 L22.27 35.91 L20.06 34.99 L18.15 36.56 L16.04 34.45 L17.61 32.54 L16.69 30.33 L14.23 30.1 L14.23 27.1 L16.69 26.87 L17.61 24.66 L16.04 22.75 L18.15 20.64 L20.06 22.21 L22.27 21.29 L22.5 18.83 L25.5 18.83 L25.73 21.29 L27.94 22.21 L29.85 20.64 L31.96 22.75 L30.39 24.66 Z"/>
    <circle class="s" cx="24" cy="28.6" r="2.96"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "touch" },
    { verb: "spin", part: "mark", pivot: [24, 28.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
