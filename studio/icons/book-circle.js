// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-circle", label: "Book circle", group: "Things on a circle", story: "Button swells, pages turn", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M24 18.61 C21.77 16.93 18.42 16.56 15.44 17.12 V29.58 C18.42 29.02 21.77 29.39 24 31.25 C26.23 29.39 29.58 29.02 32.56 29.58 V17.12 C29.58 16.56 26.23 16.93 24 18.61 Z M24 28.09 Q24.8 28.09 24.8 27.29 L24.8 22.02 Q24.8 21.21 24 21.21 L24 21.21 Q23.2 21.21 23.2 22.02 L23.2 27.29 Q23.2 28.09 24 28.09 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 18.61 C21.77 16.93 18.42 16.56 15.44 17.12 V29.58 C18.42 29.02 21.77 29.39 24 31.25 C26.23 29.39 29.58 29.02 32.56 29.58 V17.12 C29.58 16.56 26.23 16.93 24 18.61 Z M24 28.09 Q24.8 28.09 24.8 27.29 L24.8 22.02 Q24.8 21.21 24 21.21 L24 21.21 Q23.2 21.21 23.2 22.02 L23.2 27.29 Q23.2 28.09 24 28.09 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M24 18.61 C21.77 16.93 18.42 16.56 15.44 17.12 V29.58 C18.42 29.02 21.77 29.39 24 31.25 C26.23 29.39 29.58 29.02 32.56 29.58 V17.12 C29.58 16.56 26.23 16.93 24 18.61 Z"/>
    <path d="M24 21.21 L24 28.09"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 8, cycles: 2, tone: "none", sfx: "rustle", delay: 150 },
  ],
};
