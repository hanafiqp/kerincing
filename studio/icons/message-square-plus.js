// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-plus", label: "Message square plus", group: "Basic messages", story: "Bubble swells, plus spins in", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M16.42 21.55 A1.75 1.75 0 0 1 16.42 18.05 L31.58 18.05 A1.75 1.75 0 0 1 31.58 21.55 Z" fill="#ccefeb"/>
    <path d="M22.25 12.22 A1.75 1.75 0 0 1 25.75 12.22 L25.75 27.38 A1.75 1.75 0 0 1 22.25 27.38 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.42 21.55 A1.75 1.75 0 0 1 16.42 18.05 L31.58 18.05 A1.75 1.75 0 0 1 31.58 21.55 Z"/>
    <path class="ko" d="M22.25 12.22 A1.75 1.75 0 0 1 25.75 12.22 L25.75 27.38 A1.75 1.75 0 0 1 22.25 27.38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path d="M16.42 19.8 L31.58 19.8 M24 12.22 L24 27.38"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "spin", part: "mark", pivot: [24, 19.8], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
