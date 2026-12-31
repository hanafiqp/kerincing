// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dislike-circle", label: "Dislike circle", group: "Signs on a circle", story: "Button swells, thumb goes down", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M26.98 25.12 L23.44 32.37 C21.02 32.37 20.09 30.32 20.65 28.09 L21.21 26.23 L17.68 26.23 A2.05 2.05 180 0 1 15.63 23.81 L16.93 18.05 A2.6 2.6 180 0 1 19.54 16 L26.98 16 Z" fill="#ffd9dd"/>
    <path d="M31.07 25.49 L29.95 25.49 A1.3 1.3 180 0 1 28.65 24.19 L28.65 17.3 A1.3 1.3 180 0 1 29.95 16 L31.07 16 A1.3 1.3 180 0 1 32.37 17.3 L32.37 24.19 A1.3 1.3 180 0 1 31.07 25.49 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M26.98 25.12 L23.44 32.37 C21.02 32.37 20.09 30.32 20.65 28.09 L21.21 26.23 L17.68 26.23 A2.05 2.05 180 0 1 15.63 23.81 L16.93 18.05 A2.6 2.6 180 0 1 19.54 16 L26.98 16 Z"/>
    <path class="ko" d="M31.07 25.49 L29.95 25.49 A1.3 1.3 180 0 1 28.65 24.19 L28.65 17.3 A1.3 1.3 180 0 1 29.95 16 L31.07 16 A1.3 1.3 180 0 1 32.37 17.3 L32.37 24.19 A1.3 1.3 180 0 1 31.07 25.49 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M26.98 25.12 L23.44 32.37 C21.02 32.37 20.09 30.32 20.65 28.09 L21.21 26.23 L17.68 26.23 A2.05 2.05 180 0 1 15.63 23.81 L16.93 18.05 A2.6 2.6 180 0 1 19.54 16 L26.98 16 Z"/>
    <path class="s lt" d="M31.07 25.49 L29.95 25.49 A1.3 1.3 180 0 1 28.65 24.19 L28.65 17.3 A1.3 1.3 180 0 1 29.95 16 L31.07 16 A1.3 1.3 180 0 1 32.37 17.3 L32.37 24.19 A1.3 1.3 180 0 1 31.07 25.49 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 4], hold: 70, sfx: "deny", delay: 150 },
  ],
};
