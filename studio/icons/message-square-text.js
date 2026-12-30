// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-text", label: "Message square text", group: "Basic messages", story: "Bubble swells, lines write", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M13.5 14.94 A1.75 1.75 0 0 1 13.5 11.44 L34.5 11.44 A1.75 1.75 0 0 1 34.5 14.94 Z" fill="#ccefeb"/>
    <path d="M13.5 22.72 A1.75 1.75 0 0 1 13.5 19.22 L31 19.22 A1.75 1.75 0 0 1 31 22.72 Z" fill="#ccefeb"/>
    <path d="M13.5 30.49 A1.75 1.75 0 0 1 13.5 26.99 L22.83 26.99 A1.75 1.75 0 0 1 22.83 30.49 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.5 14.94 A1.75 1.75 0 0 1 13.5 11.44 L34.5 11.44 A1.75 1.75 0 0 1 34.5 14.94 Z"/>
    <path class="ko" d="M13.5 22.72 A1.75 1.75 0 0 1 13.5 19.22 L31 19.22 A1.75 1.75 0 0 1 31 22.72 Z"/>
    <path class="ko" d="M13.5 30.49 A1.75 1.75 0 0 1 13.5 26.99 L22.83 26.99 A1.75 1.75 0 0 1 22.83 30.49 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path d="M13.5 13.19 L34.5 13.19 M13.5 20.97 L31 20.97 M13.5 28.74 L22.83 28.74"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "slide", part: "mark", by: [3, 0], hold: 60, sfx: "write", delay: 150 },
  ],
};
