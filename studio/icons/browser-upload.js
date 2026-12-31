// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-upload", label: "Browser upload", group: "World & web", story: "Window clicks, arrow flies up", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M25.75 35.15 A1.75 1.75 0 0 1 22.25 35.15 L22.25 22.98 A1.75 1.75 0 0 1 25.75 22.98 Z" fill="#ffffff"/>
    <path d="M20.23 28.76 A1.75 1.75 0 0 1 17.79 26.25 L22.78 21.42 A1.75 1.75 0 0 1 25.22 23.93 Z" fill="#ffffff"/>
    <path d="M30.21 26.25 A1.75 1.75 0 0 1 27.77 28.76 L22.78 23.93 A1.75 1.75 0 0 1 25.22 21.42 Z" fill="#ffffff"/>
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
    <path class="ko" d="M25.75 35.15 A1.75 1.75 0 0 1 22.25 35.15 L22.25 22.98 A1.75 1.75 0 0 1 25.75 22.98 Z"/>
    <path class="ko" d="M20.23 28.76 A1.75 1.75 0 0 1 17.79 26.25 L22.78 21.42 A1.75 1.75 0 0 1 25.22 23.93 Z"/>
    <path class="ko" d="M30.21 26.25 A1.75 1.75 0 0 1 27.77 28.76 L22.78 23.93 A1.75 1.75 0 0 1 25.22 21.42 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path d="M24 35.15 L24 22.98 M19.01 27.51 L24 22.67 M28.99 27.51 L24 22.67"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { verb: "slide", part: "mark", by: [0, -5], hold: 80, sfx: "sent", delay: 150 },
  ],
};
