// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-bell", label: "Message circle bell", group: "Round messages", story: "Bubble pops, bell rings", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M19.22 25.26 V21.35 A4.78 4.78 0 0 1 28.78 21.35 V25.26 L30.32 27.08 A.87 .87 0 0 1 29.68 28.51 H18.32 A.87 .87 0 0 1 17.68 27.08 Z" fill="#cceff2"/>
    <path d="M22.01 30.02 H25.99 A1.99 1.99 0 0 1 22.01 30.02 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.22 25.26 V21.35 A4.78 4.78 0 0 1 28.78 21.35 V25.26 L30.32 27.08 A.87 .87 0 0 1 29.68 28.51 H18.32 A.87 .87 0 0 1 17.68 27.08 Z"/>
    <path class="ko" d="M22.01 30.02 H25.99 A1.99 1.99 0 0 1 22.01 30.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.22 25.26 V21.35 A4.78 4.78 0 0 1 28.78 21.35 V25.26 L30.32 27.08 A.87 .87 0 0 1 29.68 28.51 H18.32 A.87 .87 0 0 1 17.68 27.08 Z"/>
    <path class="s lt" d="M22.01 30.02 H25.99 A1.99 1.99 0 0 1 22.01 30.02 Z"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { part: "mark", verb: "ring", pivot: [24, 23], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
