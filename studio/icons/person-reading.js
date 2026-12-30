// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "person-reading", label: "Person reading", group: "People", story: "Turns a page", color: "#FF8A3D", accent: "#4A90FF",
  body: "paper", size: 0.9,
  glass: { front: ["person"], back: ["book"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="person">
    <path class="sh" d="M17.4 10 A6.6 6.6 0 1 0 30.6 10 A6.6 6.6 0 1 0 17.4 10 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17.4 10 A6.6 6.6 0 1 0 30.6 10 A6.6 6.6 0 1 0 17.4 10 Z" fill="#FF8A3D"/>
    <path class="sh" d="M9 30 C9 23 14 19.4 24 19.4 C34 19.4 39 23 39 30 V36 H9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9 30 C9 23 14 19.4 24 19.4 C34 19.4 39 23 39 30 V36 H9 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="book">
    <path class="sh" d="M23 28 C17 25 9 25 4 27 V42.6 C9 40.6 17 40.6 23 44 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M23 28 C17 25 9 25 4 27 V42.6 C9 40.6 17 40.6 23 44 Z" fill="#4A90FF"/>
    <path class="sh" d="M25 28 C31 25 39 25 44 27 V42.6 C39 40.6 31 40.6 25 44 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M25 28 C31 25 39 25 44 27 V42.6 C39 40.6 31 40.6 25 44 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="person">
    <path class="gap" d="M17.4 10 A6.6 6.6 0 1 0 30.6 10 A6.6 6.6 0 1 0 17.4 10 Z"/>
    <path d="M17.4 10 A6.6 6.6 0 1 0 30.6 10 A6.6 6.6 0 1 0 17.4 10 Z"/>
    <path class="gap" d="M9 30 C9 23 14 19.4 24 19.4 C34 19.4 39 23 39 30 V36 H9 Z"/>
    <path d="M9 30 C9 23 14 19.4 24 19.4 C34 19.4 39 23 39 30 V36 H9 Z"/>
    </g>
    <g data-part="book">
    <path class="gap" d="M23 28 C17 25 9 25 4 27 V42.6 C9 40.6 17 40.6 23 44 Z"/>
    <path d="M23 28 C17 25 9 25 4 27 V42.6 C9 40.6 17 40.6 23 44 Z"/>
    <path class="gap" d="M25 28 C31 25 39 25 44 27 V42.6 C39 40.6 31 40.6 25 44 Z"/>
    <path d="M25 28 C31 25 39 25 44 27 V42.6 C39 40.6 31 40.6 25 44 Z"/>
    </g>`,
  line: `
    <g data-part="person">
    <path class="s" d="M17.4 10 A6.6 6.6 0 1 0 30.6 10 A6.6 6.6 0 1 0 17.4 10 Z"/>
    <path class="s" d="M9 30 C9 23 14 19.4 24 19.4 C34 19.4 39 23 39 30 V36 H9 Z"/>
    </g>
    <g data-part="book">
    <path class="s ac" d="M23 28 C17 25 9 25 4 27 V42.6 C9 40.6 17 40.6 23 44 Z"/>
    <path class="s ac" d="M25 28 C31 25 39 25 44 27 V42.6 C39 40.6 31 40.6 25 44 Z"/>
    </g>`,
  pen: { 2: [42.8, 6.2], 3: [21.2, 6.2] },
  parts: { person: null, book: null },
  motion: [
    { verb: "slide", part: "book", by: [0, -2.4], hold: 50, sfx: "rustle" },
    { verb: "slide", part: "person", by: [0, 1], hold: 50, sfx: "none" },
  ],
};
