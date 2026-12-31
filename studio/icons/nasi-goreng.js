// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nasi-goreng", label: "Nasi goreng", group: "More food", story: "Egg on top", color: "#FF8A3D", accent: "#4A90FF",
  body: "food", size: 0.4,
  glass: { front: ["rice"], back: ["plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M3 31 H45 C43 39 36 43 24 43 C12 43 5 39 3 31 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3 31 H45 C43 39 36 43 24 43 C12 43 5 39 3 31 Z" fill="#4A90FF"/>
    </g>
    <g data-part="rice">
    <path class="sh" d="M8 30 C9 18 17 13 24 13 C31 13 39 18 40 30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 30 C9 18 17 13 24 13 C31 13 39 18 40 30 Z" fill="#FF8A3D"/>
    <path d="M15 20 C17 14 30 13 33 20 C32 25 27 24 24 26 C20 25 16 25 15 20 Z" fill="#ffe5d4"/>
    <circle cx="24" cy="19.4" r="2.8" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M3 31 H45 C43 39 36 43 24 43 C12 43 5 39 3 31 Z"/>
    <path d="M3 31 H45 C43 39 36 43 24 43 C12 43 5 39 3 31 Z"/>
    </g>
    <g data-part="rice">
    <path class="gap" d="M8 30 C9 18 17 13 24 13 C31 13 39 18 40 30 Z"/>
    <path d="M8 30 C9 18 17 13 24 13 C31 13 39 18 40 30 Z"/>
    <path class="ko" d="M15 20 C17 14 30 13 33 20 C32 25 27 24 24 26 C20 25 16 25 15 20 Z"/>
    <circle class="ko" cx="24" cy="19.4" r="2.8"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M3 31 H45 C43 39 36 43 24 43 C12 43 5 39 3 31 Z"/>
    </g>
    <g data-part="rice">
    <path class="s" d="M8 30 C9 18 17 13 24 13 C31 13 39 18 40 30 Z"/>
    <path class="s lt" d="M15 20 C17 14 30 13 33 20 C32 25 27 24 24 26 C20 25 16 25 15 20 Z"/>
    <circle class="dot" cx="24" cy="19.4" r="2.38"/>
    </g>`,
  pen: { 1: [42.2, 6.2] },
  parts: { plate: null, rice: null },
  motion: [
    { verb: "press", part: "rice", depth: 2.4, sfx: "sizzle" },
  ],
};
