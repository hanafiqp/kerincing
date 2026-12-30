// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-question", label: "Message square question", group: "Basic messages", story: "Bubble swells, question tilts", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M23.15 20.12 A1.75 1.75 0 0 1 26.4 21.42 L25.62 23.37 A1.75 1.75 0 0 1 22.38 22.07 Z" fill="#ccefeb"/>
    <path d="M17.49 14.96 A6.61 6.61 0 1 1 26.26 22.32 L25.06 19.03 A3.11 3.11 0 1 0 20.94 15.57 Z" fill="#ccefeb"/>
    <path d="M21.97 28.16 A2.03 2.03 0 1 0 26.03 28.16 A2.03 2.03 0 1 0 21.97 28.16 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.15 20.12 A1.75 1.75 0 0 1 26.4 21.42 L25.62 23.37 A1.75 1.75 0 0 1 22.38 22.07 Z"/>
    <path class="ko" d="M17.49 14.96 A6.61 6.61 0 1 1 26.26 22.32 L25.06 19.03 A3.11 3.11 0 1 0 20.94 15.57 Z"/>
    <path class="ko" d="M21.97 28.16 A2.03 2.03 0 1 0 26.03 28.16 A2.03 2.03 0 1 0 21.97 28.16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path d="M19.21 15.26 A4.86 4.86 0 1 1 25.66 20.67 L24 22.72"/>
    <circle class="dot" cx="24" cy="28.16" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [24, 27.576], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
