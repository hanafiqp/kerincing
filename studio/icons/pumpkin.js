// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pumpkin", label: "Pumpkin", group: "Fruits & vegetables", story: "Settles with a thud", color: "#FF8A3D", accent: "#2FC274",
  body: "food", size: 2,
  glass: { front: ["sides", "mid"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M21 12 V7 A2.4 2.4 0 0 1 23.4 4.6 L28.4 3.4 L27.4 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M21 12 V7 A2.4 2.4 0 0 1 23.4 4.6 L28.4 3.4 L27.4 12 Z" fill="#2FC274"/>
    </g>
    <g data-part="sides">
    <path class="sh" d="M15 12 C6 12 3.6 20 3.6 27 C3.6 35 8 42 16 42 L20 27 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15 12 C6 12 3.6 20 3.6 27 C3.6 35 8 42 16 42 L20 27 Z" fill="#FF8A3D"/>
    <path class="sh" d="M33 12 C42 12 44.4 20 44.4 27 C44.4 35 40 42 32 42 L28 27 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M33 12 C42 12 44.4 20 44.4 27 C44.4 35 40 42 32 42 L28 27 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M24 11 C31 11 33.4 19 33.4 27 C33.4 35 31 43.4 24 43.4 C17 43.4 14.6 35 14.6 27 C14.6 19 17 11 24 11 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 11 C31 11 33.4 19 33.4 27 C33.4 35 31 43.4 24 43.4 C17 43.4 14.6 35 14.6 27 C14.6 19 17 11 24 11 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M21 12 V7 A2.4 2.4 0 0 1 23.4 4.6 L28.4 3.4 L27.4 12 Z"/>
    <path d="M21 12 V7 A2.4 2.4 0 0 1 23.4 4.6 L28.4 3.4 L27.4 12 Z"/>
    </g>
    <g data-part="sides">
    <path class="gap" d="M15 12 C6 12 3.6 20 3.6 27 C3.6 35 8 42 16 42 L20 27 Z"/>
    <path d="M15 12 C6 12 3.6 20 3.6 27 C3.6 35 8 42 16 42 L20 27 Z"/>
    <path class="gap" d="M33 12 C42 12 44.4 20 44.4 27 C44.4 35 40 42 32 42 L28 27 Z"/>
    <path d="M33 12 C42 12 44.4 20 44.4 27 C44.4 35 40 42 32 42 L28 27 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M24 11 C31 11 33.4 19 33.4 27 C33.4 35 31 43.4 24 43.4 C17 43.4 14.6 35 14.6 27 C14.6 19 17 11 24 11 Z"/>
    <path d="M24 11 C31 11 33.4 19 33.4 27 C33.4 35 31 43.4 24 43.4 C17 43.4 14.6 35 14.6 27 C14.6 19 17 11 24 11 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M21 12 V7 A2.4 2.4 0 0 1 23.4 4.6 L28.4 3.4 L27.4 12 Z"/>
    </g>
    <g data-part="sides">
    <path class="s" d="M15 12 C6 12 3.6 20 3.6 27 C3.6 35 8 42 16 42 L20 27 Z"/>
    <path class="s" d="M33 12 C42 12 44.4 20 44.4 27 C44.4 35 40 42 32 42 L28 27 Z"/>
    </g>
    <g data-part="mid">
    <path class="s" d="M24 11 C31 11 33.4 19 33.4 27 C33.4 35 31 43.4 24 43.4 C17 43.4 14.6 35 14.6 27 C14.6 19 17 11 24 11 Z"/>
    </g>
    </g>`,
  pen: { 0: "M23.62 8.27 L24.42 8.22 L24.63 4.49", 1: [4.4, 6.2], 3: [18.2, 6.2] },
  parts: { all: null, stem: "all", sides: "all", mid: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "boot" },
  ],
};
