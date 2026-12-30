// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-right-square", label: "Arrow up right square", group: "Basic squares", story: "Button presses, arrow darts", color: "#16B8C4",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M18.55 29.45 Q19.79 30.69 21.02 29.45 L28.92 21.56 Q30.16 20.32 28.92 19.08 L28.92 19.08 Q27.68 17.84 26.44 19.08 L18.55 26.98 Q17.31 28.21 18.55 29.45 Z" fill="#cceff2"/>
    <path d="M19.88 18.82 Q19.88 20.57 21.63 20.57 L26.63 20.57 Q27.43 20.57 27.43 21.37 L27.43 26.37 Q27.43 28.12 29.18 28.12 L29.18 28.12 Q30.93 28.12 30.93 26.37 L30.93 17.87 Q30.93 17.07 30.13 17.07 L21.63 17.07 Q19.88 17.07 19.88 18.82 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.55 29.45 Q19.79 30.69 21.02 29.45 L28.92 21.56 Q30.16 20.32 28.92 19.08 L28.92 19.08 Q27.68 17.84 26.44 19.08 L18.55 26.98 Q17.31 28.21 18.55 29.45 Z"/>
    <path class="ko" d="M19.88 18.82 Q19.88 20.57 21.63 20.57 L26.63 20.57 Q27.43 20.57 27.43 21.37 L27.43 26.37 Q27.43 28.12 29.18 28.12 L29.18 28.12 Q30.93 28.12 30.93 26.37 L30.93 17.87 Q30.93 17.07 30.13 17.07 L21.63 17.07 Q19.88 17.07 19.88 18.82 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.55 29.45 L28.92 19.08 M19.88 18.82 L29.18 18.82 L29.18 28.12"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [3.5, -3.5], hold: 70, sfx: "rise", delay: 150 },
  ],
};
