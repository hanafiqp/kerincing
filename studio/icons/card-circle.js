// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-circle", label: "Card circle", group: "Things on a circle", story: "Button swells, card slides", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M17.86 17.49 H30.14 A2.42 2.42 0 0 1 32.56 19.91 V28.09 A2.42 2.42 0 0 1 30.14 30.51 H17.86 A2.42 2.42 0 0 1 15.44 28.09 V19.91 A2.42 2.42 0 0 1 17.86 17.49 Z M30.32 21.95 Q30.32 21.08 29.45 21.08 L18.55 21.08 Q17.68 21.08 17.68 21.95 L17.68 21.95 Q17.68 22.83 18.55 22.83 L29.45 22.83 Q30.32 22.83 30.32 21.95 Z M21.77 26.98 Q21.77 26.1 20.89 26.1 L19.48 26.1 Q18.61 26.1 18.61 26.98 L18.61 26.98 Q18.61 27.85 19.48 27.85 L20.89 27.85 Q21.77 27.85 21.77 26.98 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.86 17.49 H30.14 A2.42 2.42 0 0 1 32.56 19.91 V28.09 A2.42 2.42 0 0 1 30.14 30.51 H17.86 A2.42 2.42 0 0 1 15.44 28.09 V19.91 A2.42 2.42 0 0 1 17.86 17.49 Z M30.32 21.95 Q30.32 21.08 29.45 21.08 L18.55 21.08 Q17.68 21.08 17.68 21.95 L17.68 21.95 Q17.68 22.83 18.55 22.83 L29.45 22.83 Q30.32 22.83 30.32 21.95 Z M21.77 26.98 Q21.77 26.1 20.89 26.1 L19.48 26.1 Q18.61 26.1 18.61 26.98 L18.61 26.98 Q18.61 27.85 19.48 27.85 L20.89 27.85 Q21.77 27.85 21.77 26.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M17.86 17.49 H30.14 A2.42 2.42 0 0 1 32.56 19.91 V28.09 A2.42 2.42 0 0 1 30.14 30.51 H17.86 A2.42 2.42 0 0 1 15.44 28.09 V19.91 A2.42 2.42 0 0 1 17.86 17.49 Z"/>
    <path d="M17.68 21.95 L30.32 21.95 M18.61 26.98 L21.77 26.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "card", delay: 150 },
  ],
};
