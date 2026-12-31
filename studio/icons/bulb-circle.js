// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bulb-circle", label: "Bulb circle", group: "Things on a circle", story: "Button swells, bulb glows", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M20.84 27.35 C20.84 25.3 17.68 24.19 17.68 21.4 A6.32 6.32 0 0 1 30.32 21.4 C30.32 24.19 27.16 25.3 27.16 27.35 Z" fill="#ffedce"/>
    <path d="M22.51 29.02 H25.49 A1.49 1.49 0 0 1 26.98 30.51 V31.07 A1.49 1.49 0 0 1 25.49 32.56 H22.51 A1.49 1.49 0 0 1 21.02 31.07 V30.51 A1.49 1.49 0 0 1 22.51 29.02 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M20.84 27.35 C20.84 25.3 17.68 24.19 17.68 21.4 A6.32 6.32 0 0 1 30.32 21.4 C30.32 24.19 27.16 25.3 27.16 27.35 Z"/>
    <path class="ko" d="M22.51 29.02 H25.49 A1.49 1.49 0 0 1 26.98 30.51 V31.07 A1.49 1.49 0 0 1 25.49 32.56 H22.51 A1.49 1.49 0 0 1 21.02 31.07 V30.51 A1.49 1.49 0 0 1 22.51 29.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M20.84 27.35 C20.84 25.3 17.68 24.19 17.68 21.4 A6.32 6.32 0 0 1 30.32 21.4 C30.32 24.19 27.16 25.3 27.16 27.35 Z"/>
    <path class="s lt" d="M22.51 29.02 H25.49 A1.49 1.49 0 0 1 26.98 30.51 V31.07 A1.49 1.49 0 0 1 25.49 32.56 H22.51 A1.49 1.49 0 0 1 21.02 31.07 V30.51 A1.49 1.49 0 0 1 22.51 29.02 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "glow", delay: 150 },
  ],
};
