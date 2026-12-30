// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-video", label: "File video", group: "File actions", story: "Page lifts, play pops", color: "#4D8BF5",
  body: "paper", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#4D8BF5"/>
    <path d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path d="M18.2 20.6 Q18.2 17.8 20.72 19.2 L31.92 25.92 Q34.16 27.6 31.92 29.28 L20.72 36 Q18.2 37.4 18.2 34.6 Z" fill="#d8e5fd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="ko" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.2 20.6 Q18.2 17.8 20.72 19.2 L31.92 25.92 Q34.16 27.6 31.92 29.28 L20.72 36 Q18.2 37.4 18.2 34.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="s lt" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M18.2 20.6 Q18.2 17.8 20.72 19.2 L31.92 25.92 Q34.16 27.6 31.92 29.28 L20.72 36 Q18.2 37.4 18.2 34.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "pop", part: "mark", scale: 1.2, sfx: "shutter", delay: 150 },
  ],
};
