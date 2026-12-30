// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-x", label: "Message square x", group: "Basic messages", story: "Bubble swells, x shakes no", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M17.12 15.4 A1.75 1.75 0 0 1 19.6 12.92 L30.88 24.2 A1.75 1.75 0 0 1 28.4 26.68 Z" fill="#ccefeb"/>
    <path d="M28.4 12.92 A1.75 1.75 0 0 1 30.88 15.4 L19.6 26.68 A1.75 1.75 0 0 1 17.12 24.2 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.12 15.4 A1.75 1.75 0 0 1 19.6 12.92 L30.88 24.2 A1.75 1.75 0 0 1 28.4 26.68 Z"/>
    <path class="ko" d="M28.4 12.92 A1.75 1.75 0 0 1 30.88 15.4 L19.6 26.68 A1.75 1.75 0 0 1 17.12 24.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path d="M18.36 14.16 L29.64 25.44 M29.64 14.16 L18.36 25.44"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [24, 19.8], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
