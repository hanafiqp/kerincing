// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "petri-dish", label: "Petri dish", group: "Science", story: "Colony grows", color: "#8CCB3F", accent: "#FF5C93",
  body: "glass", size: 0.6,
  glass: { front: ["dish"], back: ["bugs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dish">
    <path d="M7 24 A17 17 0 1 0 41 24 A17 17 0 1 0 7 24 Z" fill="#e6f4d5"/>
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 8 A16 16 0 1 1 24 40 A16 16 0 1 1 24 8 Z" fill="#6c9b3b" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 8 A16 16 0 1 1 24 40 A16 16 0 1 1 24 8 Z" fill="#8CCB3F"/>
    </g>
    <g data-part="bugs">
    <path class="sh" d="M14 19.6 A5 5 0 1 0 24 19.6 A5 5 0 1 0 14 19.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M14 19.6 A5 5 0 1 0 24 19.6 A5 5 0 1 0 14 19.6 Z" fill="#FF5C93"/>
    <path class="sh" d="M26.2 23 A3.8 3.8 0 1 0 33.8 23 A3.8 3.8 0 1 0 26.2 23 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M26.2 23 A3.8 3.8 0 1 0 33.8 23 A3.8 3.8 0 1 0 26.2 23 Z" fill="#FF5C93"/>
    <path class="sh" d="M17.8 31.4 A3.6 3.6 0 1 0 25 31.4 A3.6 3.6 0 1 0 17.8 31.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17.8 31.4 A3.6 3.6 0 1 0 25 31.4 A3.6 3.6 0 1 0 17.8 31.4 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dish">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 8 A16 16 0 1 1 24 40 A16 16 0 1 1 24 8 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 8 A16 16 0 1 1 24 40 A16 16 0 1 1 24 8 Z"/>
    </g>
    <g data-part="bugs">
    <path class="gap" d="M14 19.6 A5 5 0 1 0 24 19.6 A5 5 0 1 0 14 19.6 Z"/>
    <path d="M14 19.6 A5 5 0 1 0 24 19.6 A5 5 0 1 0 14 19.6 Z"/>
    <path class="gap" d="M26.2 23 A3.8 3.8 0 1 0 33.8 23 A3.8 3.8 0 1 0 26.2 23 Z"/>
    <path d="M26.2 23 A3.8 3.8 0 1 0 33.8 23 A3.8 3.8 0 1 0 26.2 23 Z"/>
    <path class="gap" d="M17.8 31.4 A3.6 3.6 0 1 0 25 31.4 A3.6 3.6 0 1 0 17.8 31.4 Z"/>
    <path d="M17.8 31.4 A3.6 3.6 0 1 0 25 31.4 A3.6 3.6 0 1 0 17.8 31.4 Z"/>
    </g>`,
  line: `
    <g data-part="dish">
    <path class="s lt" d="M7 24 A17 17 0 1 0 41 24 A17 17 0 1 0 7 24 Z"/>
    <path class="s" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 8 A16 16 0 1 1 24 40 A16 16 0 1 1 24 8 Z"/>
    </g>
    <g data-part="bugs">
    <path class="s ac" d="M14 19.6 A5 5 0 1 0 24 19.6 A5 5 0 1 0 14 19.6 Z"/>
    <path class="s ac" d="M26.2 23 A3.8 3.8 0 1 0 33.8 23 A3.8 3.8 0 1 0 26.2 23 Z"/>
    <path class="s ac" d="M17.8 31.4 A3.6 3.6 0 1 0 25 31.4 A3.6 3.6 0 1 0 17.8 31.4 Z"/>
    </g>`,
  parts: { dish: null, bugs: null },
  motion: [
    { verb: "pop", part: "bugs", scale: 1.24, sfx: "bubble", beats: 2, gap: 220 },
  ],
};
