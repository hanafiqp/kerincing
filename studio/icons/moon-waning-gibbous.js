// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moon-waning-gibbous", label: "Moon waning gibbous", group: "Weather", story: "Starts to shrink", color: "#5D6BD8", accent: "#FFD35C",
  body: "stone", size: 0.9,
  glass: { front: ["bright"], back: ["dark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="dark">
    <path class="sh" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#4954ac" transform="translate(0 1.6)"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#5D6BD8"/>
    </g>
    <g data-part="bright">
    <path class="sh" d="M24 4 A20 20 0 0 0 24 44 A10 20 0 0 0 24 4 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M24 4 A20 20 0 0 0 24 44 A10 20 0 0 0 24 4 Z" fill="#FFD35C"/>
    <circle cx="18" cy="16" r="2.6" fill="#D9A72E"/>
    <circle cx="24" cy="28" r="3" fill="#D9A72E"/>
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
    <path class="gap" d="M24 4 A20 20 0 0 0 24 44 A10 20 0 0 0 24 4 Z"/>
    <path d="M24 4 A20 20 0 0 0 24 44 A10 20 0 0 0 24 4 Z"/>
    <circle class="ko" cx="18" cy="16" r="2.6"/>
    <circle class="ko" cx="24" cy="28" r="3"/>
    <circle class="ko" cx="13" cy="27" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="dark">
    <path class="s" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    </g>
    <g data-part="bright">
    <path class="s ac" d="M24 4 A20 20 0 0 0 24 44 A10 20 0 0 0 24 4 Z"/>
    <circle class="dot" cx="18" cy="16" r="2.21"/>
    <circle class="dot" cx="24" cy="28" r="2.55"/>
    <circle class="dot" cx="13" cy="27" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: [71, 7.4] },
  parts: { all: null, dark: "all", bright: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "reed" },
    { verb: "pop", part: "bright", scale: 1.06, sfx: "none", delay: 200 },
  ],
};
