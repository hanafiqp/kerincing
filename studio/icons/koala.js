// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "koala", label: "Koala", group: "Wild animals", story: "Hugs the tree", color: "#8FA3C4", accent: "#5F77A3",
  body: "creature", size: 1.4,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M0 14 A8.4 8.4 0 1 0 16.8 14 A8.4 8.4 0 1 0 0 14 Z" fill="#4a5d85" transform="translate(0 1.6)"/>
    <path d="M0 14 A8.4 8.4 0 1 0 16.8 14 A8.4 8.4 0 1 0 0 14 Z" fill="#5F77A3"/>
    <path class="sh" d="M31.2 14 A8.4 8.4 0 1 0 48 14 A8.4 8.4 0 1 0 31.2 14 Z" fill="#4a5d85" transform="translate(0 1.6)"/>
    <path d="M31.2 14 A8.4 8.4 0 1 0 48 14 A8.4 8.4 0 1 0 31.2 14 Z" fill="#5F77A3"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 9.6 C33.6 9.6 39.6 16.4 39.6 25.6 C39.6 36 33 43 24 43 C15 43 8.4 36 8.4 25.6 C8.4 16.4 14.4 9.6 24 9.6 Z" fill="#6e7e9e" transform="translate(0 1.6)"/>
    <path d="M24 9.6 C33.6 9.6 39.6 16.4 39.6 25.6 C39.6 36 33 43 24 43 C15 43 8.4 36 8.4 25.6 C8.4 16.4 14.4 9.6 24 9.6 Z" fill="#8FA3C4"/>
    <path d="M24 21.6 C27 21.6 28.6 24 28.6 28 C28.6 32.4 26.6 35 24 35 C21.4 35 19.4 32.4 19.4 28 C19.4 24 21 21.6 24 21.6 Z" fill="#26315C"/>
    <circle cx="15.4" cy="23.4" r="2" fill="#26315C"/>
    <circle cx="32.6" cy="23.4" r="2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M0 14 A8.4 8.4 0 1 0 16.8 14 A8.4 8.4 0 1 0 0 14 Z"/>
    <path d="M0 14 A8.4 8.4 0 1 0 16.8 14 A8.4 8.4 0 1 0 0 14 Z"/>
    <path class="gap" d="M31.2 14 A8.4 8.4 0 1 0 48 14 A8.4 8.4 0 1 0 31.2 14 Z"/>
    <path d="M31.2 14 A8.4 8.4 0 1 0 48 14 A8.4 8.4 0 1 0 31.2 14 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 9.6 C33.6 9.6 39.6 16.4 39.6 25.6 C39.6 36 33 43 24 43 C15 43 8.4 36 8.4 25.6 C8.4 16.4 14.4 9.6 24 9.6 Z"/>
    <path d="M24 9.6 C33.6 9.6 39.6 16.4 39.6 25.6 C39.6 36 33 43 24 43 C15 43 8.4 36 8.4 25.6 C8.4 16.4 14.4 9.6 24 9.6 Z"/>
    <path class="ko" d="M24 21.6 C27 21.6 28.6 24 28.6 28 C28.6 32.4 26.6 35 24 35 C21.4 35 19.4 32.4 19.4 28 C19.4 24 21 21.6 24 21.6 Z"/>
    <circle class="ko" cx="15.4" cy="23.4" r="2"/>
    <circle class="ko" cx="32.6" cy="23.4" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M0 14 A8.4 8.4 0 1 0 16.8 14 A8.4 8.4 0 1 0 0 14 Z"/>
    <path class="s ac" d="M31.2 14 A8.4 8.4 0 1 0 48 14 A8.4 8.4 0 1 0 31.2 14 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 9.6 C33.6 9.6 39.6 16.4 39.6 25.6 C39.6 36 33 43 24 43 C15 43 8.4 36 8.4 25.6 C8.4 16.4 14.4 9.6 24 9.6 Z"/>
    <path class="dot" d="M24 21.6 C27 21.6 28.6 24 28.6 28 C28.6 32.4 26.6 35 24 35 C21.4 35 19.4 32.4 19.4 28 C19.4 24 21 21.6 24 21.6 Z"/>
    <circle class="dot" cx="15.4" cy="23.4" r="1.7"/>
    <circle class="dot" cx="32.6" cy="23.4" r="1.7"/>
    </g>
    </g>`,
  pen: { 2: [29.6, 7.1] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 7, cycles: 2, tone: "none", sfx: "rasp" },
  ],
};
