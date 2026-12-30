// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "igloo", label: "Igloo", group: "Buildings", story: "Cold outside, warm inside", color: "#7FC4F2", accent: "#4A90FF",
  body: "stone", size: 3,
  glass: { front: ["body"], top: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M4 42 A20 20 0 0 1 44 42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z" fill="#6296c0" transform="translate(0 1.6)"/>
    <path d="M4 42 A20 20 0 0 1 44 42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z" fill="#7FC4F2"/>
    <path d="M11 30 L26 30 M16 23.4 L16 29 M25 23.4 L25 27 M10 37 L22 37" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M24 44 V36 A9 9 0 0 1 42 36 V44 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 44 V36 A9 9 0 0 1 42 36 V44 Z" fill="#4A90FF"/>
    <path d="M28.4 44 V36.6 A4.6 4.6 0 0 1 37.6 36.6 V44 Z" fill="#d7e7ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M4 42 A20 20 0 0 1 44 42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z"/>
    <path d="M4 42 A20 20 0 0 1 44 42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z"/>
    <path class="ko" d="M11 30.1 Q11 31.4 12.3 31.4 L24.7 31.4 Q26 31.4 26 30.1 L26 29.9 Q26 28.6 24.7 28.6 L12.3 28.6 Q11 28.6 11 29.9 Z"/>
    <path class="ko" d="M15.9 23.4 Q14.6 23.4 14.6 24.7 L14.6 27.7 Q14.6 29 15.9 29 L16.1 29 Q17.4 29 17.4 27.7 L17.4 24.7 Q17.4 23.4 16.1 23.4 Z"/>
    <path class="ko" d="M24.9 23.4 Q23.6 23.4 23.6 24.7 L23.6 25.7 Q23.6 27 24.9 27 L25.1 27 Q26.4 27 26.4 25.7 L26.4 24.7 Q26.4 23.4 25.1 23.4 Z"/>
    <path class="ko" d="M10 37.1 Q10 38.4 11.3 38.4 L20.7 38.4 Q22 38.4 22 37.1 L22 36.9 Q22 35.6 20.7 35.6 L11.3 35.6 Q10 35.6 10 36.9 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M24 44 V36 A9 9 0 0 1 42 36 V44 Z"/>
    <path d="M24 44 V36 A9 9 0 0 1 42 36 V44 Z"/>
    <path class="ko" d="M28.4 44 V36.6 A4.6 4.6 0 0 1 37.6 36.6 V44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M4 42 A20 20 0 0 1 44 42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z"/>
    <path d="M11 30 L26 30 M16 23.4 L16 29 M25 23.4 L25 27 M10 37 L22 37"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M24 44 V36 A9 9 0 0 1 42 36 V44 Z"/>
    <path class="s lt" d="M28.4 44 V36.6 A4.6 4.6 0 0 1 37.6 36.6 V44 Z"/>
    </g>
    </g>`,
  pen: { 0: [91.4, 7.3] },
  parts: { all: null, body: "all", top: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "ice" },
  ],
};
