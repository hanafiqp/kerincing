// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-search", label: "Browser search", group: "Browser & web", story: "Window clicks, lens looks round", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M26.76 34.05 A1.9 1.9 0 0 1 29.45 31.36 L33.92 35.84 A1.9 1.9 0 0 1 31.24 38.52 Z" fill="#ffffff"/>
    <path d="M15.68 27.04 A6.76 6.76 0 1 0 29.2 27.04 A6.76 6.76 0 1 0 15.68 27.04 Z" fill="#ffffff"/>
    <path d="M18.52 27.04 A3.92 3.92 0 1 0 26.36 27.04 A3.92 3.92 0 1 0 18.52 27.04 Z" fill="#FF6FA5"/>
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
    <path class="ko" d="M26.76 34.05 A1.9 1.9 0 0 1 29.45 31.36 L33.92 35.84 A1.9 1.9 0 0 1 31.24 38.52 Z"/>
    <path class="ko" d="M15.68 27.04 A6.76 6.76 0 1 0 29.2 27.04 A6.76 6.76 0 1 0 15.68 27.04 Z"/>
    <path d="M18.72 27.04 A3.72 3.72 0 1 0 26.16 27.04 A3.72 3.72 0 1 0 18.72 27.04 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path d="M27.31 31.91 L32.58 37.18"/>
    <circle class="s lt" cx="22.44" cy="27.04" r="6.76"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "touch" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
