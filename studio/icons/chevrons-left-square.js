// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-left-square", label: "Chevrons left square", group: "Basic squares", story: "Button presses, chevrons skip twice", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M23.8 31 Q25.06 29.78 23.84 28.53 L20 24.57 Q19.44 24 20 23.43 L23.84 19.47 Q25.06 18.22 23.8 17 L23.8 17 Q22.54 15.78 21.33 17.04 L15.12 23.43 Q14.56 24 15.12 24.57 L21.33 30.96 Q22.54 32.22 23.8 31 Z" fill="#e9deff"/>
    <path d="M32.4 31 Q33.66 29.78 32.44 28.53 L28.6 24.57 Q28.04 24 28.6 23.43 L32.44 19.47 Q33.66 18.22 32.4 17 L32.4 17 Q31.14 15.78 29.93 17.04 L23.72 23.43 Q23.16 24 23.72 24.57 L29.93 30.96 Q31.14 32.22 32.4 31 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.8 31 Q25.06 29.78 23.84 28.53 L20 24.57 Q19.44 24 20 23.43 L23.84 19.47 Q25.06 18.22 23.8 17 L23.8 17 Q22.54 15.78 21.33 17.04 L15.12 23.43 Q14.56 24 15.12 24.57 L21.33 30.96 Q22.54 32.22 23.8 31 Z"/>
    <path class="ko" d="M32.4 31 Q33.66 29.78 32.44 28.53 L28.6 24.57 Q28.04 24 28.6 23.43 L32.44 19.47 Q33.66 18.22 32.4 17 L32.4 17 Q31.14 15.78 29.93 17.04 L23.72 23.43 Q23.16 24 23.72 24.57 L29.93 30.96 Q31.14 32.22 32.4 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M23.8 31 L17 24 L23.8 17 M32.4 31 L25.6 24 L32.4 17"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [-4, 0], hold: 70, beats: 2, sfx: "leap", delay: 150 },
  ],
};
