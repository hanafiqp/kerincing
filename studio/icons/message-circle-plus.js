// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-plus", label: "Message circle plus", group: "Round messages", story: "Bubble pops, plus spins in", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M16.04 24.75 A1.75 1.75 0 0 1 16.04 21.25 L31.96 21.25 A1.75 1.75 0 0 1 31.96 24.75 Z" fill="#cceff2"/>
    <path d="M22.25 15.04 A1.75 1.75 0 0 1 25.75 15.04 L25.75 30.96 A1.75 1.75 0 0 1 22.25 30.96 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.04 24.75 A1.75 1.75 0 0 1 16.04 21.25 L31.96 21.25 A1.75 1.75 0 0 1 31.96 24.75 Z"/>
    <path class="ko" d="M22.25 15.04 A1.75 1.75 0 0 1 25.75 15.04 L25.75 30.96 A1.75 1.75 0 0 1 22.25 30.96 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M16.04 23 L31.96 23 M24 15.04 L24 30.96"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "spin", part: "mark", pivot: [24, 23], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
