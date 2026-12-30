// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "info-square", label: "Info square", group: "Basic squares", story: "Button presses, i hops", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M22.25 22.56 A1.75 1.75 0 0 1 25.75 22.56 L25.75 34.08 A1.75 1.75 0 0 1 22.25 34.08 Z" fill="#d5e9ff"/>
    <path d="M21.97 14.4 A2.03 2.03 0 1 0 26.03 14.4 A2.03 2.03 0 1 0 21.97 14.4 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 22.56 A1.75 1.75 0 0 1 25.75 22.56 L25.75 34.08 A1.75 1.75 0 0 1 22.25 34.08 Z"/>
    <path class="ko" d="M21.97 14.4 A2.03 2.03 0 1 0 26.03 14.4 A2.03 2.03 0 1 0 21.97 14.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M24 22.56 L24 34.08"/>
    <circle class="dot" cx="24" cy="14.4" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.2, sfx: "ping", delay: 150 },
  ],
};
