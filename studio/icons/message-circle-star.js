// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-star", label: "Message circle star", group: "Round messages", story: "Bubble pops, star twirls", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M24 10.7 L27.79 18.38 L36.27 19.61 L30.13 25.59 L31.58 34.04 L24 30.05 L16.42 34.04 L17.87 25.59 L11.73 19.61 L20.21 18.38 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 10.7 L27.79 18.38 L36.27 19.61 L30.13 25.59 L31.58 34.04 L24 30.05 L16.42 34.04 L17.87 25.59 L11.73 19.61 L20.21 18.38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 10.7 L27.79 18.38 L36.27 19.61 L30.13 25.59 L31.58 34.04 L24 30.05 L16.42 34.04 L17.87 25.59 L11.73 19.61 L20.21 18.38 Z"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "spin", part: "mark", pivot: [24, 23.6], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
