// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-user", label: "Message square user", group: "Basic messages", story: "Bubble swells, face nods", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M14.93 29.16 V27.74 A6.8 6.8 0 0 1 21.73 21.5 H26.27 A6.8 6.8 0 0 1 33.07 27.74 V29.16 Z" fill="#ccefeb"/>
    <g data-part="face">
    <path d="M19.32 14.98 A4.68 4.68 0 1 0 28.68 14.98 A4.68 4.68 0 1 0 19.32 14.98 Z" fill="#ccefeb"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.93 29.16 V27.74 A6.8 6.8 0 0 1 21.73 21.5 H26.27 A6.8 6.8 0 0 1 33.07 27.74 V29.16 Z"/>
    <g data-part="face">
    <path class="ko" d="M19.32 14.98 A4.68 4.68 0 1 0 28.68 14.98 A4.68 4.68 0 1 0 19.32 14.98 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M14.93 29.16 V27.74 A6.8 6.8 0 0 1 21.73 21.5 H26.27 A6.8 6.8 0 0 1 33.07 27.74 V29.16 Z"/>
    <g data-part="face">
    <path class="s lt" d="M19.32 14.98 A4.68 4.68 0 1 0 28.68 14.98 A4.68 4.68 0 1 0 19.32 14.98 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble", face: "mark" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "ring", part: "face", pivot: [24, 19.8], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
