// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "menu-square", label: "Menu square", group: "Basic squares", story: "Button presses, lines slide", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M16.6 18 Q16.6 19.43 18.04 19.43 L29.96 19.43 Q31.4 19.43 31.4 18 L31.4 18 Q31.4 16.57 29.96 16.57 L18.04 16.57 Q16.6 16.57 16.6 18 Z" fill="#dbe2ff"/>
    <path d="M16.6 24 Q16.6 25.43 18.04 25.43 L29.96 25.43 Q31.4 25.43 31.4 24 L31.4 24 Q31.4 22.57 29.96 22.57 L18.04 22.57 Q16.6 22.57 16.6 24 Z" fill="#dbe2ff"/>
    <path d="M16.6 30 Q16.6 31.43 18.04 31.43 L29.96 31.43 Q31.4 31.43 31.4 30 L31.4 30 Q31.4 28.57 29.96 28.57 L18.04 28.57 Q16.6 28.57 16.6 30 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.6 18 Q16.6 19.43 18.04 19.43 L29.96 19.43 Q31.4 19.43 31.4 18 L31.4 18 Q31.4 16.57 29.96 16.57 L18.04 16.57 Q16.6 16.57 16.6 18 Z"/>
    <path class="ko" d="M16.6 24 Q16.6 25.43 18.04 25.43 L29.96 25.43 Q31.4 25.43 31.4 24 L31.4 24 Q31.4 22.57 29.96 22.57 L18.04 22.57 Q16.6 22.57 16.6 24 Z"/>
    <path class="ko" d="M16.6 30 Q16.6 31.43 18.04 31.43 L29.96 31.43 Q31.4 31.43 31.4 30 L31.4 30 Q31.4 28.57 29.96 28.57 L18.04 28.57 Q16.6 28.57 16.6 30 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M16.6 18 L31.4 18 M16.6 24 L31.4 24 M16.6 30 L31.4 30"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "rows", delay: 150 },
  ],
};
