// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "correction-pen", label: "Correction pen", group: "Desk & paper", story: "Never happened", color: "#16B8C4", accent: "#FF8A3D",
  body: "plastic", size: 0.1,
  glass: { front: ["pen"], back: ["line"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="line">
    <path class="sh" d="M5 42.1 Q5 44.5 7.4 44.5 L17.6 44.5 Q20 44.5 20 42.1 L20 41.9 Q20 39.5 17.6 39.5 L7.4 39.5 Q5 39.5 5 41.9 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M5 42.1 Q5 44.5 7.4 44.5 L17.6 44.5 Q20 44.5 20 42.1 L20 41.9 Q20 39.5 17.6 39.5 L7.4 39.5 Q5 39.5 5 41.9 Z" fill="#FFE3B0"/>
    </g>
    <g data-part="pen">
    <path class="sh" d="M34.38 4.23 L38.98 8.09 A4 4 40 0 1 39.47 13.72 L27.9 27.51 A4 4 40 0 1 22.27 28.01 L17.67 24.15 A4 4 40 0 1 17.18 18.51 L28.75 4.72 A4 4 40 0 1 34.38 4.23 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M34.38 4.23 L38.98 8.09 A4 4 40 0 1 39.47 13.72 L27.9 27.51 A4 4 40 0 1 22.27 28.01 L17.67 24.15 A4 4 40 0 1 17.18 18.51 L28.75 4.72 A4 4 40 0 1 34.38 4.23 Z" fill="#16B8C4"/>
    <path class="sh" d="M16.26 24.27 L22.39 29.41 L13.66 35.15 L12.13 33.86 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M16.26 24.27 L22.39 29.41 L13.66 35.15 L12.13 33.86 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="line">
    <path class="gap" d="M5 42.1 Q5 44.5 7.4 44.5 L17.6 44.5 Q20 44.5 20 42.1 L20 41.9 Q20 39.5 17.6 39.5 L7.4 39.5 Q5 39.5 5 41.9 Z"/>
    <path d="M5 42.1 Q5 44.5 7.4 44.5 L17.6 44.5 Q20 44.5 20 42.1 L20 41.9 Q20 39.5 17.6 39.5 L7.4 39.5 Q5 39.5 5 41.9 Z"/>
    </g>
    <g data-part="pen">
    <path class="gap" d="M34.38 4.23 L38.98 8.09 A4 4 40 0 1 39.47 13.72 L27.9 27.51 A4 4 40 0 1 22.27 28.01 L17.67 24.15 A4 4 40 0 1 17.18 18.51 L28.75 4.72 A4 4 40 0 1 34.38 4.23 Z"/>
    <path d="M34.38 4.23 L38.98 8.09 A4 4 40 0 1 39.47 13.72 L27.9 27.51 A4 4 40 0 1 22.27 28.01 L17.67 24.15 A4 4 40 0 1 17.18 18.51 L28.75 4.72 A4 4 40 0 1 34.38 4.23 Z"/>
    <path class="gap" d="M16.26 24.27 L22.39 29.41 L13.66 35.15 L12.13 33.86 Z"/>
    <path d="M16.26 24.27 L22.39 29.41 L13.66 35.15 L12.13 33.86 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="line">
    <path class="s ac" d="M5 42.1 Q5 44.5 7.4 44.5 L17.6 44.5 Q20 44.5 20 42.1 L20 41.9 Q20 39.5 17.6 39.5 L7.4 39.5 Q5 39.5 5 41.9 Z"/>
    </g>
    <g data-part="pen">
    <path class="s" d="M34.38 4.23 L38.98 8.09 A4 4 40 0 1 39.47 13.72 L27.9 27.51 A4 4 40 0 1 22.27 28.01 L17.67 24.15 A4 4 40 0 1 17.18 18.51 L28.75 4.72 A4 4 40 0 1 34.38 4.23 Z"/>
    <path class="s" d="M16.26 24.27 L22.39 29.41 L13.66 35.15 L12.13 33.86 Z"/>
    </g>
    </g>`,
  pen: { 0: "M5 42 L20 42", 1: [1.4, 6.2] },
  parts: { all: null, line: "all", pen: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "erase" },
  ],
};
