// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "razor", label: "Razor", group: "Home & furniture", story: "One clean pass", color: "#4A90FF", accent: "#FF8A3D",
  body: "plastic", size: 0.1,
  glass: { front: ["head"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M26.12 1.74 L43.08 12.34 A3 3 32 0 1 44.03 16.47 L41.38 20.71 A3 3 32 0 1 37.25 21.67 L20.29 11.07 A3 3 32 0 1 19.33 6.93 L21.98 2.69 A3 3 32 0 1 26.12 1.74 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M26.12 1.74 L43.08 12.34 A3 3 32 0 1 44.03 16.47 L41.38 20.71 A3 3 32 0 1 37.25 21.67 L20.29 11.07 A3 3 32 0 1 19.33 6.93 L21.98 2.69 A3 3 32 0 1 26.12 1.74 Z" fill="#4A90FF"/>
    <path d="M24 7.02 L39.26 16.56" fill="none" stroke="#3b70c9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="handle">
    <path class="sh" d="M29.13 15.41 L29.47 15.63 A3.4 3.4 32 0 1 30.55 20.31 L17.73 40.83 A3.4 3.4 32 0 1 13.04 41.91 L12.7 41.7 A3.4 3.4 32 0 1 11.62 37.02 L24.44 16.5 A3.4 3.4 32 0 1 29.13 15.41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29.13 15.41 L29.47 15.63 A3.4 3.4 32 0 1 30.55 20.31 L17.73 40.83 A3.4 3.4 32 0 1 13.04 41.91 L12.7 41.7 A3.4 3.4 32 0 1 11.62 37.02 L24.44 16.5 A3.4 3.4 32 0 1 29.13 15.41 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M26.12 1.74 L43.08 12.34 A3 3 32 0 1 44.03 16.47 L41.38 20.71 A3 3 32 0 1 37.25 21.67 L20.29 11.07 A3 3 32 0 1 19.33 6.93 L21.98 2.69 A3 3 32 0 1 26.12 1.74 Z"/>
    <path d="M26.12 1.74 L43.08 12.34 A3 3 32 0 1 44.03 16.47 L41.38 20.71 A3 3 32 0 1 37.25 21.67 L20.29 11.07 A3 3 32 0 1 19.33 6.93 L21.98 2.69 A3 3 32 0 1 26.12 1.74 Z"/>
    <path class="ko" d="M23.94 7.11 Q23.25 8.21 24.36 8.9 L37.42 17.06 Q38.52 17.75 39.21 16.65 L39.32 16.47 Q40.01 15.37 38.9 14.68 L25.84 6.52 Q24.74 5.83 24.05 6.93 Z"/>
    </g>
    <g data-part="handle">
    <path class="gap" d="M29.13 15.41 L29.47 15.63 A3.4 3.4 32 0 1 30.55 20.31 L17.73 40.83 A3.4 3.4 32 0 1 13.04 41.91 L12.7 41.7 A3.4 3.4 32 0 1 11.62 37.02 L24.44 16.5 A3.4 3.4 32 0 1 29.13 15.41 Z"/>
    <path d="M29.13 15.41 L29.47 15.63 A3.4 3.4 32 0 1 30.55 20.31 L17.73 40.83 A3.4 3.4 32 0 1 13.04 41.91 L12.7 41.7 A3.4 3.4 32 0 1 11.62 37.02 L24.44 16.5 A3.4 3.4 32 0 1 29.13 15.41 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M26.12 1.74 L43.08 12.34 A3 3 32 0 1 44.03 16.47 L41.38 20.71 A3 3 32 0 1 37.25 21.67 L20.29 11.07 A3 3 32 0 1 19.33 6.93 L21.98 2.69 A3 3 32 0 1 26.12 1.74 Z"/>
    <path d="M24 7.02 L39.26 16.56"/>
    </g>
    <g data-part="handle">
    <path class="s ac" d="M29.13 15.41 L29.47 15.63 A3.4 3.4 32 0 1 30.55 20.31 L17.73 40.83 A3.4 3.4 32 0 1 13.04 41.91 L12.7 41.7 A3.4 3.4 32 0 1 11.62 37.02 L24.44 16.5 A3.4 3.4 32 0 1 29.13 15.41 Z"/>
    </g>
    </g>`,
  pen: { 0: [9.8, 6.2], 2: "M28.61 16.62 L13.56 40.71" },
  parts: { all: null, head: "all", handle: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-2, 3.2], hold: 50, sfx: "rasp" },
  ],
};
