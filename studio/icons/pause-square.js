// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pause-square", label: "Pause square", group: "Basic squares", story: "Button presses, bars press in", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M18.6 16.2 H20.4 A1.8 1.8 0 0 1 22.2 18 V30 A1.8 1.8 0 0 1 20.4 31.8 H18.6 A1.8 1.8 0 0 1 16.8 30 V18 A1.8 1.8 0 0 1 18.6 16.2 Z" fill="#ffe6d7"/>
    <path d="M27.6 16.2 H29.4 A1.8 1.8 0 0 1 31.2 18 V30 A1.8 1.8 0 0 1 29.4 31.8 H27.6 A1.8 1.8 0 0 1 25.8 30 V18 A1.8 1.8 0 0 1 27.6 16.2 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.6 16.2 H20.4 A1.8 1.8 0 0 1 22.2 18 V30 A1.8 1.8 0 0 1 20.4 31.8 H18.6 A1.8 1.8 0 0 1 16.8 30 V18 A1.8 1.8 0 0 1 18.6 16.2 Z"/>
    <path class="ko" d="M27.6 16.2 H29.4 A1.8 1.8 0 0 1 31.2 18 V30 A1.8 1.8 0 0 1 29.4 31.8 H27.6 A1.8 1.8 0 0 1 25.8 30 V18 A1.8 1.8 0 0 1 27.6 16.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M18.6 16.2 H20.4 A1.8 1.8 0 0 1 22.2 18 V30 A1.8 1.8 0 0 1 20.4 31.8 H18.6 A1.8 1.8 0 0 1 16.8 30 V18 A1.8 1.8 0 0 1 18.6 16.2 Z"/>
    <path class="s lt" d="M27.6 16.2 H29.4 A1.8 1.8 0 0 1 31.2 18 V30 A1.8 1.8 0 0 1 29.4 31.8 H27.6 A1.8 1.8 0 0 1 25.8 30 V18 A1.8 1.8 0 0 1 27.6 16.2 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150 },
  ],
};
