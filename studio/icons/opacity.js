// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "opacity", label: "Opacity", group: "Drawing tools", story: "Fades drop by drop", color: "#3F9BFF",
  body: "water", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="drop">
    <path class="sh" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z" fill="#3F9BFF"/>
    <path d="M24 12 C28.6 18 34.4 23.6 34.4 29 A10.4 10.4 0 0 1 24 39.4 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="drop">
    <path class="gap" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path class="ko" d="M24 12 C28.6 18 34.4 23.6 34.4 29 A10.4 10.4 0 0 1 24 39.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="drop">
    <path class="s" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path class="s lt" d="M24 12 C28.6 18 34.4 23.6 34.4 29 A10.4 10.4 0 0 1 24 39.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [11.6, 7.4] },
  parts: { all: null, drop: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 0.9, sfx: "bubble" },
  ],
};
