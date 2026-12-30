// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mic-off", label: "Mic off", group: "Media controls", story: "Mic drops, line strikes it out", color: "#6E7BFF", accent: "#FF5263",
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
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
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
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s" d="M9.4 20.4 A2.3 2.3 0 0 1 14 20.4 V22 A10 10 0 0 0 34 22 V20.4 A2.3 2.3 0 0 1 38.6 20.4 V22 A14.6 14.6 0 0 1 26.3 36.4 V40 H31 A2.3 2.3 0 0 1 31 44.6 H17 A2.3 2.3 0 0 1 17 40 H21.7 V36.4 A14.6 14.6 0 0 1 9.4 22 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 3.4 H24 A8.4 8.4 0 0 1 32.4 11.8 V21 A8.4 8.4 0 0 1 24 29.4 H24 A8.4 8.4 0 0 1 15.6 21 V11.8 A8.4 8.4 0 0 1 24 3.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [50.6, 7.4], 1: [6.2, 6.2], 2: "M6.45 5.42 L41.55 42.58" },
  parts: { stand: null, head: null, mark: null },
  motion: [
    { verb: "press", part: "head", depth: 2, sfx: "click" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
