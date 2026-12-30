// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-chart", label: "File chart", group: "File actions", story: "Page lifts, bars grow", color: "#4D8BF5",
  body: "paper", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#4D8BF5"/>
    <path d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <g data-part="bar1">
    <path d="M15.42 29.7 H18.18 A1 1 0 0 1 19.18 30.7 V35 A1 1 0 0 1 18.18 36 H15.42 A1 1 0 0 1 14.42 35 V30.7 A1 1 0 0 1 15.42 29.7 Z" fill="#d8e5fd"/>
    </g>
    <g data-part="bar2">
    <path d="M22.42 24.1 H25.18 A1 1 0 0 1 26.18 25.1 V35 A1 1 0 0 1 25.18 36 H22.42 A1 1 0 0 1 21.42 35 V25.1 A1 1 0 0 1 22.42 24.1 Z" fill="#d8e5fd"/>
    </g>
    <g data-part="bar3">
    <path d="M29.42 19.76 H32.18 A1 1 0 0 1 33.18 20.76 V35 A1 1 0 0 1 32.18 36 H29.42 A1 1 0 0 1 28.42 35 V20.76 A1 1 0 0 1 29.42 19.76 Z" fill="#d8e5fd"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="ko" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <g data-part="bar1">
    <path class="ko" d="M15.42 29.7 H18.18 A1 1 0 0 1 19.18 30.7 V35 A1 1 0 0 1 18.18 36 H15.42 A1 1 0 0 1 14.42 35 V30.7 A1 1 0 0 1 15.42 29.7 Z"/>
    </g>
    <g data-part="bar2">
    <path class="ko" d="M22.42 24.1 H25.18 A1 1 0 0 1 26.18 25.1 V35 A1 1 0 0 1 25.18 36 H22.42 A1 1 0 0 1 21.42 35 V25.1 A1 1 0 0 1 22.42 24.1 Z"/>
    </g>
    <g data-part="bar3">
    <path class="ko" d="M29.42 19.76 H32.18 A1 1 0 0 1 33.18 20.76 V35 A1 1 0 0 1 32.18 36 H29.42 A1 1 0 0 1 28.42 35 V20.76 A1 1 0 0 1 29.42 19.76 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="s lt" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <g data-part="bar1">
    <path class="s lt" d="M15.42 29.7 H18.18 A1 1 0 0 1 19.18 30.7 V35 A1 1 0 0 1 18.18 36 H15.42 A1 1 0 0 1 14.42 35 V30.7 A1 1 0 0 1 15.42 29.7 Z"/>
    </g>
    <g data-part="bar2">
    <path class="s lt" d="M22.42 24.1 H25.18 A1 1 0 0 1 26.18 25.1 V35 A1 1 0 0 1 25.18 36 H22.42 A1 1 0 0 1 21.42 35 V25.1 A1 1 0 0 1 22.42 24.1 Z"/>
    </g>
    <g data-part="bar3">
    <path class="s lt" d="M29.42 19.76 H32.18 A1 1 0 0 1 33.18 20.76 V35 A1 1 0 0 1 32.18 36 H29.42 A1 1 0 0 1 28.42 35 V20.76 A1 1 0 0 1 29.42 19.76 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [35, 7.4] },
  parts: { page: null, mark: "page", bar1: "mark", bar2: "mark", bar3: "mark" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "pop", part: "bar1", scale: 1.35, origin: "50% 100%", delay: 150, sfx: "count" },
    { verb: "pop", part: "bar2", scale: 1.35, origin: "50% 100%", delay: 260, sfx: "none" },
    { verb: "pop", part: "bar3", scale: 1.35, origin: "50% 100%", delay: 370, sfx: "none" },
  ],
};
