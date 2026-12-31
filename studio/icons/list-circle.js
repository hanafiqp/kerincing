// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "list-circle", label: "List circle", group: "Signs on a circle", story: "Button swells, lines slide", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#16B8C4"/>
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
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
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
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M21.58 18.42 L31.25 18.42 M21.58 24 L31.25 24 M21.58 29.58 L31.25 29.58"/>
    <circle class="dot" cx="17.12" cy="18.42" r="1.49"/>
    <circle class="dot" cx="17.12" cy="24" r="1.49"/>
    <circle class="dot" cx="17.12" cy="29.58" r="1.49"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "rows", delay: 150 },
  ],
};
