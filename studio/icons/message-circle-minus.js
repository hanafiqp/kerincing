// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-minus", label: "Message circle minus", group: "Round messages", story: "Bubble pops, minus slides", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M16.04 24.75 A1.75 1.75 0 0 1 16.04 21.25 L31.96 21.25 A1.75 1.75 0 0 1 31.96 24.75 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.04 24.75 A1.75 1.75 0 0 1 16.04 21.25 L31.96 21.25 A1.75 1.75 0 0 1 31.96 24.75 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M16.04 23 L31.96 23"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150 },
  ],
};
