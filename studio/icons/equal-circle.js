// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "equal-circle", label: "Equal circle", group: "Basic circles", story: "Button swells, bars line up", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M16.44 20.22 Q16.44 21.97 18.19 21.97 L29.81 21.97 Q31.56 21.97 31.56 20.22 L31.56 20.22 Q31.56 18.47 29.81 18.47 L18.19 18.47 Q16.44 18.47 16.44 20.22 Z" fill="#cceff2"/>
    <path d="M16.44 27.78 Q16.44 29.53 18.19 29.53 L29.81 29.53 Q31.56 29.53 31.56 27.78 L31.56 27.78 Q31.56 26.03 29.81 26.03 L18.19 26.03 Q16.44 26.03 16.44 27.78 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.44 20.22 Q16.44 21.97 18.19 21.97 L29.81 21.97 Q31.56 21.97 31.56 20.22 L31.56 20.22 Q31.56 18.47 29.81 18.47 L18.19 18.47 Q16.44 18.47 16.44 20.22 Z"/>
    <path class="ko" d="M16.44 27.78 Q16.44 29.53 18.19 29.53 L29.81 29.53 Q31.56 29.53 31.56 27.78 L31.56 27.78 Q31.56 26.03 29.81 26.03 L18.19 26.03 Q16.44 26.03 16.44 27.78 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.44 20.22 L31.56 20.22 M16.44 27.78 L31.56 27.78"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "same", delay: 150 },
  ],
};
