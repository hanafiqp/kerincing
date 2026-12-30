// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fox", label: "Fox", group: "Wild animals", story: "Sneaks a look", color: "#FF8A3D", accent: "#D9571E",
  body: "creature", size: 0.55,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M5 4.6 A1.6 1.6 0 0 1 7.6 3.6 L20 13 L6.4 24 Z" fill="#a54623" transform="translate(0 1.6)"/>
    <path d="M5 4.6 A1.6 1.6 0 0 1 7.6 3.6 L20 13 L6.4 24 Z" fill="#D9571E"/>
    <path class="sh" d="M43 4.6 A1.6 1.6 0 0 0 40.4 3.6 L28 13 L41.6 24 Z" fill="#a54623" transform="translate(0 1.6)"/>
    <path d="M43 4.6 A1.6 1.6 0 0 0 40.4 3.6 L28 13 L41.6 24 Z" fill="#D9571E"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 10.4 C33 10.4 42 16 43.4 24.4 C41 34 32 43.6 24 43.6 C16 43.6 7 34 4.6 24.4 C6 16 15 10.4 24 10.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 10.4 C33 10.4 42 16 43.4 24.4 C41 34 32 43.6 24 43.6 C16 43.6 7 34 4.6 24.4 C6 16 15 10.4 24 10.4 Z" fill="#FF8A3D"/>
    <path d="M5.4 26 C12 24.6 19 27.4 24 35 C29 27.4 36 24.6 42.6 26 C40 34.6 31.6 43.6 24 43.6 C16.4 43.6 8 34.6 5.4 26 Z" fill="#ffe5d4"/>
    <circle cx="16" cy="22.6" r="2.1" fill="#26315C"/>
    <circle cx="32" cy="22.6" r="2.1" fill="#26315C"/>
    <circle cx="24" cy="39.4" r="2.6" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M5 4.6 A1.6 1.6 0 0 1 7.6 3.6 L20 13 L6.4 24 Z"/>
    <path d="M5 4.6 A1.6 1.6 0 0 1 7.6 3.6 L20 13 L6.4 24 Z"/>
    <path class="gap" d="M43 4.6 A1.6 1.6 0 0 0 40.4 3.6 L28 13 L41.6 24 Z"/>
    <path d="M43 4.6 A1.6 1.6 0 0 0 40.4 3.6 L28 13 L41.6 24 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 10.4 C33 10.4 42 16 43.4 24.4 C41 34 32 43.6 24 43.6 C16 43.6 7 34 4.6 24.4 C6 16 15 10.4 24 10.4 Z"/>
    <path d="M24 10.4 C33 10.4 42 16 43.4 24.4 C41 34 32 43.6 24 43.6 C16 43.6 7 34 4.6 24.4 C6 16 15 10.4 24 10.4 Z"/>
    <path class="ko" d="M5.4 26 C12 24.6 19 27.4 24 35 C29 27.4 36 24.6 42.6 26 C40 34.6 31.6 43.6 24 43.6 C16.4 43.6 8 34.6 5.4 26 Z"/>
    <circle class="ko" cx="16" cy="22.6" r="2.1"/>
    <circle class="ko" cx="32" cy="22.6" r="2.1"/>
    <circle class="ko" cx="24" cy="39.4" r="2.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M5 4.6 A1.6 1.6 0 0 1 7.6 3.6 L20 13 L6.4 24 Z"/>
    <path class="s ac" d="M43 4.6 A1.6 1.6 0 0 0 40.4 3.6 L28 13 L41.6 24 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 10.4 C33 10.4 42 16 43.4 24.4 C41 34 32 43.6 24 43.6 C16 43.6 7 34 4.6 24.4 C6 16 15 10.4 24 10.4 Z"/>
    <path class="s lt" d="M5.4 26 C12 24.6 19 27.4 24 35 C29 27.4 36 24.6 42.6 26 C40 34.6 31.6 43.6 24 43.6 C16.4 43.6 8 34.6 5.4 26 Z"/>
    <circle class="dot" cx="16" cy="22.6" r="1.78"/>
    <circle class="dot" cx="32" cy="22.6" r="1.78"/>
    <circle class="dot" cx="24" cy="39.4" r="2.21"/>
    </g>
    </g>`,
  pen: { 0: [4.4, 6.2], 1: [47.6, 6.2] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 8, cycles: 2, tone: "none", sfx: "woof" },
  ],
};
