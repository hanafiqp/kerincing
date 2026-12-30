// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "menu-circle", label: "Menu circle", group: "Basic circles", story: "Button swells, lines slide", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M16.23 17.7 Q16.23 19.13 17.66 19.13 L30.34 19.13 Q31.77 19.13 31.77 17.7 L31.77 17.7 Q31.77 16.27 30.34 16.27 L17.66 16.27 Q16.23 16.27 16.23 17.7 Z" fill="#dbe2ff"/>
    <path d="M16.23 24 Q16.23 25.43 17.66 25.43 L30.34 25.43 Q31.77 25.43 31.77 24 L31.77 24 Q31.77 22.57 30.34 22.57 L17.66 22.57 Q16.23 22.57 16.23 24 Z" fill="#dbe2ff"/>
    <path d="M16.23 30.3 Q16.23 31.73 17.66 31.73 L30.34 31.73 Q31.77 31.73 31.77 30.3 L31.77 30.3 Q31.77 28.87 30.34 28.87 L17.66 28.87 Q16.23 28.87 16.23 30.3 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.23 17.7 Q16.23 19.13 17.66 19.13 L30.34 19.13 Q31.77 19.13 31.77 17.7 L31.77 17.7 Q31.77 16.27 30.34 16.27 L17.66 16.27 Q16.23 16.27 16.23 17.7 Z"/>
    <path class="ko" d="M16.23 24 Q16.23 25.43 17.66 25.43 L30.34 25.43 Q31.77 25.43 31.77 24 L31.77 24 Q31.77 22.57 30.34 22.57 L17.66 22.57 Q16.23 22.57 16.23 24 Z"/>
    <path class="ko" d="M16.23 30.3 Q16.23 31.73 17.66 31.73 L30.34 31.73 Q31.77 31.73 31.77 30.3 L31.77 30.3 Q31.77 28.87 30.34 28.87 L17.66 28.87 Q16.23 28.87 16.23 30.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.23 17.7 L31.77 17.7 M16.23 24 L31.77 24 M16.23 30.3 L31.77 30.3"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "rows", delay: 150 },
  ],
};
