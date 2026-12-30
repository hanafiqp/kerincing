// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-right-circle", label: "Chevron right circle", group: "Basic circles", story: "Button swells, chevron nudges", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M20.01 16.23 Q18.79 17.48 20.04 18.7 L24.91 23.44 Q25.48 24 24.91 24.56 L20.04 29.3 Q18.79 30.52 20.01 31.77 L20.01 31.77 Q21.23 33.02 22.48 31.8 L29.93 24.56 Q30.5 24 29.93 23.44 L22.48 16.2 Q21.23 14.98 20.01 16.23 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M20.01 16.23 Q18.79 17.48 20.04 18.7 L24.91 23.44 Q25.48 24 24.91 24.56 L20.04 29.3 Q18.79 30.52 20.01 31.77 L20.01 31.77 Q21.23 33.02 22.48 31.8 L29.93 24.56 Q30.5 24 29.93 23.44 L22.48 16.2 Q21.23 14.98 20.01 16.23 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M20.01 16.23 L27.99 24 L20.01 31.77"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4.4, 0], hold: 70, sfx: "step", delay: 150 },
  ],
};
