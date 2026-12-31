// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-edit", label: "Message circle edit", group: "Round messages", story: "Bubble pops, pencil scribbles", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M14.77 32.23 L15.33 25.4 L27.69 13.03 Q29.72 11 31.75 13.03 L33.97 15.25 Q36 17.28 33.97 19.31 L21.6 31.67 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.77 32.23 L15.33 25.4 L27.69 13.03 Q29.72 11 31.75 13.03 L33.97 15.25 Q36 17.28 33.97 19.31 L21.6 31.67 Z"/>
    <path d="M24.65 16.44 A.9 .9 0 0 1 25.93 15.16 L31.84 21.07 A.9 .9 0 0 1 30.56 22.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M14.77 32.23 L15.33 25.4 L27.69 13.03 Q29.72 11 31.75 13.03 L33.97 15.25 Q36 17.28 33.97 19.31 L21.6 31.67 Z"/>
    <path class="dt" d="M15.33 25.4 L21.6 31.67"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [31.83, 15.17], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
