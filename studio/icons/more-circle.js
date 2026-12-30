// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "more-circle", label: "More circle", group: "Basic circles", story: "Button swells, dots bounce", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M14.02 24 A2.42 2.42 0 1 0 18.85 24 A2.42 2.42 0 1 0 14.02 24 Z" fill="#dbe2ff"/>
    <path d="M21.59 24 A2.42 2.42 0 1 0 26.41 24 A2.42 2.42 0 1 0 21.59 24 Z" fill="#dbe2ff"/>
    <path d="M29.15 24 A2.42 2.42 0 1 0 33.98 24 A2.42 2.42 0 1 0 29.15 24 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.02 24 A2.42 2.42 0 1 0 18.85 24 A2.42 2.42 0 1 0 14.02 24 Z"/>
    <path class="ko" d="M21.59 24 A2.42 2.42 0 1 0 26.41 24 A2.42 2.42 0 1 0 21.59 24 Z"/>
    <path class="ko" d="M29.15 24 A2.42 2.42 0 1 0 33.98 24 A2.42 2.42 0 1 0 29.15 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <circle class="dot" cx="16.44" cy="24" r="1.93"/>
    <circle class="dot" cx="24" cy="24" r="1.93"/>
    <circle class="dot" cx="31.56" cy="24" r="1.93"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3.6], hold: 70, beats: 2, sfx: "dots", delay: 150 },
  ],
};
