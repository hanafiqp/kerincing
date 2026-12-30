// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "divide-square", label: "Divide square", group: "Basic squares", story: "Button presses, dots hop", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M16.2 24 Q16.2 25.75 17.95 25.75 L30.05 25.75 Q31.8 25.75 31.8 24 L31.8 24 Q31.8 22.25 30.05 22.25 L17.95 22.25 Q16.2 22.25 16.2 24 Z" fill="#e9deff"/>
    <path d="M21.8 17.4 A2.2 2.2 0 1 0 26.2 17.4 A2.2 2.2 0 1 0 21.8 17.4 Z" fill="#e9deff"/>
    <path d="M21.8 30.6 A2.2 2.2 0 1 0 26.2 30.6 A2.2 2.2 0 1 0 21.8 30.6 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.2 24 Q16.2 25.75 17.95 25.75 L30.05 25.75 Q31.8 25.75 31.8 24 L31.8 24 Q31.8 22.25 30.05 22.25 L17.95 22.25 Q16.2 22.25 16.2 24 Z"/>
    <path class="ko" d="M21.8 17.4 A2.2 2.2 0 1 0 26.2 17.4 A2.2 2.2 0 1 0 21.8 17.4 Z"/>
    <path class="ko" d="M21.8 30.6 A2.2 2.2 0 1 0 26.2 30.6 A2.2 2.2 0 1 0 21.8 30.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M16.2 24 L31.8 24"/>
    <circle class="dot" cx="24" cy="17.4" r="1.76"/>
    <circle class="dot" cx="24" cy="30.6" r="1.76"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "split", delay: 150 },
  ],
};
