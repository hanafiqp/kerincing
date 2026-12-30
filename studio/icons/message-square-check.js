// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-check", label: "Message square check", group: "Basic messages", story: "Bubble swells, check lands", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M15.18 21.62 A1.75 1.75 0 0 1 17.66 19.15 L22.71 24.2 A1.75 1.75 0 0 1 20.24 26.68 Z" fill="#ccefeb"/>
    <path d="M22.77 26.62 A1.75 1.75 0 0 1 20.18 24.26 L30.29 13.18 A1.75 1.75 0 0 1 32.87 15.54 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.18 21.62 A1.75 1.75 0 0 1 17.66 19.15 L22.71 24.2 A1.75 1.75 0 0 1 20.24 26.68 Z"/>
    <path class="ko" d="M22.77 26.62 A1.75 1.75 0 0 1 20.18 24.26 L30.29 13.18 A1.75 1.75 0 0 1 32.87 15.54 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path d="M16.42 20.38 L21.47 25.44 L31.58 14.36"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
