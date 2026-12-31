// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layers-square", label: "Layers square", group: "Signs on a square", story: "Button presses, sheets part", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M16.75 25.86 Q16.16 26.85 17.15 27.44 L23.31 31.07 Q24 31.48 24.69 31.07 L30.85 27.44 Q31.84 26.85 31.25 25.86 L31.25 25.86 Q30.67 24.87 29.67 25.45 L24.69 28.39 Q24 28.8 23.31 28.39 L18.33 25.45 Q17.33 24.87 16.75 25.86 Z" fill="#dbe2ff"/>
    <path d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.75 25.86 Q16.16 26.85 17.15 27.44 L23.31 31.07 Q24 31.48 24.69 31.07 L30.85 27.44 Q31.84 26.85 31.25 25.86 L31.25 25.86 Q30.67 24.87 29.67 25.45 L24.69 28.39 Q24 28.8 23.31 28.39 L18.33 25.45 Q17.33 24.87 16.75 25.86 Z"/>
    <path class="ko" d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z"/>
    <path d="M16.75 25.86 L24 30.14 L31.25 25.86"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "rows", delay: 150 },
  ],
};
