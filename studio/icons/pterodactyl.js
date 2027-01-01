// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pterodactyl", label: "Pterodactyl", group: "Wild animals", story: "First one to the sky", color: "#FF8A3D", accent: "#FF5263",
  body: "creature", size: 3,
  glass: { front: ["head"], back: ["body"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M24 15 C29 11 36 9 46 11 C42 15 40 19 40 25 C36 22 33 23 31 27 L26 34 L25 44 L22 34 L17 27 C15 23 12 22 8 25 C8 19 6 15 2 11 C10 9 17 11 20 14 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 15 C29 11 36 9 46 11 C42 15 40 19 40 25 C36 22 33 23 31 27 L26 34 L25 44 L22 34 L17 27 C15 23 12 22 8 25 C8 19 6 15 2 11 C10 9 17 11 20 14 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M20 15 L14 4 L24 8 C28 8 30 10 30 13 L41 18 L27 20 C23 21 20 19 20 15 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20 15 L14 4 L24 8 C28 8 30 10 30 13 L41 18 L27 20 C23 21 20 19 20 15 Z" fill="#FF5263"/>
    <circle cx="25" cy="13" r="1.5" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M24 15 C29 11 36 9 46 11 C42 15 40 19 40 25 C36 22 33 23 31 27 L26 34 L25 44 L22 34 L17 27 C15 23 12 22 8 25 C8 19 6 15 2 11 C10 9 17 11 20 14 Z"/>
    <path d="M24 15 C29 11 36 9 46 11 C42 15 40 19 40 25 C36 22 33 23 31 27 L26 34 L25 44 L22 34 L17 27 C15 23 12 22 8 25 C8 19 6 15 2 11 C10 9 17 11 20 14 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M20 15 L14 4 L24 8 C28 8 30 10 30 13 L41 18 L27 20 C23 21 20 19 20 15 Z"/>
    <path d="M20 15 L14 4 L24 8 C28 8 30 10 30 13 L41 18 L27 20 C23 21 20 19 20 15 Z"/>
    <circle class="ko" cx="25" cy="13" r="1.5"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M24 15 C29 11 36 9 46 11 C42 15 40 19 40 25 C36 22 33 23 31 27 L26 34 L25 44 L22 34 L17 27 C15 23 12 22 8 25 C8 19 6 15 2 11 C10 9 17 11 20 14 Z"/>
    </g>
    <g data-part="head">
    <path class="s ac" d="M20 15 L14 4 L24 8 C28 8 30 10 30 13 L41 18 L27 20 C23 21 20 19 20 15 Z"/>
    <circle class="dot" cx="25" cy="13" r="1.3"/>
    </g>
    </g>`,
  pen: { 0: [14, 7.4] },
  parts: { all: null, body: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 30], amp: 9, cycles: 2, tone: "none", sfx: "swoosh" },
  ],
};
