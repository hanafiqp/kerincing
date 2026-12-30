// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "code-circle", label: "Code circle", group: "Basic circles", story: "Button swells, brackets type", color: "#B98CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#8d6dc9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#B98CFF"/>
    <g data-part="mark">
    <path d="M17.95 15.48 A1.75 1.75 0 0 1 20.47 17.91 L13.41 25.22 A1.75 1.75 0 0 1 10.9 22.78 Z" fill="#f0e6ff"/>
    <path d="M10.9 25.22 A1.75 1.75 0 0 1 13.41 22.78 L20.47 30.09 A1.75 1.75 0 0 1 17.95 32.52 Z" fill="#f0e6ff"/>
    <path d="M27.53 17.91 A1.75 1.75 0 0 1 30.05 15.48 L37.1 22.78 A1.75 1.75 0 0 1 34.59 25.22 Z" fill="#f0e6ff"/>
    <path d="M34.59 22.78 A1.75 1.75 0 0 1 37.1 25.22 L30.05 32.52 A1.75 1.75 0 0 1 27.53 30.09 Z" fill="#f0e6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.95 15.48 A1.75 1.75 0 0 1 20.47 17.91 L13.41 25.22 A1.75 1.75 0 0 1 10.9 22.78 Z"/>
    <path class="ko" d="M10.9 25.22 A1.75 1.75 0 0 1 13.41 22.78 L20.47 30.09 A1.75 1.75 0 0 1 17.95 32.52 Z"/>
    <path class="ko" d="M27.53 17.91 A1.75 1.75 0 0 1 30.05 15.48 L37.1 22.78 A1.75 1.75 0 0 1 34.59 25.22 Z"/>
    <path class="ko" d="M34.59 22.78 A1.75 1.75 0 0 1 37.1 25.22 L30.05 32.52 A1.75 1.75 0 0 1 27.53 30.09 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M19.21 16.69 L12.16 24 L19.21 31.31 M28.79 16.69 L35.84 24 L28.79 31.31"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
