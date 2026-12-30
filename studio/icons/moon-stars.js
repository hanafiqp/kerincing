// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moon-stars", label: "Moon stars", group: "Weather", story: "Stars twinkle round the moon", color: "#8B7BFF", accent: "#FFD35C",
  body: "glass", size: 0.6,
  glass: { front: ["moon"], back: ["stars"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="moon">
    <path class="sh" d="M19.07 8.09 A18 18 0 1 0 38.24 29.6 A14.4 14.4 0 0 1 19.07 8.09 Z" fill="#6b60c9" transform="translate(0 1.6)"/>
    <path d="M19.07 8.09 A18 18 0 1 0 38.24 29.6 A14.4 14.4 0 0 1 19.07 8.09 Z" fill="#8B7BFF"/>
    </g>
    <g data-part="stars">
    <path class="sh" d="M35 4 C36 9 38 11 43 12 C38 13 36 15 35 20 C34 15 32 13 27 12 C32 11 34 9 35 4 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M35 4 C36 9 38 11 43 12 C38 13 36 15 35 20 C34 15 32 13 27 12 C32 11 34 9 35 4 Z" fill="#FFD35C"/>
    <path class="sh" d="M39 22 C39.6 25 41 26.4 44 27 C41 27.6 39.6 29 39 32 C38.4 29 37 27.6 34 27 C37 26.4 38.4 25 39 22 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M39 22 C39.6 25 41 26.4 44 27 C41 27.6 39.6 29 39 32 C38.4 29 37 27.6 34 27 C37 26.4 38.4 25 39 22 Z" fill="#FFD35C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="moon">
    <path class="gap" d="M19.07 8.09 A18 18 0 1 0 38.24 29.6 A14.4 14.4 0 0 1 19.07 8.09 Z"/>
    <path d="M19.07 8.09 A18 18 0 1 0 38.24 29.6 A14.4 14.4 0 0 1 19.07 8.09 Z"/>
    </g>
    <g data-part="stars">
    <path class="gap" d="M35 4 C36 9 38 11 43 12 C38 13 36 15 35 20 C34 15 32 13 27 12 C32 11 34 9 35 4 Z"/>
    <path d="M35 4 C36 9 38 11 43 12 C38 13 36 15 35 20 C34 15 32 13 27 12 C32 11 34 9 35 4 Z"/>
    <path class="gap" d="M39 22 C39.6 25 41 26.4 44 27 C41 27.6 39.6 29 39 32 C38.4 29 37 27.6 34 27 C37 26.4 38.4 25 39 22 Z"/>
    <path d="M39 22 C39.6 25 41 26.4 44 27 C41 27.6 39.6 29 39 32 C38.4 29 37 27.6 34 27 C37 26.4 38.4 25 39 22 Z"/>
    </g>`,
  line: `
    <g data-part="moon">
    <path class="s" d="M19.07 8.09 A18 18 0 1 0 38.24 29.6 A14.4 14.4 0 0 1 19.07 8.09 Z"/>
    </g>
    <g data-part="stars">
    <path class="s ac" d="M35 4 C36 9 38 11 43 12 C38 13 36 15 35 20 C34 15 32 13 27 12 C32 11 34 9 35 4 Z"/>
    <path class="s ac" d="M39 22 C39.6 25 41 26.4 44 27 C41 27.6 39.6 29 39 32 C38.4 29 37 27.6 34 27 C37 26.4 38.4 25 39 22 Z"/>
    </g>`,
  pen: { 0: [63.2, 7.4] },
  parts: { moon: null, stars: null },
  motion: [
    { verb: "pop", part: "stars", scale: 1.24, sfx: "sparkle", beats: 2, gap: 240 },
  ],
};
