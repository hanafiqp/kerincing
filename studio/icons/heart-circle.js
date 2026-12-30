// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-circle", label: "Heart circle", group: "Basic circles", story: "Button swells, heart beats", color: "#FF5C93",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14979" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5C93"/>
    <g data-part="mark">
    <path d="M24 34.96 C18.02 30.74 11.68 25.81 11.68 20.18 C11.68 12.78 20.83 11.38 24 18.06 C27.17 11.38 36.32 12.78 36.32 20.18 C36.32 25.81 29.98 30.74 24 34.96 Z" fill="#ffdbe7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 34.96 C18.02 30.74 11.68 25.81 11.68 20.18 C11.68 12.78 20.83 11.38 24 18.06 C27.17 11.38 36.32 12.78 36.32 20.18 C36.32 25.81 29.98 30.74 24 34.96 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M24 34.96 C18.02 30.74 11.68 25.81 11.68 20.18 C11.68 12.78 20.83 11.38 24 18.06 C27.17 11.38 36.32 12.78 36.32 20.18 C36.32 25.81 29.98 30.74 24 34.96 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
