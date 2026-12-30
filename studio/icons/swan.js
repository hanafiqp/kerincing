// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "swan", label: "Swan", group: "Wild animals", story: "Glides on the lake", color: "#8FA6C6", accent: "#FF8A3D",
  body: "creature", size: 1,
  glass: { front: ["body"], back: ["beak"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="beak">
    <path class="sh" d="M14 10 L4.4 14.6 A1.4 1.4 0 0 0 5.4 17 L14.4 16.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14 10 L4.4 14.6 A1.4 1.4 0 0 0 5.4 17 L14.4 16.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M12.4 12 A7 7 0 0 1 26.4 12 C26.4 19 20 22 20.6 27 C26 20.6 38 19.6 44.6 21 C44 25 43 27 41 29 C44 31 43 35 40 38 C36 42 28 43.4 22 42.6 C12 41.4 8.4 33 12 26 C14.6 21 18.4 18 18.6 13.4 C17 15 14.4 14.6 12.4 12 Z" fill="#6e809f" transform="translate(0 1.6)"/>
    <path d="M12.4 12 A7 7 0 0 1 26.4 12 C26.4 19 20 22 20.6 27 C26 20.6 38 19.6 44.6 21 C44 25 43 27 41 29 C44 31 43 35 40 38 C36 42 28 43.4 22 42.6 C12 41.4 8.4 33 12 26 C14.6 21 18.4 18 18.6 13.4 C17 15 14.4 14.6 12.4 12 Z" fill="#8FA6C6"/>
    <circle cx="19" cy="10.2" r="1.7" fill="#6e809f"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="beak">
    <path class="gap" d="M14 10 L4.4 14.6 A1.4 1.4 0 0 0 5.4 17 L14.4 16.6 Z"/>
    <path d="M14 10 L4.4 14.6 A1.4 1.4 0 0 0 5.4 17 L14.4 16.6 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M12.4 12 A7 7 0 0 1 26.4 12 C26.4 19 20 22 20.6 27 C26 20.6 38 19.6 44.6 21 C44 25 43 27 41 29 C44 31 43 35 40 38 C36 42 28 43.4 22 42.6 C12 41.4 8.4 33 12 26 C14.6 21 18.4 18 18.6 13.4 C17 15 14.4 14.6 12.4 12 Z"/>
    <path d="M12.4 12 A7 7 0 0 1 26.4 12 C26.4 19 20 22 20.6 27 C26 20.6 38 19.6 44.6 21 C44 25 43 27 41 29 C44 31 43 35 40 38 C36 42 28 43.4 22 42.6 C12 41.4 8.4 33 12 26 C14.6 21 18.4 18 18.6 13.4 C17 15 14.4 14.6 12.4 12 Z"/>
    <circle class="ko" cx="19" cy="10.2" r="1.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="beak">
    <path class="s ac" d="M14 10 L4.4 14.6 A1.4 1.4 0 0 0 5.4 17 L14.4 16.6 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M12.4 12 A7 7 0 0 1 26.4 12 C26.4 19 20 22 20.6 27 C26 20.6 38 19.6 44.6 21 C44 25 43 27 41 29 C44 31 43 35 40 38 C36 42 28 43.4 22 42.6 C12 41.4 8.4 33 12 26 C14.6 21 18.4 18 18.6 13.4 C17 15 14.4 14.6 12.4 12 Z"/>
    <circle class="dot" cx="19" cy="10.2" r="1.44"/>
    </g>
    </g>`,
  pen: { 1: [46.4, 7.4] },
  parts: { all: null, beak: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-3, 0], hold: 160, sfx: "water" },
  ],
};
