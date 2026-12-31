// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-square", label: "Card square", group: "Things on a square", story: "Button presses, card slides", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M17.86 17.49 H30.14 A2.42 2.42 0 0 1 32.56 19.91 V28.09 A2.42 2.42 0 0 1 30.14 30.51 H17.86 A2.42 2.42 0 0 1 15.44 28.09 V19.91 A2.42 2.42 0 0 1 17.86 17.49 Z M30.32 21.95 Q30.32 21.08 29.45 21.08 L18.55 21.08 Q17.68 21.08 17.68 21.95 L17.68 21.95 Q17.68 22.83 18.55 22.83 L29.45 22.83 Q30.32 22.83 30.32 21.95 Z M21.77 26.98 Q21.77 26.1 20.89 26.1 L19.48 26.1 Q18.61 26.1 18.61 26.98 L18.61 26.98 Q18.61 27.85 19.48 27.85 L20.89 27.85 Q21.77 27.85 21.77 26.98 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.86 17.49 H30.14 A2.42 2.42 0 0 1 32.56 19.91 V28.09 A2.42 2.42 0 0 1 30.14 30.51 H17.86 A2.42 2.42 0 0 1 15.44 28.09 V19.91 A2.42 2.42 0 0 1 17.86 17.49 Z M30.32 21.95 Q30.32 21.08 29.45 21.08 L18.55 21.08 Q17.68 21.08 17.68 21.95 L17.68 21.95 Q17.68 22.83 18.55 22.83 L29.45 22.83 Q30.32 22.83 30.32 21.95 Z M21.77 26.98 Q21.77 26.1 20.89 26.1 L19.48 26.1 Q18.61 26.1 18.61 26.98 L18.61 26.98 Q18.61 27.85 19.48 27.85 L20.89 27.85 Q21.77 27.85 21.77 26.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.86 17.49 H30.14 A2.42 2.42 0 0 1 32.56 19.91 V28.09 A2.42 2.42 0 0 1 30.14 30.51 H17.86 A2.42 2.42 0 0 1 15.44 28.09 V19.91 A2.42 2.42 0 0 1 17.86 17.49 Z"/>
    <path d="M17.68 21.95 L30.32 21.95 M18.61 26.98 L21.77 26.98"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "card", delay: 150 },
  ],
};
