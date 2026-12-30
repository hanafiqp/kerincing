// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-square", label: "User square", group: "Basic squares", story: "Button presses, face nods", color: "#20C997",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#1c9a7c" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#20C997"/>
    <g data-part="mark">
    <path d="M13.92 34.4 V32.82 A7.56 7.56 0 0 1 21.48 25.89 H26.52 A7.56 7.56 0 0 1 34.08 32.82 V34.4 Z" fill="#cef3e8"/>
    <g data-part="face">
    <path d="M18.8 18.64 A5.2 5.2 0 1 0 29.2 18.64 A5.2 5.2 0 1 0 18.8 18.64 Z" fill="#cef3e8"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.92 34.4 V32.82 A7.56 7.56 0 0 1 21.48 25.89 H26.52 A7.56 7.56 0 0 1 34.08 32.82 V34.4 Z"/>
    <g data-part="face">
    <path class="ko" d="M18.8 18.64 A5.2 5.2 0 1 0 29.2 18.64 A5.2 5.2 0 1 0 18.8 18.64 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M13.92 34.4 V32.82 A7.56 7.56 0 0 1 21.48 25.89 H26.52 A7.56 7.56 0 0 1 34.08 32.82 V34.4 Z"/>
    <g data-part="face">
    <path class="s lt" d="M18.8 18.64 A5.2 5.2 0 1 0 29.2 18.64 A5.2 5.2 0 1 0 18.8 18.64 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1", face: "mark" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
