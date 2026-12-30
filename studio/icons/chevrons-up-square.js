// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-up-square", label: "Chevrons up square", group: "Basic squares", story: "Button presses, chevrons skip twice", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M17 23.8 Q18.22 25.06 19.47 23.84 L23.43 20 Q24 19.44 24.57 20 L28.53 23.84 Q29.78 25.06 31 23.8 L31 23.8 Q32.22 22.54 30.96 21.33 L24.57 15.12 Q24 14.56 23.43 15.12 L17.04 21.33 Q15.78 22.54 17 23.8 Z" fill="#d1f2e0"/>
    <path d="M17 32.4 Q18.22 33.66 19.47 32.44 L23.43 28.6 Q24 28.04 24.57 28.6 L28.53 32.44 Q29.78 33.66 31 32.4 L31 32.4 Q32.22 31.14 30.96 29.93 L24.57 23.72 Q24 23.16 23.43 23.72 L17.04 29.93 Q15.78 31.14 17 32.4 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17 23.8 Q18.22 25.06 19.47 23.84 L23.43 20 Q24 19.44 24.57 20 L28.53 23.84 Q29.78 25.06 31 23.8 L31 23.8 Q32.22 22.54 30.96 21.33 L24.57 15.12 Q24 14.56 23.43 15.12 L17.04 21.33 Q15.78 22.54 17 23.8 Z"/>
    <path class="ko" d="M17 32.4 Q18.22 33.66 19.47 32.44 L23.43 28.6 Q24 28.04 24.57 28.6 L28.53 32.44 Q29.78 33.66 31 32.4 L31 32.4 Q32.22 31.14 30.96 29.93 L24.57 23.72 Q24 23.16 23.43 23.72 L17.04 29.93 Q15.78 31.14 17 32.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M17 23.8 L24 17 L31 23.8 M17 32.4 L24 25.6 L31 32.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, beats: 2, sfx: "leapup", delay: 150 },
  ],
};
