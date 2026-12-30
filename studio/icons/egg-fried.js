// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "egg-fried", label: "Egg fried", group: "Food", story: "Yolk wobbles", color: "#8FA6C6", accent: "#FFBE2E",
  body: "food", size: 0.1,
  glass: { front: ["white"], back: ["yolk"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="white">
    <path class="sh" d="M24 4 C31 3 35 8 40 12 C46 17 44.6 25 42 31 C39 38 33 38 28 42 C22 46 13 43.6 9 37 C6 32 2.6 28 4 21 C5.4 14 10 13.6 14 9.6 C17 6.4 19.4 4.6 24 4 Z" fill="#6e809f" transform="translate(0 1.6)"/>
    <path d="M24 4 C31 3 35 8 40 12 C46 17 44.6 25 42 31 C39 38 33 38 28 42 C22 46 13 43.6 9 37 C6 32 2.6 28 4 21 C5.4 14 10 13.6 14 9.6 C17 6.4 19.4 4.6 24 4 Z" fill="#8FA6C6"/>
    </g>
    <g data-part="yolk">
    <path class="sh" d="M15 23 A9 9 0 1 0 33 23 A9 9 0 1 0 15 23 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 23 A9 9 0 1 0 33 23 A9 9 0 1 0 15 23 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="white">
    <path class="gap" d="M24 4 C31 3 35 8 40 12 C46 17 44.6 25 42 31 C39 38 33 38 28 42 C22 46 13 43.6 9 37 C6 32 2.6 28 4 21 C5.4 14 10 13.6 14 9.6 C17 6.4 19.4 4.6 24 4 Z"/>
    <path d="M24 4 C31 3 35 8 40 12 C46 17 44.6 25 42 31 C39 38 33 38 28 42 C22 46 13 43.6 9 37 C6 32 2.6 28 4 21 C5.4 14 10 13.6 14 9.6 C17 6.4 19.4 4.6 24 4 Z"/>
    </g>
    <g data-part="yolk">
    <path class="gap" d="M15 23 A9 9 0 1 0 33 23 A9 9 0 1 0 15 23 Z"/>
    <path d="M15 23 A9 9 0 1 0 33 23 A9 9 0 1 0 15 23 Z"/>
    </g>`,
  line: `
    <g data-part="white">
    <path class="s" d="M24 4 C31 3 35 8 40 12 C46 17 44.6 25 42 31 C39 38 33 38 28 42 C22 46 13 43.6 9 37 C6 32 2.6 28 4 21 C5.4 14 10 13.6 14 9.6 C17 6.4 19.4 4.6 24 4 Z"/>
    </g>
    <g data-part="yolk">
    <path class="s ac" d="M15 23 A9 9 0 1 0 33 23 A9 9 0 1 0 15 23 Z"/>
    </g>`,
  pen: { 0: [15.2, 7.4] },
  parts: { white: null, yolk: null },
  motion: [
    { verb: "pop", part: "yolk", scale: 1.14, sfx: "sizzle" },
    { verb: "press", part: "white", depth: 1.2, sfx: "none" },
  ],
};
