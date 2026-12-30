// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "warning-square", label: "Warning square", group: "Basic squares", story: "Button presses, warning wobbles", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M22.25 13.92 A1.75 1.75 0 0 1 25.75 13.92 L25.75 25.68 A1.75 1.75 0 0 1 22.25 25.68 Z" fill="#ffedce"/>
    <path d="M21.97 33.6 A2.03 2.03 0 1 0 26.03 33.6 A2.03 2.03 0 1 0 21.97 33.6 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 13.92 A1.75 1.75 0 0 1 25.75 13.92 L25.75 25.68 A1.75 1.75 0 0 1 22.25 25.68 Z"/>
    <path class="ko" d="M21.97 33.6 A2.03 2.03 0 1 0 26.03 33.6 A2.03 2.03 0 1 0 21.97 33.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M24 13.92 L24 25.68"/>
    <circle class="dot" cx="24" cy="33.6" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 36], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
