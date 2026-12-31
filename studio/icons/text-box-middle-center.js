// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-box-middle-center", label: "Text box middle center", group: "Align & justify", story: "Text settles in the middle of the box", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 0.8,
  glass: { front: ["box"], back: [], top: ["text"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="text">
    <path class="sh" d="M17 19 H31 A2 2 0 0 1 33 21 V21.4 A2 2 0 0 1 31 23.4 H17 A2 2 0 0 1 15 21.4 V21 A2 2 0 0 1 17 19 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M17 19 H31 A2 2 0 0 1 33 21 V21.4 A2 2 0 0 1 31 23.4 H17 A2 2 0 0 1 15 21.4 V21 A2 2 0 0 1 17 19 Z" fill="#FFB52E"/>
    <path class="sh" d="M19.4 25.8 H28.6 A2 2 0 0 1 30.6 27.8 V28.2 A2 2 0 0 1 28.6 30.2 H19.4 A2 2 0 0 1 17.4 28.2 V27.8 A2 2 0 0 1 19.4 25.8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M19.4 25.8 H28.6 A2 2 0 0 1 30.6 27.8 V28.2 A2 2 0 0 1 28.6 30.2 H19.4 A2 2 0 0 1 17.4 28.2 V27.8 A2 2 0 0 1 19.4 25.8 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="gap" d="M17 19 H31 A2 2 0 0 1 33 21 V21.4 A2 2 0 0 1 31 23.4 H17 A2 2 0 0 1 15 21.4 V21 A2 2 0 0 1 17 19 Z"/>
    <path d="M17 19 H31 A2 2 0 0 1 33 21 V21.4 A2 2 0 0 1 31 23.4 H17 A2 2 0 0 1 15 21.4 V21 A2 2 0 0 1 17 19 Z"/>
    <path class="gap" d="M19.4 25.8 H28.6 A2 2 0 0 1 30.6 27.8 V28.2 A2 2 0 0 1 28.6 30.2 H19.4 A2 2 0 0 1 17.4 28.2 V27.8 A2 2 0 0 1 19.4 25.8 Z"/>
    <path d="M19.4 25.8 H28.6 A2 2 0 0 1 30.6 27.8 V28.2 A2 2 0 0 1 28.6 30.2 H19.4 A2 2 0 0 1 17.4 28.2 V27.8 A2 2 0 0 1 19.4 25.8 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="s ac" d="M17 19 H31 A2 2 0 0 1 33 21 V21.4 A2 2 0 0 1 31 23.4 H17 A2 2 0 0 1 15 21.4 V21 A2 2 0 0 1 17 19 Z"/>
    <path class="s ac" d="M19.4 25.8 H28.6 A2 2 0 0 1 30.6 27.8 V28.2 A2 2 0 0 1 28.6 30.2 H19.4 A2 2 0 0 1 17.4 28.2 V27.8 A2 2 0 0 1 19.4 25.8 Z"/>
    </g>`,
  pen: { 0: [38.6, 7.4], 1: "M31.7 21.2 L16.3 21.2", 2: "M29.3 28 L18.7 28" },
  parts: { box: null, text: null },
  motion: [
    { verb: "pop", part: "text", scale: 1.1, sfx: "latch" },
  ],
};
