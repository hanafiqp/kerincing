// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bookmark-square", label: "Bookmark square", group: "Basic squares", story: "Button presses, ribbon drops", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M17.8 17.2 Q17.8 15.2 19.8 15.2 L28.2 15.2 Q30.2 15.2 30.2 17.2 L30.2 31.8 Q30.2 33.2 29.12 32.32 L24.62 28.7 Q24 28.2 23.38 28.7 L18.88 32.32 Q17.8 33.2 17.8 31.8 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.8 17.2 Q17.8 15.2 19.8 15.2 L28.2 15.2 Q30.2 15.2 30.2 17.2 L30.2 31.8 Q30.2 33.2 29.12 32.32 L24.62 28.7 Q24 28.2 23.38 28.7 L18.88 32.32 Q17.8 33.2 17.8 31.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.8 17.2 Q17.8 15.2 19.8 15.2 L28.2 15.2 Q30.2 15.2 30.2 17.2 L30.2 31.8 Q30.2 33.2 29.12 32.32 L24.62 28.7 Q24 28.2 23.38 28.7 L18.88 32.32 Q17.8 33.2 17.8 31.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 4], hold: 70, sfx: "tuck", delay: 150 },
  ],
};
