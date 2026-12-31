// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mic-search", label: "Mic search", group: "Sound actions", story: "Mic drops, lens looks round", color: "#6E7BFF", accent: "#46C8FF",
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
    <path class="sh" d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z" fill="#46C8FF"/>
    <path class="sh" d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z" fill="#46C8FF"/>
    <path d="M29.57 32.4 A3.83 3.83 0 1 0 37.23 32.4 A3.83 3.83 0 1 0 29.57 32.4 Z" fill="#fff"/>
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
    <path class="gap" d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z"/>
    <path class="gap" d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z"/>
    <path d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z"/>
    <path d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z"/>
    <path class="ko" d="M29.77 32.4 A3.63 3.63 0 1 0 37.03 32.4 A3.63 3.63 0 1 0 29.77 32.4 Z"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z"/>
    <circle class="s lt" cx="33.4" cy="32.4" r="6.6"/>
    </g>`,
  pen: { 0: [88.4, 7.4], 1: [6.2, 6.2], 2: "M38.6 37.6 L42.55 41.55" },
  parts: { stand: null, head: null, mark: null },
  motion: [
    { verb: "press", part: "head", depth: 2, sfx: "click" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
