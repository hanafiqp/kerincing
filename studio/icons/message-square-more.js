// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-more", label: "Message square more", group: "Basic messages", story: "Bubble swells, dots bounce", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M16.3 19.8 A1.86 1.86 0 1 0 20.03 19.8 A1.86 1.86 0 1 0 16.3 19.8 Z" fill="#ccefeb"/>
    <path d="M22.14 19.8 A1.86 1.86 0 1 0 25.86 19.8 A1.86 1.86 0 1 0 22.14 19.8 Z" fill="#ccefeb"/>
    <path d="M27.97 19.8 A1.86 1.86 0 1 0 31.7 19.8 A1.86 1.86 0 1 0 27.97 19.8 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.3 19.8 A1.86 1.86 0 1 0 20.03 19.8 A1.86 1.86 0 1 0 16.3 19.8 Z"/>
    <path class="ko" d="M22.14 19.8 A1.86 1.86 0 1 0 25.86 19.8 A1.86 1.86 0 1 0 22.14 19.8 Z"/>
    <path class="ko" d="M27.97 19.8 A1.86 1.86 0 1 0 31.7 19.8 A1.86 1.86 0 1 0 27.97 19.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <circle class="dot" cx="18.17" cy="19.8" r="1.49"/>
    <circle class="dot" cx="24" cy="19.8" r="1.49"/>
    <circle class="dot" cx="29.83" cy="19.8" r="1.49"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { part: "mark", verb: "slide", by: [0, -3.6], hold: 70, beats: 2, sfx: "dots", delay: 150 },
  ],
};
