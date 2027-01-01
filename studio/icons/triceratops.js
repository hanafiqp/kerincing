// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "triceratops", label: "Triceratops", group: "Wild animals", story: "Three horns, zero patience", color: "#2FC274", accent: "#FF8A3D",
  body: "creature", size: 7,
  glass: { front: ["head"], back: ["frill"], top: ["horns"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="frill">
    <path class="sh" d="M24 3.4 C37 3.4 45 12 44 23 C42 28 36 29 33 27 H15 C12 29 6 28 4 23 C3 12 11 3.4 24 3.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 3.4 C37 3.4 45 12 44 23 C42 28 36 29 33 27 H15 C12 29 6 28 4 23 C3 12 11 3.4 24 3.4 Z" fill="#FF8A3D"/>
    <circle cx="11" cy="16" r="2" fill="#fff"/>
    <circle cx="18" cy="9.6" r="2" fill="#fff"/>
    <circle cx="30" cy="9.6" r="2" fill="#fff"/>
    <circle cx="37" cy="16" r="2" fill="#fff"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 14 C32 14 36 19 36 26 C36 31 32 34 30 39 C29 43 27 44.6 24 44.6 C21 44.6 19 43 18 39 C16 34 12 31 12 26 C12 19 16 14 24 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 14 C32 14 36 19 36 26 C36 31 32 34 30 39 C29 43 27 44.6 24 44.6 C21 44.6 19 43 18 39 C16 34 12 31 12 26 C12 19 16 14 24 14 Z" fill="#2FC274"/>
    <circle cx="17" cy="27" r="2" fill="#26315C"/>
    <circle cx="31" cy="27" r="2" fill="#26315C"/>
    <circle cx="21" cy="39" r="1.4" fill="#26315C"/>
    <circle cx="27" cy="39" r="1.4" fill="#26315C"/>
    </g>
    <g data-part="horns">
    <path class="sh" d="M15 23 C11 20 9 15 10 9 C15 12 18 17 19 21 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M15 23 C11 20 9 15 10 9 C15 12 18 17 19 21 Z" fill="#FFE3B0"/>
    <path class="sh" d="M33 23 C37 20 39 15 38 9 C33 12 30 17 29 21 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M33 23 C37 20 39 15 38 9 C33 12 30 17 29 21 Z" fill="#FFE3B0"/>
    <path class="sh" d="M21.4 34 L24 26 L26.6 34 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M21.4 34 L24 26 L26.6 34 Z" fill="#FFE3B0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="frill">
    <path class="gap" d="M24 3.4 C37 3.4 45 12 44 23 C42 28 36 29 33 27 H15 C12 29 6 28 4 23 C3 12 11 3.4 24 3.4 Z"/>
    <path d="M24 3.4 C37 3.4 45 12 44 23 C42 28 36 29 33 27 H15 C12 29 6 28 4 23 C3 12 11 3.4 24 3.4 Z"/>
    <circle class="ko" cx="11" cy="16" r="2"/>
    <circle class="ko" cx="18" cy="9.6" r="2"/>
    <circle class="ko" cx="30" cy="9.6" r="2"/>
    <circle class="ko" cx="37" cy="16" r="2"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 14 C32 14 36 19 36 26 C36 31 32 34 30 39 C29 43 27 44.6 24 44.6 C21 44.6 19 43 18 39 C16 34 12 31 12 26 C12 19 16 14 24 14 Z"/>
    <path d="M24 14 C32 14 36 19 36 26 C36 31 32 34 30 39 C29 43 27 44.6 24 44.6 C21 44.6 19 43 18 39 C16 34 12 31 12 26 C12 19 16 14 24 14 Z"/>
    <circle class="ko" cx="17" cy="27" r="2"/>
    <circle class="ko" cx="31" cy="27" r="2"/>
    <circle class="ko" cx="21" cy="39" r="1.4"/>
    <circle class="ko" cx="27" cy="39" r="1.4"/>
    </g>
    <g data-part="horns">
    <path class="gap" d="M15 23 C11 20 9 15 10 9 C15 12 18 17 19 21 Z"/>
    <path d="M15 23 C11 20 9 15 10 9 C15 12 18 17 19 21 Z"/>
    <path class="gap" d="M33 23 C37 20 39 15 38 9 C33 12 30 17 29 21 Z"/>
    <path d="M33 23 C37 20 39 15 38 9 C33 12 30 17 29 21 Z"/>
    <path class="gap" d="M21.4 34 L24 26 L26.6 34 Z"/>
    <path d="M21.4 34 L24 26 L26.6 34 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="frill">
    <path class="s ac" d="M24 3.4 C37 3.4 45 12 44 23 C42 28 36 29 33 27 H15 C12 29 6 28 4 23 C3 12 11 3.4 24 3.4 Z"/>
    <circle class="dot" cx="11" cy="16" r="1.7"/>
    <circle class="dot" cx="18" cy="9.6" r="1.7"/>
    <circle class="dot" cx="30" cy="9.6" r="1.7"/>
    <circle class="dot" cx="37" cy="16" r="1.7"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 14 C32 14 36 19 36 26 C36 31 32 34 30 39 C29 43 27 44.6 24 44.6 C21 44.6 19 43 18 39 C16 34 12 31 12 26 C12 19 16 14 24 14 Z"/>
    <circle class="dot" cx="17" cy="27" r="1.7"/>
    <circle class="dot" cx="31" cy="27" r="1.7"/>
    <circle class="dot" cx="21" cy="39" r="1.3"/>
    <circle class="dot" cx="27" cy="39" r="1.3"/>
    </g>
    <g data-part="horns">
    <path class="s ac" d="M15 23 C11 20 9 15 10 9 C15 12 18 17 19 21 Z"/>
    <path class="s ac" d="M33 23 C37 20 39 15 38 9 C33 12 30 17 29 21 Z"/>
    <path class="s ac" d="M21.4 34 L24 26 L26.6 34 Z"/>
    </g>
    </g>`,
  pen: { 0: [5, 7.4], 10: "M16.43 21.02 L10.14 10.43", 11: "M31.57 21.02 L37.86 10.43" },
  parts: { all: null, frill: "all", head: "all", horns: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "boot" },
  ],
};
