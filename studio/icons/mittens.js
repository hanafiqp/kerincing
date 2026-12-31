// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mittens", label: "Mittens", group: "Jewelry & extras", story: "Hands stay warm", color: "#4A90FF", accent: "#FF8A3D",
  body: "cloth", size: 0.3,
  glass: { front: ["hand"], back: ["cuff"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hand">
    <path class="sh" d="M16 33 V17 A10 10 0 0 1 36 14 V33 Z M16 28 C10 27 5 22 5 17 C5 12 11 11 13 15 L17 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M16 33 V17 A10 10 0 0 1 36 14 V33 Z M16 28 C10 27 5 22 5 17 C5 12 11 11 13 15 L17 21 Z" fill="#4A90FF"/>
    <path d="M26.4 14 L28.16 17.57 L32.11 18.15 L29.25 20.93 L29.93 24.85 L26.4 23 L22.87 24.85 L23.55 20.93 L20.69 18.15 L24.64 17.57 Z" fill="#fff"/>
    </g>
    <g data-part="cuff">
    <path class="sh" d="M16 33 H36 A4 4 0 0 1 40 37 V40 A4 4 0 0 1 36 44 H16 A4 4 0 0 1 12 40 V37 A4 4 0 0 1 16 33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M16 33 H36 A4 4 0 0 1 40 37 V40 A4 4 0 0 1 36 44 H16 A4 4 0 0 1 12 40 V37 A4 4 0 0 1 16 33 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hand">
    <path class="gap" d="M16 33 V17 A10 10 0 0 1 36 14 V33 Z M16 28 C10 27 5 22 5 17 C5 12 11 11 13 15 L17 21 Z"/>
    <path d="M16 33 V17 A10 10 0 0 1 36 14 V33 Z M16 28 C10 27 5 22 5 17 C5 12 11 11 13 15 L17 21 Z"/>
    <path class="ko" d="M26.4 14 L28.16 17.57 L32.11 18.15 L29.25 20.93 L29.93 24.85 L26.4 23 L22.87 24.85 L23.55 20.93 L20.69 18.15 L24.64 17.57 Z"/>
    </g>
    <g data-part="cuff">
    <path class="gap" d="M16 33 H36 A4 4 0 0 1 40 37 V40 A4 4 0 0 1 36 44 H16 A4 4 0 0 1 12 40 V37 A4 4 0 0 1 16 33 Z"/>
    <path d="M16 33 H36 A4 4 0 0 1 40 37 V40 A4 4 0 0 1 36 44 H16 A4 4 0 0 1 12 40 V37 A4 4 0 0 1 16 33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hand">
    <path class="s" d="M16 33 V17 A10 10 0 0 1 36 14 V33 Z M16 28 C10 27 5 22 5 17 C5 12 11 11 13 15 L17 21 Z"/>
    <path class="s lt" d="M26.4 14 L28.16 17.57 L32.11 18.15 L29.25 20.93 L29.93 24.85 L26.4 23 L22.87 24.85 L23.55 20.93 L20.69 18.15 L24.64 17.57 Z"/>
    </g>
    <g data-part="cuff">
    <path class="s ac" d="M16 33 H36 A4 4 0 0 1 40 37 V40 A4 4 0 0 1 36 44 H16 A4 4 0 0 1 12 40 V37 A4 4 0 0 1 16 33 Z"/>
    </g>
    </g>`,
  pen: { 2: [37.4, 6.2] },
  parts: { all: null, hand: "all", cuff: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [26, 42], amp: 8, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
