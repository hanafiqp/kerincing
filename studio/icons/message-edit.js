// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-edit", label: "Message edit", group: "Message actions", story: "Bubble pops, pencil scribbles", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M13.69 29.91 L14.31 22.28 L28.12 8.47 Q30.39 6.2 32.66 8.47 L35.13 10.94 Q37.4 13.21 35.13 15.48 L21.32 29.29 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.69 29.91 L14.31 22.28 L28.12 8.47 Q30.39 6.2 32.66 8.47 L35.13 10.94 Q37.4 13.21 35.13 15.48 L21.32 29.29 Z"/>
    <path d="M24.8 12.2 A.9 .9 0 0 1 26.08 10.92 L32.68 17.52 A.9 .9 0 0 1 31.4 18.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M13.69 29.91 L14.31 22.28 L28.12 8.47 Q30.39 6.2 32.66 8.47 L35.13 10.94 Q37.4 13.21 35.13 15.48 L21.32 29.29 Z"/>
    <path class="dt" d="M14.31 22.28 L21.32 29.29"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [32.748000000000005, 10.852], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
