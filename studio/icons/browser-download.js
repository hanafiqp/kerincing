// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-download", label: "Browser download", group: "World & web", story: "Window clicks, arrow drops in", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M22.25 22.05 A1.75 1.75 0 0 1 25.75 22.05 L25.75 34.22 A1.75 1.75 0 0 1 22.25 34.22 Z" fill="#ffffff"/>
    <path d="M17.79 30.95 A1.75 1.75 0 0 1 20.23 28.44 L25.22 33.27 A1.75 1.75 0 0 1 22.78 35.78 Z" fill="#ffffff"/>
    <path d="M27.77 28.44 A1.75 1.75 0 0 1 30.21 30.95 L25.22 35.78 A1.75 1.75 0 0 1 22.78 33.27 Z" fill="#ffffff"/>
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
    <path class="ko" d="M22.25 22.05 A1.75 1.75 0 0 1 25.75 22.05 L25.75 34.22 A1.75 1.75 0 0 1 22.25 34.22 Z"/>
    <path class="ko" d="M17.79 30.95 A1.75 1.75 0 0 1 20.23 28.44 L25.22 33.27 A1.75 1.75 0 0 1 22.78 35.78 Z"/>
    <path class="ko" d="M27.77 28.44 A1.75 1.75 0 0 1 30.21 30.95 L25.22 35.78 A1.75 1.75 0 0 1 22.78 33.27 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path d="M24 22.05 L24 34.22 M19.01 29.69 L24 34.53 M28.99 29.69 L24 34.53"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { verb: "slide", part: "mark", by: [0, 4.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
