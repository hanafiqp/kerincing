// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wolf", label: "Wolf", group: "Wild animals", story: "Howls at the moon", color: "#7286AD", accent: "#4C5F8C",
  body: "creature", size: 2,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M7 3.6 L20 12.4 L8.6 24 Z" fill="#3c4c74" transform="translate(0 1.6)"/>
    <path d="M7 3.6 L20 12.4 L8.6 24 Z" fill="#4C5F8C"/>
    <path class="sh" d="M41 3.6 L28 12.4 L39.4 24 Z" fill="#3c4c74" transform="translate(0 1.6)"/>
    <path d="M41 3.6 L28 12.4 L39.4 24 Z" fill="#4C5F8C"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 9.6 C31 9.6 37 13 39.6 19 L44 28 L37 30.4 L30 43 A3.4 3.4 0 0 1 27 44.6 H21 A3.4 3.4 0 0 1 18 43 L11 30.4 L4 28 L8.4 19 C11 13 17 9.6 24 9.6 Z" fill="#59688d" transform="translate(0 1.6)"/>
    <path d="M24 9.6 C31 9.6 37 13 39.6 19 L44 28 L37 30.4 L30 43 A3.4 3.4 0 0 1 27 44.6 H21 A3.4 3.4 0 0 1 18 43 L11 30.4 L4 28 L8.4 19 C11 13 17 9.6 24 9.6 Z" fill="#7286AD"/>
    <path d="M24 23 L31 31 L27.6 42 H20.4 L17 31 Z" fill="#e0e4ed"/>
    <circle cx="15.6" cy="23" r="2" fill="#26315C"/>
    <circle cx="32.4" cy="23" r="2" fill="#26315C"/>
    <circle cx="24" cy="38" r="2.7" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M7 3.6 L20 12.4 L8.6 24 Z"/>
    <path d="M7 3.6 L20 12.4 L8.6 24 Z"/>
    <path class="gap" d="M41 3.6 L28 12.4 L39.4 24 Z"/>
    <path d="M41 3.6 L28 12.4 L39.4 24 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 9.6 C31 9.6 37 13 39.6 19 L44 28 L37 30.4 L30 43 A3.4 3.4 0 0 1 27 44.6 H21 A3.4 3.4 0 0 1 18 43 L11 30.4 L4 28 L8.4 19 C11 13 17 9.6 24 9.6 Z"/>
    <path d="M24 9.6 C31 9.6 37 13 39.6 19 L44 28 L37 30.4 L30 43 A3.4 3.4 0 0 1 27 44.6 H21 A3.4 3.4 0 0 1 18 43 L11 30.4 L4 28 L8.4 19 C11 13 17 9.6 24 9.6 Z"/>
    <path class="ko" d="M24 23 L31 31 L27.6 42 H20.4 L17 31 Z"/>
    <circle class="ko" cx="15.6" cy="23" r="2"/>
    <circle class="ko" cx="32.4" cy="23" r="2"/>
    <circle class="ko" cx="24" cy="38" r="2.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M7 3.6 L20 12.4 L8.6 24 Z"/>
    <path class="s ac" d="M41 3.6 L28 12.4 L39.4 24 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 9.6 C31 9.6 37 13 39.6 19 L44 28 L37 30.4 L30 43 A3.4 3.4 0 0 1 27 44.6 H21 A3.4 3.4 0 0 1 18 43 L11 30.4 L4 28 L8.4 19 C11 13 17 9.6 24 9.6 Z"/>
    <path class="s lt" d="M24 23 L31 31 L27.6 42 H20.4 L17 31 Z"/>
    <circle class="dot" cx="15.6" cy="23" r="1.7"/>
    <circle class="dot" cx="32.4" cy="23" r="1.7"/>
    <circle class="dot" cx="24" cy="38" r="2.29"/>
    </g>
    </g>`,
  pen: { 0: [44, 6.2], 3: [2.6, 6.2] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 12, cycles: 1, tone: "none", sfx: "howl" },
  ],
};
