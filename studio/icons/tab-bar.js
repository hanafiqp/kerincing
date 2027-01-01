// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tab-bar", label: "Tab bar", group: "UI parts", story: "One page, three faces", color: "#FF5C93", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["page"], back: ["tabs"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tabs">
    <path class="sh" d="M7 5 H12 A4 4 0 0 1 16 9 V15 A4 4 0 0 1 12 19 H7 A4 4 0 0 1 3 15 V9 A4 4 0 0 1 7 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M7 5 H12 A4 4 0 0 1 16 9 V15 A4 4 0 0 1 12 19 H7 A4 4 0 0 1 3 15 V9 A4 4 0 0 1 7 5 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36 5 H41 A4 4 0 0 1 45 9 V15 A4 4 0 0 1 41 19 H36 A4 4 0 0 1 32 15 V9 A4 4 0 0 1 36 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36 5 H41 A4 4 0 0 1 45 9 V15 A4 4 0 0 1 41 19 H36 A4 4 0 0 1 32 15 V9 A4 4 0 0 1 36 5 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="page">
    <path class="sh" d="M17.6 9 A4 4 0 0 1 21.6 5 H26.4 A4 4 0 0 1 30.4 9 V14.6 H40 A5 5 0 0 1 45 19.6 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V19.6 A5 5 0 0 1 8 14.6 H17.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17.6 9 A4 4 0 0 1 21.6 5 H26.4 A4 4 0 0 1 30.4 9 V14.6 H40 A5 5 0 0 1 45 19.6 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V19.6 A5 5 0 0 1 8 14.6 H17.6 Z" fill="#FF5C93"/>
    <path d="M11 24.6 L37 24.6 M11 33.6 L27 33.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tabs">
    <path class="gap" d="M7 5 H12 A4 4 0 0 1 16 9 V15 A4 4 0 0 1 12 19 H7 A4 4 0 0 1 3 15 V9 A4 4 0 0 1 7 5 Z"/>
    <path d="M7 5 H12 A4 4 0 0 1 16 9 V15 A4 4 0 0 1 12 19 H7 A4 4 0 0 1 3 15 V9 A4 4 0 0 1 7 5 Z"/>
    <path class="gap" d="M36 5 H41 A4 4 0 0 1 45 9 V15 A4 4 0 0 1 41 19 H36 A4 4 0 0 1 32 15 V9 A4 4 0 0 1 36 5 Z"/>
    <path d="M36 5 H41 A4 4 0 0 1 45 9 V15 A4 4 0 0 1 41 19 H36 A4 4 0 0 1 32 15 V9 A4 4 0 0 1 36 5 Z"/>
    </g>
    <g data-part="page">
    <path class="gap" d="M17.6 9 A4 4 0 0 1 21.6 5 H26.4 A4 4 0 0 1 30.4 9 V14.6 H40 A5 5 0 0 1 45 19.6 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V19.6 A5 5 0 0 1 8 14.6 H17.6 Z"/>
    <path d="M17.6 9 A4 4 0 0 1 21.6 5 H26.4 A4 4 0 0 1 30.4 9 V14.6 H40 A5 5 0 0 1 45 19.6 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V19.6 A5 5 0 0 1 8 14.6 H17.6 Z"/>
    <path class="ko" d="M11 24.74 Q11 26.44 12.7 26.44 L35.3 26.44 Q37 26.44 37 24.74 L37 24.46 Q37 22.76 35.3 22.76 L12.7 22.76 Q11 22.76 11 24.46 Z"/>
    <path class="ko" d="M11 33.74 Q11 35.44 12.7 35.44 L25.3 35.44 Q27 35.44 27 33.74 L27 33.46 Q27 31.76 25.3 31.76 L12.7 31.76 Q11 31.76 11 33.46 Z"/>
    </g>`,
  line: `
    <g data-part="tabs">
    <path class="s ac" d="M7 5 H12 A4 4 0 0 1 16 9 V15 A4 4 0 0 1 12 19 H7 A4 4 0 0 1 3 15 V9 A4 4 0 0 1 7 5 Z"/>
    <path class="s ac" d="M36 5 H41 A4 4 0 0 1 45 9 V15 A4 4 0 0 1 41 19 H36 A4 4 0 0 1 32 15 V9 A4 4 0 0 1 36 5 Z"/>
    </g>
    <g data-part="page">
    <path class="s" d="M17.6 9 A4 4 0 0 1 21.6 5 H26.4 A4 4 0 0 1 30.4 9 V14.6 H40 A5 5 0 0 1 45 19.6 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V19.6 A5 5 0 0 1 8 14.6 H17.6 Z"/>
    <path d="M11 24.6 L37 24.6 M11 33.6 L27 33.6"/>
    </g>`,
  pen: { 2: [46.4, 7.4] },
  parts: { tabs: null, page: null },
  motion: [
    { verb: "slide", part: "tabs", by: [0, -2], hold: 50, sfx: "tuck" },
    { verb: "press", part: "page", depth: 1.4, sfx: "none" },
  ],
};
