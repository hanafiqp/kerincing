// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bolt-circle", label: "Bolt circle", group: "Basic circles", story: "Button swells, bolt zaps", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M27.52 11.68 L15.2 26.46 H22.94 L20.48 36.32 L32.8 21.18 H25.41 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.52 11.68 L15.2 26.46 H22.94 L20.48 36.32 L32.8 21.18 H25.41 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M27.52 11.68 L15.2 26.46 H22.94 L20.48 36.32 L32.8 21.18 H25.41 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "zap", delay: 150 },
  ],
};
