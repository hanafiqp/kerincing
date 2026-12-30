// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-right-circle", label: "Arrow down right circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M18.28 18.28 Q17.04 19.51 18.28 20.75 L26.69 29.16 Q27.93 30.4 29.16 29.16 L29.16 29.16 Q30.4 27.93 29.16 26.69 L20.75 18.28 Q19.51 17.04 18.28 18.28 Z" fill="#dbe2ff"/>
    <path d="M29.44 19.67 Q27.69 19.67 27.69 21.42 L27.69 26.89 Q27.69 27.69 26.89 27.69 L21.42 27.69 Q19.67 27.69 19.67 29.44 L19.67 29.44 Q19.67 31.19 21.42 31.19 L30.39 31.19 Q31.19 31.19 31.19 30.39 L31.19 21.42 Q31.19 19.67 29.44 19.67 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.28 18.28 Q17.04 19.51 18.28 20.75 L26.69 29.16 Q27.93 30.4 29.16 29.16 L29.16 29.16 Q30.4 27.93 29.16 26.69 L20.75 18.28 Q19.51 17.04 18.28 18.28 Z"/>
    <path class="ko" d="M29.44 19.67 Q27.69 19.67 27.69 21.42 L27.69 26.89 Q27.69 27.69 26.89 27.69 L21.42 27.69 Q19.67 27.69 19.67 29.44 L19.67 29.44 Q19.67 31.19 21.42 31.19 L30.39 31.19 Q31.19 31.19 31.19 30.39 L31.19 21.42 Q31.19 19.67 29.44 19.67 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.28 18.28 L29.16 29.16 M29.44 19.67 L29.44 29.44 L19.67 29.44"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [3.5, 3.5], hold: 70, sfx: "fall", delay: 150 },
  ],
};
