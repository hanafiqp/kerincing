// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "home-square", label: "Home square", group: "Basic squares", story: "Button presses, house hops", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M22.62 15.76 Q24 14.6 25.38 15.76 L32.64 21.96 Q33.4 22.6 32.46 22.92 L31.38 23.28 Q31 23.4 31 23.8 L31 30 Q31 32 29 32 L19 32 Q17 32 17 30 L17 23.8 Q17 23.4 16.62 23.28 L15.54 22.92 Q14.6 22.6 15.36 21.96 Z M21.9 32 Q21.9 32 21.9 32 L26.1 32 Q26.1 32 26.1 32 L26.1 27.4 Q26.1 25.8 24.5 25.8 L23.5 25.8 Q21.9 25.8 21.9 27.4 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.62 15.76 Q24 14.6 25.38 15.76 L32.64 21.96 Q33.4 22.6 32.46 22.92 L31.38 23.28 Q31 23.4 31 23.8 L31 30 Q31 32 29 32 L19 32 Q17 32 17 30 L17 23.8 Q17 23.4 16.62 23.28 L15.54 22.92 Q14.6 22.6 15.36 21.96 Z M21.9 32 Q21.9 32 21.9 32 L26.1 32 Q26.1 32 26.1 32 L26.1 27.4 Q26.1 25.8 24.5 25.8 L23.5 25.8 Q21.9 25.8 21.9 27.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M22.62 15.76 Q24 14.6 25.38 15.76 L32.64 21.96 Q33.4 22.6 32.46 22.92 L31.38 23.28 Q31 23.4 31 23.8 L31 30 Q31 32 29 32 L19 32 Q17 32 17 30 L17 23.8 Q17 23.4 16.62 23.28 L15.54 22.92 Q14.6 22.6 15.36 21.96 Z"/>
    <path class="s" d="M21.9 32 Q21.9 32 21.9 32 L26.1 32 Q26.1 32 26.1 32 L26.1 27.4 Q26.1 25.8 24.5 25.8 L23.5 25.8 Q21.9 25.8 21.9 27.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "knock", origin: "50% 100%", delay: 150 },
  ],
};
