// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-circle", label: "Star circle", group: "Basic circles", story: "Button swells, star twirls", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24.6], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
