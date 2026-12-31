// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "list-square", label: "List square", group: "Signs on a square", story: "Button presses, lines slide", color: "#16B8C4",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M21.58 18.42 Q21.58 19.61 22.77 19.61 L30.06 19.61 Q31.25 19.61 31.25 18.42 L31.25 18.42 Q31.25 17.23 30.06 17.23 L22.77 17.23 Q21.58 17.23 21.58 18.42 Z" fill="#cceff2"/>
    <path d="M21.58 24 Q21.58 25.19 22.77 25.19 L30.06 25.19 Q31.25 25.19 31.25 24 L31.25 24 Q31.25 22.81 30.06 22.81 L22.77 22.81 Q21.58 22.81 21.58 24 Z" fill="#cceff2"/>
    <path d="M21.58 29.58 Q21.58 30.77 22.77 30.77 L30.06 30.77 Q31.25 30.77 31.25 29.58 L31.25 29.58 Q31.25 28.39 30.06 28.39 L22.77 28.39 Q21.58 28.39 21.58 29.58 Z" fill="#cceff2"/>
    <path d="M15.26 18.42 A1.86 1.86 0 1 0 18.98 18.42 A1.86 1.86 0 1 0 15.26 18.42 Z" fill="#cceff2"/>
    <path d="M15.26 24 A1.86 1.86 0 1 0 18.98 24 A1.86 1.86 0 1 0 15.26 24 Z" fill="#cceff2"/>
    <path d="M15.26 29.58 A1.86 1.86 0 1 0 18.98 29.58 A1.86 1.86 0 1 0 15.26 29.58 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21.58 18.42 Q21.58 19.61 22.77 19.61 L30.06 19.61 Q31.25 19.61 31.25 18.42 L31.25 18.42 Q31.25 17.23 30.06 17.23 L22.77 17.23 Q21.58 17.23 21.58 18.42 Z"/>
    <path class="ko" d="M21.58 24 Q21.58 25.19 22.77 25.19 L30.06 25.19 Q31.25 25.19 31.25 24 L31.25 24 Q31.25 22.81 30.06 22.81 L22.77 22.81 Q21.58 22.81 21.58 24 Z"/>
    <path class="ko" d="M21.58 29.58 Q21.58 30.77 22.77 30.77 L30.06 30.77 Q31.25 30.77 31.25 29.58 L31.25 29.58 Q31.25 28.39 30.06 28.39 L22.77 28.39 Q21.58 28.39 21.58 29.58 Z"/>
    <path class="ko" d="M15.26 18.42 A1.86 1.86 0 1 0 18.98 18.42 A1.86 1.86 0 1 0 15.26 18.42 Z"/>
    <path class="ko" d="M15.26 24 A1.86 1.86 0 1 0 18.98 24 A1.86 1.86 0 1 0 15.26 24 Z"/>
    <path class="ko" d="M15.26 29.58 A1.86 1.86 0 1 0 18.98 29.58 A1.86 1.86 0 1 0 15.26 29.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M21.58 18.42 L31.25 18.42 M21.58 24 L31.25 24 M21.58 29.58 L31.25 29.58"/>
    <circle class="dot" cx="17.12" cy="18.42" r="1.49"/>
    <circle class="dot" cx="17.12" cy="24" r="1.49"/>
    <circle class="dot" cx="17.12" cy="29.58" r="1.49"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "rows", delay: 150 },
  ],
};
