// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-left-square", label: "Arrow down left square", group: "Basic squares", story: "Button presses, arrow darts", color: "#FF6FA5",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M29.45 18.55 Q28.21 17.31 26.98 18.55 L19.08 26.44 Q17.84 27.68 19.08 28.92 L19.08 28.92 Q20.32 30.16 21.56 28.92 L29.45 21.02 Q30.69 19.79 29.45 18.55 Z" fill="#ffdfeb"/>
    <path d="M28.12 29.18 Q28.12 27.43 26.37 27.43 L21.37 27.43 Q20.57 27.43 20.57 26.63 L20.57 21.63 Q20.57 19.88 18.82 19.88 L18.82 19.88 Q17.07 19.88 17.07 21.63 L17.07 30.13 Q17.07 30.93 17.87 30.93 L26.37 30.93 Q28.12 30.93 28.12 29.18 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.45 18.55 Q28.21 17.31 26.98 18.55 L19.08 26.44 Q17.84 27.68 19.08 28.92 L19.08 28.92 Q20.32 30.16 21.56 28.92 L29.45 21.02 Q30.69 19.79 29.45 18.55 Z"/>
    <path class="ko" d="M28.12 29.18 Q28.12 27.43 26.37 27.43 L21.37 27.43 Q20.57 27.43 20.57 26.63 L20.57 21.63 Q20.57 19.88 18.82 19.88 L18.82 19.88 Q17.07 19.88 17.07 21.63 L17.07 30.13 Q17.07 30.93 17.87 30.93 L26.37 30.93 Q28.12 30.93 28.12 29.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M29.45 18.55 L19.08 28.92 M28.12 29.18 L18.82 29.18 L18.82 19.88"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [-3.5, 3.5], hold: 70, sfx: "fall", delay: 150 },
  ],
};
