// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "more-square", label: "More square", group: "Basic squares", story: "Button presses, dots bounce", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M14.5 24 A2.3 2.3 0 1 0 19.1 24 A2.3 2.3 0 1 0 14.5 24 Z" fill="#dbe2ff"/>
    <path d="M21.7 24 A2.3 2.3 0 1 0 26.3 24 A2.3 2.3 0 1 0 21.7 24 Z" fill="#dbe2ff"/>
    <path d="M28.9 24 A2.3 2.3 0 1 0 33.5 24 A2.3 2.3 0 1 0 28.9 24 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.5 24 A2.3 2.3 0 1 0 19.1 24 A2.3 2.3 0 1 0 14.5 24 Z"/>
    <path class="ko" d="M21.7 24 A2.3 2.3 0 1 0 26.3 24 A2.3 2.3 0 1 0 21.7 24 Z"/>
    <path class="ko" d="M28.9 24 A2.3 2.3 0 1 0 33.5 24 A2.3 2.3 0 1 0 28.9 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <circle class="dot" cx="16.8" cy="24" r="1.84"/>
    <circle class="dot" cx="24" cy="24" r="1.84"/>
    <circle class="dot" cx="31.2" cy="24" r="1.84"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3.6], hold: 70, beats: 2, sfx: "dots", delay: 150 },
  ],
};
