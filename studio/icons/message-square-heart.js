// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-heart", label: "Message square heart", group: "Basic messages", story: "Bubble swells, heart beats", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M24 30.1 C18.39 26.14 12.45 21.52 12.45 16.24 C12.45 9.31 21.03 7.99 24 14.26 C26.97 7.99 35.55 9.31 35.55 16.24 C35.55 21.52 29.61 26.14 24 30.1 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 30.1 C18.39 26.14 12.45 21.52 12.45 16.24 C12.45 9.31 21.03 7.99 24 14.26 C26.97 7.99 35.55 9.31 35.55 16.24 C35.55 21.52 29.61 26.14 24 30.1 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 30.1 C18.39 26.14 12.45 21.52 12.45 16.24 C12.45 9.31 21.03 7.99 24 14.26 C26.97 7.99 35.55 9.31 35.55 16.24 C35.55 21.52 29.61 26.14 24 30.1 Z"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
