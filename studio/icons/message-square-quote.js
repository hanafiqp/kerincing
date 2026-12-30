// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-quote", label: "Message square quote", group: "Basic messages", story: "Bubble swells, quotes hop", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M17.36 20.45 V17.53 A3.89 3.89 0 0 1 21.25 13.97 V16.56 A1.94 1.94 0 0 0 19.95 17.86 H21.41 A1.46 1.46 0 0 1 22.87 19.31 V23.04 A1.46 1.46 0 0 1 21.41 24.5 H18.82 A1.46 1.46 0 0 1 17.36 23.04 Z" fill="#ccefeb"/>
    <path d="M24.97 20.45 V17.53 A3.89 3.89 0 0 1 28.86 13.97 V16.56 A1.94 1.94 0 0 0 27.56 17.86 H29.02 A1.46 1.46 0 0 1 30.48 19.31 V23.04 A1.46 1.46 0 0 1 29.02 24.5 H26.43 A1.46 1.46 0 0 1 24.97 23.04 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.36 20.45 V17.53 A3.89 3.89 0 0 1 21.25 13.97 V16.56 A1.94 1.94 0 0 0 19.95 17.86 H21.41 A1.46 1.46 0 0 1 22.87 19.31 V23.04 A1.46 1.46 0 0 1 21.41 24.5 H18.82 A1.46 1.46 0 0 1 17.36 23.04 Z"/>
    <path class="ko" d="M24.97 20.45 V17.53 A3.89 3.89 0 0 1 28.86 13.97 V16.56 A1.94 1.94 0 0 0 27.56 17.86 H29.02 A1.46 1.46 0 0 1 30.48 19.31 V23.04 A1.46 1.46 0 0 1 29.02 24.5 H26.43 A1.46 1.46 0 0 1 24.97 23.04 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.36 20.45 V17.53 A3.89 3.89 0 0 1 21.25 13.97 V16.56 A1.94 1.94 0 0 0 19.95 17.86 H21.41 A1.46 1.46 0 0 1 22.87 19.31 V23.04 A1.46 1.46 0 0 1 21.41 24.5 H18.82 A1.46 1.46 0 0 1 17.36 23.04 Z"/>
    <path class="s lt" d="M24.97 20.45 V17.53 A3.89 3.89 0 0 1 28.86 13.97 V16.56 A1.94 1.94 0 0 0 27.56 17.86 H29.02 A1.46 1.46 0 0 1 30.48 19.31 V23.04 A1.46 1.46 0 0 1 29.02 24.5 H26.43 A1.46 1.46 0 0 1 24.97 23.04 Z"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 150, sfx: "pair", delay: 150 },
  ],
};
