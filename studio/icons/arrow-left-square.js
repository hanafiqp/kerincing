// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-left-square", label: "Arrow left square", group: "Basic squares", story: "Button presses, arrow darts", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M32.2 24 Q32.2 22.25 30.45 22.25 L18.35 22.25 Q16.6 22.25 16.6 24 L16.6 24 Q16.6 25.75 18.35 25.75 L30.45 25.75 Q32.2 25.75 32.2 24 Z" fill="#e9deff"/>
    <path d="M23.2 31 Q24.44 29.76 23.2 28.53 L19.24 24.57 Q18.67 24 19.24 23.43 L23.2 19.47 Q24.44 18.24 23.2 17 L23.2 17 Q21.96 15.76 20.73 17 L14.29 23.43 Q13.73 24 14.29 24.57 L20.73 31 Q21.96 32.24 23.2 31 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M32.2 24 Q32.2 22.25 30.45 22.25 L18.35 22.25 Q16.6 22.25 16.6 24 L16.6 24 Q16.6 25.75 18.35 25.75 L30.45 25.75 Q32.2 25.75 32.2 24 Z"/>
    <path class="ko" d="M23.2 31 Q24.44 29.76 23.2 28.53 L19.24 24.57 Q18.67 24 19.24 23.43 L23.2 19.47 Q24.44 18.24 23.2 17 L23.2 17 Q21.96 15.76 20.73 17 L14.29 23.43 Q13.73 24 14.29 24.57 L20.73 31 Q21.96 32.24 23.2 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M32.2 24 L16.6 24 M23.2 31 L16.2 24 L23.2 17"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [-5, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
