// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mic-user", label: "Mic user", group: "Sound actions", story: "Mic drops, face nods", color: "#6E7BFF", accent: "#20C997",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["stand", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stand">
    <path class="sh" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z" fill="#5660c9" transform="translate(0 1.6)"/>
    <path d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z" fill="#6E7BFF"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z" fill="#5660c9" transform="translate(0 1.6)"/>
    <path d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z" fill="#6E7BFF"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stand">
    <path class="gap" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    <path d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    <path d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z"/>
    <path d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z"/>
    <path d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z"/>
    </g>
    </g>`,
  pen: { 0: [129.2, 7.4], 1: [6.2, 6.2] },
  parts: { stand: null, head: null, mark: null, face: "mark" },
  motion: [
    { verb: "press", part: "head", depth: 2, sfx: "click" },
    { verb: "ring", part: "face", pivot: [35, 34], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
