// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "info-circle", label: "Info", group: "Alerts & status", story: "Button swells, i hops", color: "#4C8DFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3c6ec9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4C8DFF"/>
    <g data-part="mark">
    <path d="M22.25 22.49 A1.75 1.75 0 0 1 25.75 22.49 L25.75 34.58 A1.75 1.75 0 0 1 22.25 34.58 Z" fill="#d8e6ff"/>
    <path d="M21.97 13.92 A2.03 2.03 0 1 0 26.03 13.92 A2.03 2.03 0 1 0 21.97 13.92 Z" fill="#d8e6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 22.49 A1.75 1.75 0 0 1 25.75 22.49 L25.75 34.58 A1.75 1.75 0 0 1 22.25 34.58 Z"/>
    <path class="ko" d="M21.97 13.92 A2.03 2.03 0 1 0 26.03 13.92 A2.03 2.03 0 1 0 21.97 13.92 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24 22.49 L24 34.58"/>
    <circle class="dot" cx="24" cy="13.92" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.2, sfx: "ping", delay: 150 },
  ],
};
