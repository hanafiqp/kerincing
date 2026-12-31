// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-more", label: "Message circle more", group: "Round messages", story: "Bubble pops, dots bounce", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M15.92 23 A1.95 1.95 0 1 0 19.83 23 A1.95 1.95 0 1 0 15.92 23 Z" fill="#cceff2"/>
    <path d="M22.05 23 A1.95 1.95 0 1 0 25.95 23 A1.95 1.95 0 1 0 22.05 23 Z" fill="#cceff2"/>
    <path d="M28.17 23 A1.95 1.95 0 1 0 32.08 23 A1.95 1.95 0 1 0 28.17 23 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.92 23 A1.95 1.95 0 1 0 19.83 23 A1.95 1.95 0 1 0 15.92 23 Z"/>
    <path class="ko" d="M22.05 23 A1.95 1.95 0 1 0 25.95 23 A1.95 1.95 0 1 0 22.05 23 Z"/>
    <path class="ko" d="M28.17 23 A1.95 1.95 0 1 0 32.08 23 A1.95 1.95 0 1 0 28.17 23 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <circle class="dot" cx="17.88" cy="23" r="1.56"/>
    <circle class="dot" cx="24" cy="23" r="1.56"/>
    <circle class="dot" cx="30.12" cy="23" r="1.56"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { part: "mark", verb: "slide", by: [0, -3.6], hold: 70, beats: 2, sfx: "dots", delay: 150 },
  ],
};
