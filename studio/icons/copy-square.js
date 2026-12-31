// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "copy-square", label: "Copy square", group: "Signs on a square", story: "Button presses, sheet slides off", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M17.12 26.42 Q18.2 26.42 18.2 25.33 L18.2 19 Q18.2 18.2 19 18.2 L25.33 18.2 Q26.42 18.2 26.42 17.12 L26.42 17.12 Q26.42 16.03 25.33 16.03 L16.83 16.03 Q16.03 16.03 16.03 16.83 L16.03 25.33 Q16.03 26.42 17.12 26.42 Z" fill="#d5e9ff"/>
    <path d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.12 26.42 Q18.2 26.42 18.2 25.33 L18.2 19 Q18.2 18.2 19 18.2 L25.33 18.2 Q26.42 18.2 26.42 17.12 L26.42 17.12 Q26.42 16.03 25.33 16.03 L16.83 16.03 Q16.03 16.03 16.03 16.83 L16.03 25.33 Q16.03 26.42 17.12 26.42 Z"/>
    <path class="ko" d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z"/>
    <path d="M17.12 26.42 L17.12 17.12 L26.42 17.12"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [3, 3], hold: 70, sfx: "add", delay: 150 },
  ],
};
