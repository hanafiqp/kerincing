// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-lock", label: "Browser lock", group: "Browser & web", story: "Window clicks, lock snaps", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M18.07 31.95 V24.8 A5.93 5.93 0 0 1 29.93 24.8 V31.95 H26.8 V24.8 A2.8 2.8 0 0 0 21.2 24.8 V31.95 Z" fill="#ffffff"/>
    </g>
    <path d="M19.08 26.81 H28.92 A2.91 2.91 0 0 1 31.83 29.72 V35.53 A2.91 2.91 0 0 1 28.92 38.44 H19.08 A2.91 2.91 0 0 1 16.17 35.53 V29.72 A2.91 2.91 0 0 1 19.08 26.81 Z" fill="#ffffff"/>
    <path d="M22.21 32.51 A1.79 1.79 0 1 0 25.79 32.51 A1.79 1.79 0 1 0 22.21 32.51 Z" fill="#FF6FA5"/>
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
    <g data-part="shackle">
    <path class="ko" d="M18.07 31.95 V24.8 A5.93 5.93 0 0 1 29.93 24.8 V31.95 H26.8 V24.8 A2.8 2.8 0 0 0 21.2 24.8 V31.95 Z"/>
    </g>
    <path class="ko" d="M19.08 26.81 H28.92 A2.91 2.91 0 0 1 31.83 29.72 V35.53 A2.91 2.91 0 0 1 28.92 38.44 H19.08 A2.91 2.91 0 0 1 16.17 35.53 V29.72 A2.91 2.91 0 0 1 19.08 26.81 Z"/>
    <path d="M22.1 32.51 A1.9 1.9 0 1 0 25.9 32.51 A1.9 1.9 0 1 0 22.1 32.51 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M19.53 28.6 V24.8 A4.47 4.47 0 0 1 28.47 24.8 V28.6"/>
    </g>
    <path class="s lt" d="M19.08 26.81 H28.92 A2.91 2.91 0 0 1 31.83 29.72 V35.53 A2.91 2.91 0 0 1 28.92 38.44 H19.08 A2.91 2.91 0 0 1 16.17 35.53 V29.72 A2.91 2.91 0 0 1 19.08 26.81 Z"/>
    <circle class="dot" cx="24" cy="32.51" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window", shackle: "mark" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "touch" },
    { verb: "slide", part: "shackle", by: [0, -3.354], hold: 320, sfx: "latch", delay: 150 },
  ],
};
