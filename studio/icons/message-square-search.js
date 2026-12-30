// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-search", label: "Message square search", group: "Basic messages", story: "Bubble swells, lens looks round", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M27.27 25.76 A1.9 1.9 0 0 1 29.96 23.07 L35.24 28.36 A1.9 1.9 0 0 1 32.56 31.04 Z" fill="#ccefeb"/>
    <path d="M14.4 18 A7.8 7.8 0 1 0 30 18 A7.8 7.8 0 1 0 14.4 18 Z" fill="#ccefeb"/>
    <path d="M17.68 18 A4.52 4.52 0 1 0 26.72 18 A4.52 4.52 0 1 0 17.68 18 Z" fill="#16B8A6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.27 25.76 A1.9 1.9 0 0 1 29.96 23.07 L35.24 28.36 A1.9 1.9 0 0 1 32.56 31.04 Z"/>
    <path class="ko" d="M14.4 18 A7.8 7.8 0 1 0 30 18 A7.8 7.8 0 1 0 14.4 18 Z"/>
    <path d="M17.91 18 A4.29 4.29 0 1 0 26.49 18 A4.29 4.29 0 1 0 17.91 18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path d="M27.82 23.62 L33.9 29.7"/>
    <circle class="s lt" cx="22.2" cy="18" r="7.8"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
