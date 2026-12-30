// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plus-square", label: "Plus square", group: "Basics", story: "Button swells, plus spins in", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M14.64 25.75 A1.75 1.75 0 0 1 14.64 22.25 L33.36 22.25 A1.75 1.75 0 0 1 33.36 25.75 Z" fill="#dbe2ff"/>
    <path d="M22.25 14.64 A1.75 1.75 0 0 1 25.75 14.64 L25.75 33.36 A1.75 1.75 0 0 1 22.25 33.36 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.64 25.75 A1.75 1.75 0 0 1 14.64 22.25 L33.36 22.25 A1.75 1.75 0 0 1 33.36 25.75 Z"/>
    <path class="ko" d="M22.25 14.64 A1.75 1.75 0 0 1 25.75 14.64 L25.75 33.36 A1.75 1.75 0 0 1 22.25 33.36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M14.64 24 L33.36 24 M24 14.64 L24 33.36"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
