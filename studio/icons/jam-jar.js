// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jam-jar", label: "Jam jar", group: "Food", story: "Lid pops", color: "#FF5C93", accent: "#4A90FF",
  body: "glass", size: 0.5,
  glass: { front: ["jar"], back: ["cloth"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloth">
    <path class="sh" d="M7 9 A4 4 0 0 1 11 5 H37 A4 4 0 0 1 41 9 L43.4 15 L37 13.4 L31 16.4 L24 13.4 L17 16.4 L11 13.4 L4.6 15 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7 9 A4 4 0 0 1 11 5 H37 A4 4 0 0 1 41 9 L43.4 15 L37 13.4 L31 16.4 L24 13.4 L17 16.4 L11 13.4 L4.6 15 Z" fill="#4A90FF"/>
    </g>
    <g data-part="jar">
    <path class="sh" d="M10.4 17 H37.6 A3 3 0 0 1 40.6 20 V38.4 A6 6 0 0 1 34.6 44.4 H13.4 A6 6 0 0 1 7.4 38.4 V20 A3 3 0 0 1 10.4 17 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M10.4 17 H37.6 A3 3 0 0 1 40.6 20 V38.4 A6 6 0 0 1 34.6 44.4 H13.4 A6 6 0 0 1 7.4 38.4 V20 A3 3 0 0 1 10.4 17 Z" fill="#FF5C93"/>
    <path d="M24 37.9 C20.09 35.14 15.95 31.92 15.95 28.24 C15.95 23.41 21.93 22.49 24 26.86 C26.07 22.49 32.05 23.41 32.05 28.24 C32.05 31.92 27.91 35.14 24 37.9 Z" fill="#ffdbe7"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloth">
    <path class="gap" d="M7 9 A4 4 0 0 1 11 5 H37 A4 4 0 0 1 41 9 L43.4 15 L37 13.4 L31 16.4 L24 13.4 L17 16.4 L11 13.4 L4.6 15 Z"/>
    <path d="M7 9 A4 4 0 0 1 11 5 H37 A4 4 0 0 1 41 9 L43.4 15 L37 13.4 L31 16.4 L24 13.4 L17 16.4 L11 13.4 L4.6 15 Z"/>
    </g>
    <g data-part="jar">
    <path class="gap" d="M10.4 17 H37.6 A3 3 0 0 1 40.6 20 V38.4 A6 6 0 0 1 34.6 44.4 H13.4 A6 6 0 0 1 7.4 38.4 V20 A3 3 0 0 1 10.4 17 Z"/>
    <path d="M10.4 17 H37.6 A3 3 0 0 1 40.6 20 V38.4 A6 6 0 0 1 34.6 44.4 H13.4 A6 6 0 0 1 7.4 38.4 V20 A3 3 0 0 1 10.4 17 Z"/>
    <path class="ko" d="M24 37.9 C20.09 35.14 15.95 31.92 15.95 28.24 C15.95 23.41 21.93 22.49 24 26.86 C26.07 22.49 32.05 23.41 32.05 28.24 C32.05 31.92 27.91 35.14 24 37.9 Z"/>
    </g>`,
  line: `
    <g data-part="cloth">
    <path class="s ac" d="M7 9 A4 4 0 0 1 11 5 H37 A4 4 0 0 1 41 9 L43.4 15 L37 13.4 L31 16.4 L24 13.4 L17 16.4 L11 13.4 L4.6 15 Z"/>
    </g>
    <g data-part="jar">
    <path class="s" d="M10.4 17 H37.6 A3 3 0 0 1 40.6 20 V38.4 A6 6 0 0 1 34.6 44.4 H13.4 A6 6 0 0 1 7.4 38.4 V20 A3 3 0 0 1 10.4 17 Z"/>
    <path class="s lt" d="M24 37.9 C20.09 35.14 15.95 31.92 15.95 28.24 C15.95 23.41 21.93 22.49 24 26.86 C26.07 22.49 32.05 23.41 32.05 28.24 C32.05 31.92 27.91 35.14 24 37.9 Z"/>
    </g>`,
  pen: { 0: [23.6, 6.7], 1: [33.8, 7.4] },
  parts: { cloth: null, jar: null },
  motion: [
    { verb: "slide", part: "cloth", by: [0, -3.4], hold: 50, sfx: "pop" },
  ],
};
