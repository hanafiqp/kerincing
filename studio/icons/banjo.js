// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "banjo", label: "Banjo", group: "More music", story: "Twangs", color: "#FF8A3D", accent: "#8A5636",
  body: "wood", size: 1,
  glass: { front: ["drum"], back: ["neck"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="neck">
    <path class="sh" d="M37.68 6.71 L39.76 8.59 A1.6 1.6 42 0 1 39.88 10.85 L24.62 27.79 A1.6 1.6 42 0 1 22.36 27.91 L20.28 26.04 A1.6 1.6 42 0 1 20.16 23.78 L35.42 6.83 A1.6 1.6 42 0 1 37.68 6.71 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M37.68 6.71 L39.76 8.59 A1.6 1.6 42 0 1 39.88 10.85 L24.62 27.79 A1.6 1.6 42 0 1 22.36 27.91 L20.28 26.04 A1.6 1.6 42 0 1 20.16 23.78 L35.42 6.83 A1.6 1.6 42 0 1 37.68 6.71 Z" fill="#8A5636"/>
    <path class="sh" d="M36.86 4.63 L41.92 9.18 A2 2 42 0 1 42.06 12.01 L39.39 14.98 A2 2 42 0 1 36.56 15.13 L31.51 10.58 A2 2 42 0 1 31.36 7.75 L34.04 4.78 A2 2 42 0 1 36.86 4.63 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M36.86 4.63 L41.92 9.18 A2 2 42 0 1 42.06 12.01 L39.39 14.98 A2 2 42 0 1 36.56 15.13 L31.51 10.58 A2 2 42 0 1 31.36 7.75 L34.04 4.78 A2 2 42 0 1 36.86 4.63 Z" fill="#8A5636"/>
    </g>
    <g data-part="drum">
    <path class="sh" d="M3.6 31.4 A13 13 0 1 0 29.6 31.4 A13 13 0 1 0 3.6 31.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.6 31.4 A13 13 0 1 0 29.6 31.4 A13 13 0 1 0 3.6 31.4 Z" fill="#FF8A3D"/>
    <path d="M8.6 31.4 A8 8 0 1 0 24.6 31.4 A8 8 0 1 0 8.6 31.4 Z" fill="#ffe5d4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="neck">
    <path class="gap" d="M37.68 6.71 L39.76 8.59 A1.6 1.6 42 0 1 39.88 10.85 L24.62 27.79 A1.6 1.6 42 0 1 22.36 27.91 L20.28 26.04 A1.6 1.6 42 0 1 20.16 23.78 L35.42 6.83 A1.6 1.6 42 0 1 37.68 6.71 Z"/>
    <path d="M37.68 6.71 L39.76 8.59 A1.6 1.6 42 0 1 39.88 10.85 L24.62 27.79 A1.6 1.6 42 0 1 22.36 27.91 L20.28 26.04 A1.6 1.6 42 0 1 20.16 23.78 L35.42 6.83 A1.6 1.6 42 0 1 37.68 6.71 Z"/>
    <path class="gap" d="M36.86 4.63 L41.92 9.18 A2 2 42 0 1 42.06 12.01 L39.39 14.98 A2 2 42 0 1 36.56 15.13 L31.51 10.58 A2 2 42 0 1 31.36 7.75 L34.04 4.78 A2 2 42 0 1 36.86 4.63 Z"/>
    <path d="M36.86 4.63 L41.92 9.18 A2 2 42 0 1 42.06 12.01 L39.39 14.98 A2 2 42 0 1 36.56 15.13 L31.51 10.58 A2 2 42 0 1 31.36 7.75 L34.04 4.78 A2 2 42 0 1 36.86 4.63 Z"/>
    </g>
    <g data-part="drum">
    <path class="gap" d="M3.6 31.4 A13 13 0 1 0 29.6 31.4 A13 13 0 1 0 3.6 31.4 Z"/>
    <path d="M3.6 31.4 A13 13 0 1 0 29.6 31.4 A13 13 0 1 0 3.6 31.4 Z"/>
    <path class="ko" d="M8.6 31.4 A8 8 0 1 0 24.6 31.4 A8 8 0 1 0 8.6 31.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="neck">
    <path class="s ac" d="M37.68 6.71 L39.76 8.59 A1.6 1.6 42 0 1 39.88 10.85 L24.62 27.79 A1.6 1.6 42 0 1 22.36 27.91 L20.28 26.04 A1.6 1.6 42 0 1 20.16 23.78 L35.42 6.83 A1.6 1.6 42 0 1 37.68 6.71 Z"/>
    <path class="s ac" d="M36.86 4.63 L41.92 9.18 A2 2 42 0 1 42.06 12.01 L39.39 14.98 A2 2 42 0 1 36.56 15.13 L31.51 10.58 A2 2 42 0 1 31.36 7.75 L34.04 4.78 A2 2 42 0 1 36.86 4.63 Z"/>
    </g>
    <g data-part="drum">
    <path class="s" d="M3.6 31.4 A13 13 0 1 0 29.6 31.4 A13 13 0 1 0 3.6 31.4 Z"/>
    <path class="s lt" d="M8.6 31.4 A8 8 0 1 0 24.6 31.4 A8 8 0 1 0 8.6 31.4 Z"/>
    </g>
    </g>`,
  parts: { all: null, neck: "all", drum: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [16, 32], amp: 7, cycles: 2, tone: "none", sfx: "strum" },
  ],
};
