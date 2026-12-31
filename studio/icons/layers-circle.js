// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layers-circle", label: "Layers circle", group: "Signs on a circle", story: "Button swells, sheets part", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M16.75 25.86 Q16.16 26.85 17.15 27.44 L23.31 31.07 Q24 31.48 24.69 31.07 L30.85 27.44 Q31.84 26.85 31.25 25.86 L31.25 25.86 Q30.67 24.87 29.67 25.45 L24.69 28.39 Q24 28.8 23.31 28.39 L18.33 25.45 Q17.33 24.87 16.75 25.86 Z" fill="#dbe2ff"/>
    <path d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.75 25.86 Q16.16 26.85 17.15 27.44 L23.31 31.07 Q24 31.48 24.69 31.07 L30.85 27.44 Q31.84 26.85 31.25 25.86 L31.25 25.86 Q30.67 24.87 29.67 25.45 L24.69 28.39 Q24 28.8 23.31 28.39 L18.33 25.45 Q17.33 24.87 16.75 25.86 Z"/>
    <path class="ko" d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z"/>
    <path d="M16.75 25.86 L24 30.14 L31.25 25.86"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "rows", delay: 150 },
  ],
};
