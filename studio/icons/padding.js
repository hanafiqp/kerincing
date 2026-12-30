// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "padding", label: "Padding", group: "Align & arrange", story: "Room grows inside", color: "#3F9BFF", accent: "#FFB52E",
  body: "rubber", size: 0.7,
  glass: { front: ["box"], back: ["inner"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z M18 13 A5 5 0 0 0 13 18 V30 A5 5 0 0 0 18 35 H30 A5 5 0 0 0 35 30 V18 A5 5 0 0 0 30 13 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z M18 13 A5 5 0 0 0 13 18 V30 A5 5 0 0 0 18 35 H30 A5 5 0 0 0 35 30 V18 A5 5 0 0 0 30 13 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="inner">
    <path class="sh" d="M21 18 H27 A3 3 0 0 1 30 21 V27 A3 3 0 0 1 27 30 H21 A3 3 0 0 1 18 27 V21 A3 3 0 0 1 21 18 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M21 18 H27 A3 3 0 0 1 30 21 V27 A3 3 0 0 1 27 30 H21 A3 3 0 0 1 18 27 V21 A3 3 0 0 1 21 18 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z M18 13 A5 5 0 0 0 13 18 V30 A5 5 0 0 0 18 35 H30 A5 5 0 0 0 35 30 V18 A5 5 0 0 0 30 13 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z M18 13 A5 5 0 0 0 13 18 V30 A5 5 0 0 0 18 35 H30 A5 5 0 0 0 35 30 V18 A5 5 0 0 0 30 13 Z"/>
    </g>
    <g data-part="inner">
    <path class="gap" d="M21 18 H27 A3 3 0 0 1 30 21 V27 A3 3 0 0 1 27 30 H21 A3 3 0 0 1 18 27 V21 A3 3 0 0 1 21 18 Z"/>
    <path d="M21 18 H27 A3 3 0 0 1 30 21 V27 A3 3 0 0 1 27 30 H21 A3 3 0 0 1 18 27 V21 A3 3 0 0 1 21 18 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z M18 13 A5 5 0 0 0 13 18 V30 A5 5 0 0 0 18 35 H30 A5 5 0 0 0 35 30 V18 A5 5 0 0 0 30 13 Z"/>
    </g>
    <g data-part="inner">
    <path class="s ac" d="M21 18 H27 A3 3 0 0 1 30 21 V27 A3 3 0 0 1 27 30 H21 A3 3 0 0 1 18 27 V21 A3 3 0 0 1 21 18 Z"/>
    </g>`,
  pen: { 0: [31, 6.6, "M14.5 8.5 H33.5 A6 6 0 0 1 39.5 14.5 V33.5 A6 6 0 0 1 33.5 39.5 H14.5 A6 6 0 0 1 8.5 33.5 V14.5 A6 6 0 0 1 14.5 8.5 Z"] },
  parts: { box: null, inner: null },
  motion: [
    { verb: "pop", part: "inner", scale: 0.8, sfx: "shrink" },
  ],
};
