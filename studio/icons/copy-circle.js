// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "copy-circle", label: "Copy circle", group: "Signs on a circle", story: "Button swells, sheet slides off", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M17.12 26.42 Q18.2 26.42 18.2 25.33 L18.2 19 Q18.2 18.2 19 18.2 L25.33 18.2 Q26.42 18.2 26.42 17.12 L26.42 17.12 Q26.42 16.03 25.33 16.03 L16.83 16.03 Q16.03 16.03 16.03 16.83 L16.03 25.33 Q16.03 26.42 17.12 26.42 Z" fill="#d5e9ff"/>
    <path d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.12 26.42 Q18.2 26.42 18.2 25.33 L18.2 19 Q18.2 18.2 19 18.2 L25.33 18.2 Q26.42 18.2 26.42 17.12 L26.42 17.12 Q26.42 16.03 25.33 16.03 L16.83 16.03 Q16.03 16.03 16.03 16.83 L16.03 25.33 Q16.03 26.42 17.12 26.42 Z"/>
    <path class="ko" d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z"/>
    <path d="M17.12 26.42 L17.12 17.12 L26.42 17.12"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [3, 3], hold: 70, sfx: "add", delay: 150 },
  ],
};
