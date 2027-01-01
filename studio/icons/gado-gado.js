// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gado-gado", label: "Gado gado", group: "Indonesia", story: "Peanut sauce on everything", color: "#2FC274", accent: "#A9683A",
  body: "food", size: 0.5,
  glass: { front: ["plate"], back: ["greens"], top: ["sauce"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="greens">
    <path class="sh" d="M5 20 A7 7 0 1 0 19 20 A7 7 0 1 0 5 20 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M5 20 A7 7 0 1 0 19 20 A7 7 0 1 0 5 20 Z" fill="#2FC274"/>
    <path class="sh" d="M15.4 15.4 A8.6 8.6 0 1 0 32.6 15.4 A8.6 8.6 0 1 0 15.4 15.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15.4 15.4 A8.6 8.6 0 1 0 32.6 15.4 A8.6 8.6 0 1 0 15.4 15.4 Z" fill="#2FC274"/>
    <path class="sh" d="M29 20 A7 7 0 1 0 43 20 A7 7 0 1 0 29 20 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M29 20 A7 7 0 1 0 43 20 A7 7 0 1 0 29 20 Z" fill="#2FC274"/>
    </g>
    <g data-part="sauce">
    <path class="sh" d="M9 23 C11 16 18 18 22 16 C27 13 36 15 39 23 L35 28 C33 25 31 27 29 31 C26 30 26 26 23 26 C20 26 20 31 16 30 C14 26 11 27 9 23 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M9 23 C11 16 18 18 22 16 C27 13 36 15 39 23 L35 28 C33 25 31 27 29 31 C26 30 26 26 23 26 C20 26 20 31 16 30 C14 26 11 27 9 23 Z" fill="#A9683A"/>
    </g>
    <g data-part="plate">
    <path class="sh" d="M3 26 H45 C43 36 37 41 30 41 H18 C11 41 5 36 3 26 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M3 26 H45 C43 36 37 41 30 41 H18 C11 41 5 36 3 26 Z" fill="#A9683A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="greens">
    <path class="gap" d="M5 20 A7 7 0 1 0 19 20 A7 7 0 1 0 5 20 Z"/>
    <path d="M5 20 A7 7 0 1 0 19 20 A7 7 0 1 0 5 20 Z"/>
    <path class="gap" d="M15.4 15.4 A8.6 8.6 0 1 0 32.6 15.4 A8.6 8.6 0 1 0 15.4 15.4 Z"/>
    <path d="M15.4 15.4 A8.6 8.6 0 1 0 32.6 15.4 A8.6 8.6 0 1 0 15.4 15.4 Z"/>
    <path class="gap" d="M29 20 A7 7 0 1 0 43 20 A7 7 0 1 0 29 20 Z"/>
    <path d="M29 20 A7 7 0 1 0 43 20 A7 7 0 1 0 29 20 Z"/>
    </g>
    <g data-part="sauce">
    <path class="gap" d="M9 23 C11 16 18 18 22 16 C27 13 36 15 39 23 L35 28 C33 25 31 27 29 31 C26 30 26 26 23 26 C20 26 20 31 16 30 C14 26 11 27 9 23 Z"/>
    <path d="M9 23 C11 16 18 18 22 16 C27 13 36 15 39 23 L35 28 C33 25 31 27 29 31 C26 30 26 26 23 26 C20 26 20 31 16 30 C14 26 11 27 9 23 Z"/>
    </g>
    <g data-part="plate">
    <path class="gap" d="M3 26 H45 C43 36 37 41 30 41 H18 C11 41 5 36 3 26 Z"/>
    <path d="M3 26 H45 C43 36 37 41 30 41 H18 C11 41 5 36 3 26 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="greens">
    <path class="s" d="M5 20 A7 7 0 1 0 19 20 A7 7 0 1 0 5 20 Z"/>
    <path class="s" d="M15.4 15.4 A8.6 8.6 0 1 0 32.6 15.4 A8.6 8.6 0 1 0 15.4 15.4 Z"/>
    <path class="s" d="M29 20 A7 7 0 1 0 43 20 A7 7 0 1 0 29 20 Z"/>
    </g>
    <g data-part="sauce">
    <path class="s ac" d="M9 23 C11 16 18 18 22 16 C27 13 36 15 39 23 L35 28 C33 25 31 27 29 31 C26 30 26 26 23 26 C20 26 20 31 16 30 C14 26 11 27 9 23 Z"/>
    </g>
    <g data-part="plate">
    <path class="s ac" d="M3 26 H45 C43 36 37 41 30 41 H18 C11 41 5 36 3 26 Z"/>
    </g>
    </g>`,
  pen: { 1: [36.2, 6.2], 4: [44, 7] },
  parts: { all: null, greens: "all", sauce: "all", plate: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "crunch" },
  ],
};
