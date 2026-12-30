// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-right-square", label: "Arrow down right square", group: "Basic squares", story: "Button presses, arrow darts", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M18.55 18.55 Q17.31 19.79 18.55 21.02 L26.44 28.92 Q27.68 30.16 28.92 28.92 L28.92 28.92 Q30.16 27.68 28.92 26.44 L21.02 18.55 Q19.79 17.31 18.55 18.55 Z" fill="#dbe2ff"/>
    <path d="M29.18 19.88 Q27.43 19.88 27.43 21.63 L27.43 26.63 Q27.43 27.43 26.63 27.43 L21.63 27.43 Q19.88 27.43 19.88 29.18 L19.88 29.18 Q19.88 30.93 21.63 30.93 L30.13 30.93 Q30.93 30.93 30.93 30.13 L30.93 21.63 Q30.93 19.88 29.18 19.88 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.55 18.55 Q17.31 19.79 18.55 21.02 L26.44 28.92 Q27.68 30.16 28.92 28.92 L28.92 28.92 Q30.16 27.68 28.92 26.44 L21.02 18.55 Q19.79 17.31 18.55 18.55 Z"/>
    <path class="ko" d="M29.18 19.88 Q27.43 19.88 27.43 21.63 L27.43 26.63 Q27.43 27.43 26.63 27.43 L21.63 27.43 Q19.88 27.43 19.88 29.18 L19.88 29.18 Q19.88 30.93 21.63 30.93 L30.13 30.93 Q30.93 30.93 30.93 30.13 L30.93 21.63 Q30.93 19.88 29.18 19.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.55 18.55 L28.92 28.92 M29.18 19.88 L29.18 29.18 L19.88 29.18"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [3.5, 3.5], hold: 70, sfx: "fall", delay: 150 },
  ],
};
