// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trackpad", label: "Trackpad", group: "Gear & gadgets", story: "Tap, tap", color: "#7C8DB5", accent: "#4A90FF",
  body: "plastic", size: 0.2,
  glass: { front: ["pad"], back: [], top: ["touch"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pad">
    <path class="sh" d="M10 8 H38 A6 6 0 0 1 44 14 V34 A6 6 0 0 1 38 40 H10 A6 6 0 0 1 4 34 V14 A6 6 0 0 1 10 8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V34 A6 6 0 0 1 38 40 H10 A6 6 0 0 1 4 34 V14 A6 6 0 0 1 10 8 Z" fill="#7C8DB5"/>
    <path d="M5 31 L43 31 M24 31 L24 39" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="touch">
    <path class="sh" d="M18.6 19 A5.4 5.4 0 1 0 29.4 19 A5.4 5.4 0 1 0 18.6 19 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18.6 19 A5.4 5.4 0 1 0 29.4 19 A5.4 5.4 0 1 0 18.6 19 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pad">
    <path class="gap" d="M10 8 H38 A6 6 0 0 1 44 14 V34 A6 6 0 0 1 38 40 H10 A6 6 0 0 1 4 34 V14 A6 6 0 0 1 10 8 Z"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V34 A6 6 0 0 1 38 40 H10 A6 6 0 0 1 4 34 V14 A6 6 0 0 1 10 8 Z"/>
    <path class="ko" d="M5 31.12 Q5 32.62 6.5 32.62 L41.5 32.62 Q43 32.62 43 31.12 L43 30.88 Q43 29.38 41.5 29.38 L6.5 29.38 Q5 29.38 5 30.88 Z"/>
    <path class="ko" d="M23.88 31 Q22.38 31 22.38 32.5 L22.38 37.5 Q22.38 39 23.88 39 L24.12 39 Q25.62 39 25.62 37.5 L25.62 32.5 Q25.62 31 24.12 31 Z"/>
    </g>
    <g data-part="touch">
    <path class="gap" d="M18.6 19 A5.4 5.4 0 1 0 29.4 19 A5.4 5.4 0 1 0 18.6 19 Z"/>
    <path d="M18.6 19 A5.4 5.4 0 1 0 29.4 19 A5.4 5.4 0 1 0 18.6 19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pad">
    <path class="s" d="M10 8 H38 A6 6 0 0 1 44 14 V34 A6 6 0 0 1 38 40 H10 A6 6 0 0 1 4 34 V14 A6 6 0 0 1 10 8 Z"/>
    <path d="M5 31 L43 31 M24 31 L24 39"/>
    </g>
    <g data-part="touch">
    <path class="s ac" d="M18.6 19 A5.4 5.4 0 1 0 29.4 19 A5.4 5.4 0 1 0 18.6 19 Z"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { all: null, pad: "all", touch: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "key" },
    { verb: "pop", part: "touch", scale: 1.3, sfx: "none" },
  ],
};
