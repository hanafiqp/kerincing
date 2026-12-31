// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ticket-circle", label: "Ticket circle", group: "Things on a circle", story: "Button swells, stub tears", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M16.93 18.05 H31.07 A1.67 1.67 0 0 1 32.74 19.72 V21.77 A2.23 2.23 0 0 0 32.74 26.23 V28.28 A1.67 1.67 0 0 1 31.07 29.95 H16.93 A1.67 1.67 0 0 1 15.26 28.28 V26.23 A2.23 2.23 0 0 0 15.26 21.77 V19.72 A1.67 1.67 0 0 1 16.93 18.05 Z M26.23 26.42 Q27.11 26.42 27.11 25.54 L27.11 22.46 Q27.11 21.58 26.23 21.58 L26.23 21.58 Q25.36 21.58 25.36 22.46 L25.36 25.54 Q25.36 26.42 26.23 26.42 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.93 18.05 H31.07 A1.67 1.67 0 0 1 32.74 19.72 V21.77 A2.23 2.23 0 0 0 32.74 26.23 V28.28 A1.67 1.67 0 0 1 31.07 29.95 H16.93 A1.67 1.67 0 0 1 15.26 28.28 V26.23 A2.23 2.23 0 0 0 15.26 21.77 V19.72 A1.67 1.67 0 0 1 16.93 18.05 Z M26.23 26.42 Q27.11 26.42 27.11 25.54 L27.11 22.46 Q27.11 21.58 26.23 21.58 L26.23 21.58 Q25.36 21.58 25.36 22.46 L25.36 25.54 Q25.36 26.42 26.23 26.42 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M16.93 18.05 H31.07 A1.67 1.67 0 0 1 32.74 19.72 V21.77 A2.23 2.23 0 0 0 32.74 26.23 V28.28 A1.67 1.67 0 0 1 31.07 29.95 H16.93 A1.67 1.67 0 0 1 15.26 28.28 V26.23 A2.23 2.23 0 0 0 15.26 21.77 V19.72 A1.67 1.67 0 0 1 16.93 18.05 Z"/>
    <path d="M26.23 21.58 L26.23 26.42"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "snip", delay: 150 },
  ],
};
