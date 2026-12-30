// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-square", label: "Star square", group: "Basic squares", story: "Button presses, star twirls", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24.6], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
