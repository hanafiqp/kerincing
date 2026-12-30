// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "raincoat", label: "Raincoat", group: "Clothing", story: "Drops roll off", color: "#FFBE2E", accent: "#FF8A3D",
  body: "plastic", size: 0.6,
  glass: { front: ["coat"], back: ["hood"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hood">
    <path class="sh" d="M24 2.6 C31 2.6 35 7 35 14 L24 18 L13 14 C13 7 17 2.6 24 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 2.6 C31 2.6 35 7 35 14 L24 18 L13 14 C13 7 17 2.6 24 2.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="coat">
    <path class="sh" d="M15 13 C18 17 30 17 33 13 L42 17 L45 35 A2 2 0 0 1 43 37.4 H37 V42 A2.4 2.4 0 0 1 34.6 44.4 H13.4 A2.4 2.4 0 0 1 11 42 V37.4 H5 A2 2 0 0 1 3 35 L6 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 13 C18 17 30 17 33 13 L42 17 L45 35 A2 2 0 0 1 43 37.4 H37 V42 A2.4 2.4 0 0 1 34.6 44.4 H13.4 A2.4 2.4 0 0 1 11 42 V37.4 H5 A2 2 0 0 1 3 35 L6 17 Z" fill="#FFBE2E"/>
    <path d="M24 18.4 L24 43" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="29" cy="25" r="1.8" fill="#c1922f"/>
    <circle cx="29" cy="33" r="1.8" fill="#c1922f"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hood">
    <path class="gap" d="M24 2.6 C31 2.6 35 7 35 14 L24 18 L13 14 C13 7 17 2.6 24 2.6 Z"/>
    <path d="M24 2.6 C31 2.6 35 7 35 14 L24 18 L13 14 C13 7 17 2.6 24 2.6 Z"/>
    </g>
    <g data-part="coat">
    <path class="gap" d="M15 13 C18 17 30 17 33 13 L42 17 L45 35 A2 2 0 0 1 43 37.4 H37 V42 A2.4 2.4 0 0 1 34.6 44.4 H13.4 A2.4 2.4 0 0 1 11 42 V37.4 H5 A2 2 0 0 1 3 35 L6 17 Z"/>
    <path d="M15 13 C18 17 30 17 33 13 L42 17 L45 35 A2 2 0 0 1 43 37.4 H37 V42 A2.4 2.4 0 0 1 34.6 44.4 H13.4 A2.4 2.4 0 0 1 11 42 V37.4 H5 A2 2 0 0 1 3 35 L6 17 Z"/>
    <path class="ko" d="M23.9 18.4 Q22.6 18.4 22.6 19.7 L22.6 41.7 Q22.6 43 23.9 43 L24.1 43 Q25.4 43 25.4 41.7 L25.4 19.7 Q25.4 18.4 24.1 18.4 Z"/>
    <circle class="ko" cx="29" cy="25" r="1.8"/>
    <circle class="ko" cx="29" cy="33" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hood">
    <path class="s ac" d="M24 2.6 C31 2.6 35 7 35 14 L24 18 L13 14 C13 7 17 2.6 24 2.6 Z"/>
    </g>
    <g data-part="coat">
    <path class="s" d="M15 13 C18 17 30 17 33 13 L42 17 L45 35 A2 2 0 0 1 43 37.4 H37 V42 A2.4 2.4 0 0 1 34.6 44.4 H13.4 A2.4 2.4 0 0 1 11 42 V37.4 H5 A2 2 0 0 1 3 35 L6 17 Z"/>
    <path d="M24 18.4 L24 43"/>
    <circle class="dot" cx="29" cy="25" r="1.53"/>
    <circle class="dot" cx="29" cy="33" r="1.53"/>
    </g>
    </g>`,
  pen: { 1: [31.4, 7.4] },
  parts: { all: null, hood: "all", coat: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 8], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "rain" },
  ],
};
