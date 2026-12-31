// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-box-top-center", label: "Text box top center", group: "Align & justify", story: "Text moves to the top middle", color: "#2FC274", accent: "#FFC04D",
  body: "ui", size: 0.8,
  glass: { front: ["box"], back: [], top: ["text"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#2FC274"/>
    </g>
    <g data-part="text">
    <path class="sh" d="M17 10 H31 A2 2 0 0 1 33 12 V12.4 A2 2 0 0 1 31 14.4 H17 A2 2 0 0 1 15 12.4 V12 A2 2 0 0 1 17 10 Z" fill="#c19345" transform="translate(0 1.6)"/>
    <path d="M17 10 H31 A2 2 0 0 1 33 12 V12.4 A2 2 0 0 1 31 14.4 H17 A2 2 0 0 1 15 12.4 V12 A2 2 0 0 1 17 10 Z" fill="#FFC04D"/>
    <path class="sh" d="M19.4 16.8 H28.6 A2 2 0 0 1 30.6 18.8 V19.2 A2 2 0 0 1 28.6 21.2 H19.4 A2 2 0 0 1 17.4 19.2 V18.8 A2 2 0 0 1 19.4 16.8 Z" fill="#c19345" transform="translate(0 1.6)"/>
    <path d="M19.4 16.8 H28.6 A2 2 0 0 1 30.6 18.8 V19.2 A2 2 0 0 1 28.6 21.2 H19.4 A2 2 0 0 1 17.4 19.2 V18.8 A2 2 0 0 1 19.4 16.8 Z" fill="#FFC04D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="gap" d="M17 10 H31 A2 2 0 0 1 33 12 V12.4 A2 2 0 0 1 31 14.4 H17 A2 2 0 0 1 15 12.4 V12 A2 2 0 0 1 17 10 Z"/>
    <path d="M17 10 H31 A2 2 0 0 1 33 12 V12.4 A2 2 0 0 1 31 14.4 H17 A2 2 0 0 1 15 12.4 V12 A2 2 0 0 1 17 10 Z"/>
    <path class="gap" d="M19.4 16.8 H28.6 A2 2 0 0 1 30.6 18.8 V19.2 A2 2 0 0 1 28.6 21.2 H19.4 A2 2 0 0 1 17.4 19.2 V18.8 A2 2 0 0 1 19.4 16.8 Z"/>
    <path d="M19.4 16.8 H28.6 A2 2 0 0 1 30.6 18.8 V19.2 A2 2 0 0 1 28.6 21.2 H19.4 A2 2 0 0 1 17.4 19.2 V18.8 A2 2 0 0 1 19.4 16.8 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="s ac" d="M17 10 H31 A2 2 0 0 1 33 12 V12.4 A2 2 0 0 1 31 14.4 H17 A2 2 0 0 1 15 12.4 V12 A2 2 0 0 1 17 10 Z"/>
    <path class="s ac" d="M19.4 16.8 H28.6 A2 2 0 0 1 30.6 18.8 V19.2 A2 2 0 0 1 28.6 21.2 H19.4 A2 2 0 0 1 17.4 19.2 V18.8 A2 2 0 0 1 19.4 16.8 Z"/>
    </g>`,
  pen: { 0: [38.6, 7.4], 1: "M31.7 12.2 L16.3 12.2", 2: "M29.3 19 L18.7 19" },
  parts: { box: null, text: null },
  motion: [
    { verb: "slide", part: "text", by: [0, -2], hold: 100, sfx: "latch" },
  ],
};
