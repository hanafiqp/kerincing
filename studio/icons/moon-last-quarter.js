// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moon-last-quarter", label: "Moon last quarter", group: "Weather", story: "Half lit, on its way down", color: "#5D6BD8", accent: "#FFD35C",
  body: "stone", size: 0.8,
  glass: { front: ["bright"], back: ["dark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="dark">
    <path class="sh" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#4954ac" transform="translate(0 1.6)"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#5D6BD8"/>
    </g>
    <g data-part="bright">
    <path class="sh" d="M24 4 A20 20 0 0 0 24 44 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M24 4 A20 20 0 0 0 24 44 Z" fill="#FFD35C"/>
    <circle cx="17" cy="17" r="2.4" fill="#D9A72E"/>
    <circle cx="13" cy="27" r="2" fill="#D9A72E"/>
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
    <path class="gap" d="M24 4 A20 20 0 0 0 24 44 Z"/>
    <path d="M24 4 A20 20 0 0 0 24 44 Z"/>
    <circle class="ko" cx="17" cy="17" r="2.4"/>
    <circle class="ko" cx="13" cy="27" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="dark">
    <path class="s" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    </g>
    <g data-part="bright">
    <path class="s ac" d="M24 4 A20 20 0 0 0 24 44 Z"/>
    <circle class="dot" cx="17" cy="17" r="2.04"/>
    <circle class="dot" cx="13" cy="27" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: [71, 7.4], 1: [89, 7.1] },
  parts: { all: null, dark: "all", bright: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "brass" },
    { verb: "pop", part: "bright", scale: 1.06, sfx: "none", delay: 200 },
  ],
};
