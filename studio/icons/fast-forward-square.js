// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fast-forward-square", label: "Fast forward square", group: "Signs on a square", story: "Button presses, rushes ahead", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z" fill="#d5e9ff"/>
    <path d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z"/>
    <path class="ko" d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z"/>
    <path class="s lt" d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "leap", beats: 2, delay: 150 },
  ],
};
