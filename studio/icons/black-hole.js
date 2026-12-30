// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "black-hole", label: "Black hole", group: "Space", story: "Pulls the light in", color: "#5B4BD6", accent: "#FF9A3D",
  body: "stone", size: 5,
  glass: { front: ["hole"], back: ["disk"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="disk">
    <path class="sh" d="M24 16.4 C36 16.4 45.4 19.8 45.4 24 C45.4 28.2 36 31.6 24 31.6 C12 31.6 2.6 28.2 2.6 24 C2.6 19.8 12 16.4 24 16.4 Z" fill="#c1773a" transform="translate(0 1.6)"/>
    <path d="M24 16.4 C36 16.4 45.4 19.8 45.4 24 C45.4 28.2 36 31.6 24 31.6 C12 31.6 2.6 28.2 2.6 24 C2.6 19.8 12 16.4 24 16.4 Z" fill="#FF9A3D"/>
    </g>
    <g data-part="hole">
    <path class="sh" d="M10.4 24 A13.6 13.6 0 1 0 37.6 24 A13.6 13.6 0 1 0 10.4 24 Z" fill="#483dab" transform="translate(0 1.6)"/>
    <path d="M10.4 24 A13.6 13.6 0 1 0 37.6 24 A13.6 13.6 0 1 0 10.4 24 Z" fill="#5B4BD6"/>
    <path d="M15.6 24 A8.4 8.4 0 1 0 32.4 24 A8.4 8.4 0 1 0 15.6 24 Z" fill="#171436"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="disk">
    <path class="gap" d="M24 16.4 C36 16.4 45.4 19.8 45.4 24 C45.4 28.2 36 31.6 24 31.6 C12 31.6 2.6 28.2 2.6 24 C2.6 19.8 12 16.4 24 16.4 Z"/>
    <path d="M24 16.4 C36 16.4 45.4 19.8 45.4 24 C45.4 28.2 36 31.6 24 31.6 C12 31.6 2.6 28.2 2.6 24 C2.6 19.8 12 16.4 24 16.4 Z"/>
    </g>
    <g data-part="hole">
    <path class="gap" d="M10.4 24 A13.6 13.6 0 1 0 37.6 24 A13.6 13.6 0 1 0 10.4 24 Z"/>
    <path d="M10.4 24 A13.6 13.6 0 1 0 37.6 24 A13.6 13.6 0 1 0 10.4 24 Z"/>
    <path class="ko" d="M15.6 24 A8.4 8.4 0 1 0 32.4 24 A8.4 8.4 0 1 0 15.6 24 Z"/>
    </g>`,
  line: `
    <g data-part="disk">
    <path class="s ac" d="M24 16.4 C36 16.4 45.4 19.8 45.4 24 C45.4 28.2 36 31.6 24 31.6 C12 31.6 2.6 28.2 2.6 24 C2.6 19.8 12 16.4 24 16.4 Z"/>
    </g>
    <g data-part="hole">
    <path class="s" d="M10.4 24 A13.6 13.6 0 1 0 37.6 24 A13.6 13.6 0 1 0 10.4 24 Z"/>
    <path class="s lt" d="M15.6 24 A8.4 8.4 0 1 0 32.4 24 A8.4 8.4 0 1 0 15.6 24 Z"/>
    </g>`,
  pen: { 1: [57.8, 6.3] },
  parts: { disk: null, hole: null },
  motion: [
    { verb: "pop", part: "disk", scale: 0.86, sfx: "slurp" },
    { verb: "pop", part: "hole", scale: 1.08, sfx: "none", delay: 160 },
  ],
};
