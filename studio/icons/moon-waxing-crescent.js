// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moon-waxing-crescent", label: "Moon waxing crescent", group: "Weather", story: "A thin smile of light", color: "#5D6BD8", accent: "#FFD35C",
  body: "stone", size: 0.7,
  glass: { front: ["bright"], back: ["dark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="dark">
    <path class="sh" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#4954ac" transform="translate(0 1.6)"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#5D6BD8"/>
    </g>
    <g data-part="bright">
    <path class="sh" d="M24 4 A20 20 0 0 1 24 44 A12.4 20 0 0 0 24 4 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M24 4 A20 20 0 0 1 24 44 A12.4 20 0 0 0 24 4 Z" fill="#FFD35C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="dark">
    <path class="gap" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    </g>
    <g data-part="bright">
    <path class="gap" d="M24 4 A20 20 0 0 1 24 44 A12.4 20 0 0 0 24 4 Z"/>
    <path d="M24 4 A20 20 0 0 1 24 44 A12.4 20 0 0 0 24 4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="dark">
    <path class="s" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    </g>
    <g data-part="bright">
    <path class="s ac" d="M24 4 A20 20 0 0 1 24 44 A12.4 20 0 0 0 24 4 Z"/>
    </g>
    </g>`,
  pen: { 0: [101.6, 7.4], 1: [87.8, 7.4] },
  parts: { all: null, dark: "all", bright: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "strum" },
    { verb: "pop", part: "bright", scale: 1.06, sfx: "none", delay: 200 },
  ],
};
