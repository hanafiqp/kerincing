// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bulb-square", label: "Bulb square", group: "Things on a square", story: "Button presses, bulb glows", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M20.84 27.35 C20.84 25.3 17.68 24.19 17.68 21.4 A6.32 6.32 0 0 1 30.32 21.4 C30.32 24.19 27.16 25.3 27.16 27.35 Z" fill="#ffedce"/>
    <path d="M22.51 29.02 H25.49 A1.49 1.49 0 0 1 26.98 30.51 V31.07 A1.49 1.49 0 0 1 25.49 32.56 H22.51 A1.49 1.49 0 0 1 21.02 31.07 V30.51 A1.49 1.49 0 0 1 22.51 29.02 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M20.84 27.35 C20.84 25.3 17.68 24.19 17.68 21.4 A6.32 6.32 0 0 1 30.32 21.4 C30.32 24.19 27.16 25.3 27.16 27.35 Z"/>
    <path class="ko" d="M22.51 29.02 H25.49 A1.49 1.49 0 0 1 26.98 30.51 V31.07 A1.49 1.49 0 0 1 25.49 32.56 H22.51 A1.49 1.49 0 0 1 21.02 31.07 V30.51 A1.49 1.49 0 0 1 22.51 29.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M20.84 27.35 C20.84 25.3 17.68 24.19 17.68 21.4 A6.32 6.32 0 0 1 30.32 21.4 C30.32 24.19 27.16 25.3 27.16 27.35 Z"/>
    <path class="s lt" d="M22.51 29.02 H25.49 A1.49 1.49 0 0 1 26.98 30.51 V31.07 A1.49 1.49 0 0 1 25.49 32.56 H22.51 A1.49 1.49 0 0 1 21.02 31.07 V30.51 A1.49 1.49 0 0 1 22.51 29.02 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "glow", delay: 150 },
  ],
};
