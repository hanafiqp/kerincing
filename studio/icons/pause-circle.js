// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pause-circle", label: "Pause circle", group: "Basic circles", story: "Button swells, bars press in", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M18.33 15.81 H20.22 A1.89 1.89 0 0 1 22.11 17.7 V30.3 A1.89 1.89 0 0 1 20.22 32.19 H18.33 A1.89 1.89 0 0 1 16.44 30.3 V17.7 A1.89 1.89 0 0 1 18.33 15.81 Z" fill="#ffe6d7"/>
    <path d="M27.78 15.81 H29.67 A1.89 1.89 0 0 1 31.56 17.7 V30.3 A1.89 1.89 0 0 1 29.67 32.19 H27.78 A1.89 1.89 0 0 1 25.89 30.3 V17.7 A1.89 1.89 0 0 1 27.78 15.81 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.33 15.81 H20.22 A1.89 1.89 0 0 1 22.11 17.7 V30.3 A1.89 1.89 0 0 1 20.22 32.19 H18.33 A1.89 1.89 0 0 1 16.44 30.3 V17.7 A1.89 1.89 0 0 1 18.33 15.81 Z"/>
    <path class="ko" d="M27.78 15.81 H29.67 A1.89 1.89 0 0 1 31.56 17.7 V30.3 A1.89 1.89 0 0 1 29.67 32.19 H27.78 A1.89 1.89 0 0 1 25.89 30.3 V17.7 A1.89 1.89 0 0 1 27.78 15.81 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M18.33 15.81 H20.22 A1.89 1.89 0 0 1 22.11 17.7 V30.3 A1.89 1.89 0 0 1 20.22 32.19 H18.33 A1.89 1.89 0 0 1 16.44 30.3 V17.7 A1.89 1.89 0 0 1 18.33 15.81 Z"/>
    <path class="s lt" d="M27.78 15.81 H29.67 A1.89 1.89 0 0 1 31.56 17.7 V30.3 A1.89 1.89 0 0 1 29.67 32.19 H27.78 A1.89 1.89 0 0 1 25.89 30.3 V17.7 A1.89 1.89 0 0 1 27.78 15.81 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150 },
  ],
};
