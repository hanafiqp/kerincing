// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "settings-circle", label: "Settings circle", group: "Basic circles", story: "Button swells, gear turns", color: "#B98CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#8d6dc9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#B98CFF"/>
    <g data-part="mark">
    <path d="M33.56 21.74 L36.77 22.04 L36.77 25.96 L33.56 26.26 L32.36 29.16 L34.42 31.64 L31.64 34.42 L29.16 32.36 L26.26 33.56 L25.96 36.77 L22.04 36.77 L21.74 33.56 L18.84 32.36 L16.36 34.42 L13.58 31.64 L15.64 29.16 L14.44 26.26 L11.23 25.96 L11.23 22.04 L14.44 21.74 L15.64 18.84 L13.58 16.36 L16.36 13.58 L18.84 15.64 L21.74 14.44 L22.04 11.23 L25.96 11.23 L26.26 14.44 L29.16 15.64 L31.64 13.58 L34.42 16.36 L32.36 18.84 Z" fill="#f0e6ff"/>
    <path d="M19.87 24 A4.13 4.13 0 1 0 28.13 24 A4.13 4.13 0 1 0 19.87 24 Z" fill="#B98CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M33.56 21.74 L36.77 22.04 L36.77 25.96 L33.56 26.26 L32.36 29.16 L34.42 31.64 L31.64 34.42 L29.16 32.36 L26.26 33.56 L25.96 36.77 L22.04 36.77 L21.74 33.56 L18.84 32.36 L16.36 34.42 L13.58 31.64 L15.64 29.16 L14.44 26.26 L11.23 25.96 L11.23 22.04 L14.44 21.74 L15.64 18.84 L13.58 16.36 L16.36 13.58 L18.84 15.64 L21.74 14.44 L22.04 11.23 L25.96 11.23 L26.26 14.44 L29.16 15.64 L31.64 13.58 L34.42 16.36 L32.36 18.84 Z"/>
    <path d="M19.87 24 A4.13 4.13 0 1 0 28.13 24 A4.13 4.13 0 1 0 19.87 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M33.56 21.74 L36.77 22.04 L36.77 25.96 L33.56 26.26 L32.36 29.16 L34.42 31.64 L31.64 34.42 L29.16 32.36 L26.26 33.56 L25.96 36.77 L22.04 36.77 L21.74 33.56 L18.84 32.36 L16.36 34.42 L13.58 31.64 L15.64 29.16 L14.44 26.26 L11.23 25.96 L11.23 22.04 L14.44 21.74 L15.64 18.84 L13.58 16.36 L16.36 13.58 L18.84 15.64 L21.74 14.44 L22.04 11.23 L25.96 11.23 L26.26 14.44 L29.16 15.64 L31.64 13.58 L34.42 16.36 L32.36 18.84 Z"/>
    <circle class="s" cx="24" cy="24" r="3.88"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
