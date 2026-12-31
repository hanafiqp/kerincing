// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ticket-square", label: "Ticket square", group: "Things on a square", story: "Button presses, stub tears", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M16.93 18.05 H31.07 A1.67 1.67 0 0 1 32.74 19.72 V21.77 A2.23 2.23 0 0 0 32.74 26.23 V28.28 A1.67 1.67 0 0 1 31.07 29.95 H16.93 A1.67 1.67 0 0 1 15.26 28.28 V26.23 A2.23 2.23 0 0 0 15.26 21.77 V19.72 A1.67 1.67 0 0 1 16.93 18.05 Z M26.23 26.42 Q27.11 26.42 27.11 25.54 L27.11 22.46 Q27.11 21.58 26.23 21.58 L26.23 21.58 Q25.36 21.58 25.36 22.46 L25.36 25.54 Q25.36 26.42 26.23 26.42 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.93 18.05 H31.07 A1.67 1.67 0 0 1 32.74 19.72 V21.77 A2.23 2.23 0 0 0 32.74 26.23 V28.28 A1.67 1.67 0 0 1 31.07 29.95 H16.93 A1.67 1.67 0 0 1 15.26 28.28 V26.23 A2.23 2.23 0 0 0 15.26 21.77 V19.72 A1.67 1.67 0 0 1 16.93 18.05 Z M26.23 26.42 Q27.11 26.42 27.11 25.54 L27.11 22.46 Q27.11 21.58 26.23 21.58 L26.23 21.58 Q25.36 21.58 25.36 22.46 L25.36 25.54 Q25.36 26.42 26.23 26.42 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M16.93 18.05 H31.07 A1.67 1.67 0 0 1 32.74 19.72 V21.77 A2.23 2.23 0 0 0 32.74 26.23 V28.28 A1.67 1.67 0 0 1 31.07 29.95 H16.93 A1.67 1.67 0 0 1 15.26 28.28 V26.23 A2.23 2.23 0 0 0 15.26 21.77 V19.72 A1.67 1.67 0 0 1 16.93 18.05 Z"/>
    <path d="M26.23 21.58 L26.23 26.42"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "snip", delay: 150 },
  ],
};
