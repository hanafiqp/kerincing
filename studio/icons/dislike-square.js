// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dislike-square", label: "Dislike square", group: "Signs on a square", story: "Button presses, thumb goes down", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M26.98 25.12 L23.44 32.37 C21.02 32.37 20.09 30.32 20.65 28.09 L21.21 26.23 L17.68 26.23 A2.05 2.05 180 0 1 15.63 23.81 L16.93 18.05 A2.6 2.6 180 0 1 19.54 16 L26.98 16 Z" fill="#ffd9dd"/>
    <path d="M31.07 25.49 L29.95 25.49 A1.3 1.3 180 0 1 28.65 24.19 L28.65 17.3 A1.3 1.3 180 0 1 29.95 16 L31.07 16 A1.3 1.3 180 0 1 32.37 17.3 L32.37 24.19 A1.3 1.3 180 0 1 31.07 25.49 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M26.98 25.12 L23.44 32.37 C21.02 32.37 20.09 30.32 20.65 28.09 L21.21 26.23 L17.68 26.23 A2.05 2.05 180 0 1 15.63 23.81 L16.93 18.05 A2.6 2.6 180 0 1 19.54 16 L26.98 16 Z"/>
    <path class="ko" d="M31.07 25.49 L29.95 25.49 A1.3 1.3 180 0 1 28.65 24.19 L28.65 17.3 A1.3 1.3 180 0 1 29.95 16 L31.07 16 A1.3 1.3 180 0 1 32.37 17.3 L32.37 24.19 A1.3 1.3 180 0 1 31.07 25.49 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M26.98 25.12 L23.44 32.37 C21.02 32.37 20.09 30.32 20.65 28.09 L21.21 26.23 L17.68 26.23 A2.05 2.05 180 0 1 15.63 23.81 L16.93 18.05 A2.6 2.6 180 0 1 19.54 16 L26.98 16 Z"/>
    <path class="s lt" d="M31.07 25.49 L29.95 25.49 A1.3 1.3 180 0 1 28.65 24.19 L28.65 17.3 A1.3 1.3 180 0 1 29.95 16 L31.07 16 A1.3 1.3 180 0 1 32.37 17.3 L32.37 24.19 A1.3 1.3 180 0 1 31.07 25.49 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 4], hold: 70, sfx: "deny", delay: 150 },
  ],
};
