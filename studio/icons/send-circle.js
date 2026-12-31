// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "send-circle", label: "Send circle", group: "Signs on a circle", story: "Button swells, plane flies off", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, -4], hold: 70, sfx: "sent", delay: 150 },
  ],
};
