// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "autumn-leaf", label: "Autumn leaf", group: "Plants", story: "Drifts down", color: "#FF8A3D", accent: "#A8482A",
  body: "plant", size: 0.1,
  glass: { front: ["leaf"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M21.9 32 A2.1 2.1 0 0 1 26.1 32 L26.1 44.6 A2.1 2.1 0 0 1 21.9 44.6 Z" fill="#803a2c" transform="translate(0 1.6)"/>
    <path d="M21.9 32 A2.1 2.1 0 0 1 26.1 32 L26.1 44.6 A2.1 2.1 0 0 1 21.9 44.6 Z" fill="#A8482A"/>
    </g>
    <g data-part="leaf">
    <path class="sh" d="M24 2.6 L28.6 10.4 L34 8 L33.6 16.4 L43.6 15 L40 22 L45 26 L34 31.6 L35 36 L24 34.6 L13 36 L14 31.6 L3 26 L8 22 L4.4 15 L14.4 16.4 L14 8 L19.4 10.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 2.6 L28.6 10.4 L34 8 L33.6 16.4 L43.6 15 L40 22 L45 26 L34 31.6 L35 36 L24 34.6 L13 36 L14 31.6 L3 26 L8 22 L4.4 15 L14.4 16.4 L14 8 L19.4 10.4 Z" fill="#FF8A3D"/>
    <path d="M24 14 L24 33 M24 26 L33 21.4 M24 26 L15 21.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M21.9 32 A2.1 2.1 0 0 1 26.1 32 L26.1 44.6 A2.1 2.1 0 0 1 21.9 44.6 Z"/>
    <path d="M21.9 32 A2.1 2.1 0 0 1 26.1 32 L26.1 44.6 A2.1 2.1 0 0 1 21.9 44.6 Z"/>
    </g>
    <g data-part="leaf">
    <path class="gap" d="M24 2.6 L28.6 10.4 L34 8 L33.6 16.4 L43.6 15 L40 22 L45 26 L34 31.6 L35 36 L24 34.6 L13 36 L14 31.6 L3 26 L8 22 L4.4 15 L14.4 16.4 L14 8 L19.4 10.4 Z"/>
    <path d="M24 2.6 L28.6 10.4 L34 8 L33.6 16.4 L43.6 15 L40 22 L45 26 L34 31.6 L35 36 L24 34.6 L13 36 L14 31.6 L3 26 L8 22 L4.4 15 L14.4 16.4 L14 8 L19.4 10.4 Z"/>
    <path class="ko" d="M23.9 14 Q22.6 14 22.6 15.3 L22.6 31.7 Q22.6 33 23.9 33 L24.1 33 Q25.4 33 25.4 31.7 L25.4 15.3 Q25.4 14 24.1 14 Z"/>
    <path class="ko" d="M24.05 26.09 Q24.64 27.25 25.8 26.66 L32.48 23.24 Q33.64 22.65 33.05 21.49 L32.95 21.31 Q32.36 20.15 31.2 20.74 L24.52 24.16 Q23.36 24.75 23.95 25.91 Z"/>
    <path class="ko" d="M24.05 25.91 Q24.64 24.75 23.48 24.16 L16.8 20.74 Q15.64 20.15 15.05 21.31 L14.95 21.49 Q14.36 22.65 15.52 23.24 L22.2 26.66 Q23.36 27.25 23.95 26.09 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M21.9 32 A2.1 2.1 0 0 1 26.1 32 L26.1 44.6 A2.1 2.1 0 0 1 21.9 44.6 Z"/>
    </g>
    <g data-part="leaf">
    <path class="s" d="M24 2.6 L28.6 10.4 L34 8 L33.6 16.4 L43.6 15 L40 22 L45 26 L34 31.6 L35 36 L24 34.6 L13 36 L14 31.6 L3 26 L8 22 L4.4 15 L14.4 16.4 L14 8 L19.4 10.4 Z"/>
    <path d="M24 14 L24 33 M24 26 L33 21.4 M24 26 L15 21.4"/>
    </g>
    </g>`,
  pen: { 0: "M24 31.4 L24 45.2", 1: [49.4, 7.4] },
  parts: { all: null, stem: "all", leaf: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 13, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
