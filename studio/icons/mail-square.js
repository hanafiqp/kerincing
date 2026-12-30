// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-square", label: "Mail square", group: "Basic squares", story: "Button presses, letter hops", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M17.4 17.2 H30.6 A2.4 2.4 0 0 1 33 19.6 V28.4 A2.4 2.4 0 0 1 30.6 30.8 H17.4 A2.4 2.4 0 0 1 15 28.4 V19.6 A2.4 2.4 0 0 1 17.4 17.2 Z M29.8 21.2 Q29.14 20.34 28.28 20.99 L24.32 24 Q24 24.24 23.68 24 L19.72 20.99 Q18.86 20.34 18.2 21.2 L18.2 21.2 Q17.54 22.06 18.41 22.72 L23.68 26.72 Q24 26.96 24.32 26.72 L29.59 22.72 Q30.46 22.06 29.8 21.2 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.4 17.2 H30.6 A2.4 2.4 0 0 1 33 19.6 V28.4 A2.4 2.4 0 0 1 30.6 30.8 H17.4 A2.4 2.4 0 0 1 15 28.4 V19.6 A2.4 2.4 0 0 1 17.4 17.2 Z M29.8 21.2 Q29.14 20.34 28.28 20.99 L24.32 24 Q24 24.24 23.68 24 L19.72 20.99 Q18.86 20.34 18.2 21.2 L18.2 21.2 Q17.54 22.06 18.41 22.72 L23.68 26.72 Q24 26.96 24.32 26.72 L29.59 22.72 Q30.46 22.06 29.8 21.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.4 17.2 H30.6 A2.4 2.4 0 0 1 33 19.6 V28.4 A2.4 2.4 0 0 1 30.6 30.8 H17.4 A2.4 2.4 0 0 1 15 28.4 V19.6 A2.4 2.4 0 0 1 17.4 17.2 Z"/>
    <path d="M18.2 21.2 L24 25.6 L29.8 21.2"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
