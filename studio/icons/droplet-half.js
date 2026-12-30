// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "droplet-half", label: "Droplet half", group: "Weather", story: "Fills halfway", color: "#2F9BFF",
  body: "water", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="drop">
    <path class="sh" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z" fill="#2F9BFF"/>
    <path d="M24 9.4 C29 16 34.6 22.4 34.6 28.4 C31 31 27.6 26 24 28.4 C20.4 31 17 26 13.4 28.4 C13.4 22.4 19 16 24 9.4 Z" fill="#d1e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="drop">
    <path class="gap" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path class="ko" d="M24 9.4 C29 16 34.6 22.4 34.6 28.4 C31 31 27.6 26 24 28.4 C20.4 31 17 26 13.4 28.4 C13.4 22.4 19 16 24 9.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="drop">
    <path class="s" d="M24 3.4 A3 3 0 0 1 26.2 4.5 C33 13.4 39.8 21 39.8 29 A15.8 15.8 0 0 1 8.2 29 C8.2 21 15 13.4 21.8 4.5 A3 3 0 0 1 24 3.4 Z"/>
    <path class="s lt" d="M24 9.4 C29 16 34.6 22.4 34.6 28.4 C31 31 27.6 26 24 28.4 C20.4 31 17 26 13.4 28.4 C13.4 22.4 19 16 24 9.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [11.6, 7.4] },
  parts: { all: null, drop: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], amp: 8, cycles: 2, tone: "none", sfx: "bubble" },
  ],
};
