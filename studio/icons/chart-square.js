// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-square", label: "Chart square", group: "Basic squares", story: "Button presses, bars grow", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <g data-part="bar1">
    <path d="M13.28 26.63 H17.23 A1 1 0 0 1 18.23 27.63 V33.5 A1 1 0 0 1 17.23 34.5 H13.28 A1 1 0 0 1 12.28 33.5 V27.63 A1 1 0 0 1 13.28 26.63 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="bar2">
    <path d="M22.02 19.63 H25.97 A1 1 0 0 1 26.97 20.63 V33.5 A1 1 0 0 1 25.97 34.5 H22.02 A1 1 0 0 1 21.02 33.5 V20.63 A1 1 0 0 1 22.02 19.63 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="bar3">
    <path d="M30.77 14.2 H34.73 A1 1 0 0 1 35.73 15.2 V33.5 A1 1 0 0 1 34.73 34.5 H30.77 A1 1 0 0 1 29.77 33.5 V15.2 A1 1 0 0 1 30.77 14.2 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <g data-part="bar1">
    <path class="ko" d="M13.28 26.63 H17.23 A1 1 0 0 1 18.23 27.63 V33.5 A1 1 0 0 1 17.23 34.5 H13.28 A1 1 0 0 1 12.28 33.5 V27.63 A1 1 0 0 1 13.28 26.63 Z"/>
    </g>
    <g data-part="bar2">
    <path class="ko" d="M22.02 19.63 H25.97 A1 1 0 0 1 26.97 20.63 V33.5 A1 1 0 0 1 25.97 34.5 H22.02 A1 1 0 0 1 21.02 33.5 V20.63 A1 1 0 0 1 22.02 19.63 Z"/>
    </g>
    <g data-part="bar3">
    <path class="ko" d="M30.77 14.2 H34.73 A1 1 0 0 1 35.73 15.2 V33.5 A1 1 0 0 1 34.73 34.5 H30.77 A1 1 0 0 1 29.77 33.5 V15.2 A1 1 0 0 1 30.77 14.2 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <g data-part="bar1">
    <path class="s lt" d="M13.28 26.63 H17.23 A1 1 0 0 1 18.23 27.63 V33.5 A1 1 0 0 1 17.23 34.5 H13.28 A1 1 0 0 1 12.28 33.5 V27.63 A1 1 0 0 1 13.28 26.63 Z"/>
    </g>
    <g data-part="bar2">
    <path class="s lt" d="M22.02 19.63 H25.97 A1 1 0 0 1 26.97 20.63 V33.5 A1 1 0 0 1 25.97 34.5 H22.02 A1 1 0 0 1 21.02 33.5 V20.63 A1 1 0 0 1 22.02 19.63 Z"/>
    </g>
    <g data-part="bar3">
    <path class="s lt" d="M30.77 14.2 H34.73 A1 1 0 0 1 35.73 15.2 V33.5 A1 1 0 0 1 34.73 34.5 H30.77 A1 1 0 0 1 29.77 33.5 V15.2 A1 1 0 0 1 30.77 14.2 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1", bar1: "mark", bar2: "mark", bar3: "mark" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "pop", part: "bar1", scale: 1.35, origin: "50% 100%", delay: 150, sfx: "count" },
    { verb: "pop", part: "bar2", scale: 1.35, origin: "50% 100%", delay: 260, sfx: "none" },
    { verb: "pop", part: "bar3", scale: 1.35, origin: "50% 100%", delay: 370, sfx: "none" },
  ],
};
