// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "messages", label: "Messages", group: "Messages", story: "One bubble speaks, the other answers", color: "#8B6CFF", accent: "#FFC83D",
  body: "ui", size: 1.2,
  glass: { front: ["bubble"], back: ["reply"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="reply">
    <path class="sh" d="M22 18.6 H37 A7.4 7.4 0 0 1 44.4 26 V31 A7.4 7.4 0 0 1 39.4 38 L39.7 42.4 A1.4 1.4 0 0 1 37.4 43.6 L31 38.4 H22 A7.4 7.4 0 0 1 14.6 31 V26 A7.4 7.4 0 0 1 22 18.6 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M22 18.6 H37 A7.4 7.4 0 0 1 44.4 26 V31 A7.4 7.4 0 0 1 39.4 38 L39.7 42.4 A1.4 1.4 0 0 1 37.4 43.6 L31 38.4 H22 A7.4 7.4 0 0 1 14.6 31 V26 A7.4 7.4 0 0 1 22 18.6 Z" fill="#FFC83D"/>
    </g>
    <g data-part="bubble">
    <path class="sh" d="M11 4 H26.6 A7.6 7.6 0 0 1 34.2 11.6 V17.4 A7.6 7.6 0 0 1 26.6 25 H17.4 L10.8 30.2 A1.4 1.4 0 0 1 8.6 29 L8.8 24.7 A7.6 7.6 0 0 1 3.4 17.4 V11.6 A7.6 7.6 0 0 1 11 4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M11 4 H26.6 A7.6 7.6 0 0 1 34.2 11.6 V17.4 A7.6 7.6 0 0 1 26.6 25 H17.4 L10.8 30.2 A1.4 1.4 0 0 1 8.6 29 L8.8 24.7 A7.6 7.6 0 0 1 3.4 17.4 V11.6 A7.6 7.6 0 0 1 11 4 Z" fill="#8B6CFF"/>
    <circle cx="12" cy="14.4" r="2.1" fill="#e5dfff"/>
    <circle cx="18.8" cy="14.4" r="2.1" fill="#e5dfff"/>
    <circle cx="25.6" cy="14.4" r="2.1" fill="#e5dfff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="reply">
    <path class="gap" d="M22 18.6 H37 A7.4 7.4 0 0 1 44.4 26 V31 A7.4 7.4 0 0 1 39.4 38 L39.7 42.4 A1.4 1.4 0 0 1 37.4 43.6 L31 38.4 H22 A7.4 7.4 0 0 1 14.6 31 V26 A7.4 7.4 0 0 1 22 18.6 Z"/>
    <path d="M22 18.6 H37 A7.4 7.4 0 0 1 44.4 26 V31 A7.4 7.4 0 0 1 39.4 38 L39.7 42.4 A1.4 1.4 0 0 1 37.4 43.6 L31 38.4 H22 A7.4 7.4 0 0 1 14.6 31 V26 A7.4 7.4 0 0 1 22 18.6 Z"/>
    </g>
    <g data-part="bubble">
    <path class="gap" d="M11 4 H26.6 A7.6 7.6 0 0 1 34.2 11.6 V17.4 A7.6 7.6 0 0 1 26.6 25 H17.4 L10.8 30.2 A1.4 1.4 0 0 1 8.6 29 L8.8 24.7 A7.6 7.6 0 0 1 3.4 17.4 V11.6 A7.6 7.6 0 0 1 11 4 Z"/>
    <path d="M11 4 H26.6 A7.6 7.6 0 0 1 34.2 11.6 V17.4 A7.6 7.6 0 0 1 26.6 25 H17.4 L10.8 30.2 A1.4 1.4 0 0 1 8.6 29 L8.8 24.7 A7.6 7.6 0 0 1 3.4 17.4 V11.6 A7.6 7.6 0 0 1 11 4 Z"/>
    <circle class="ko" cx="12" cy="14.4" r="2.1"/>
    <circle class="ko" cx="18.8" cy="14.4" r="2.1"/>
    <circle class="ko" cx="25.6" cy="14.4" r="2.1"/>
    </g>`,
  line: `
    <g data-part="reply">
    <path class="s ac" d="M22 18.6 H37 A7.4 7.4 0 0 1 44.4 26 V31 A7.4 7.4 0 0 1 39.4 38 L39.7 42.4 A1.4 1.4 0 0 1 37.4 43.6 L31 38.4 H22 A7.4 7.4 0 0 1 14.6 31 V26 A7.4 7.4 0 0 1 22 18.6 Z"/>
    </g>
    <g data-part="bubble">
    <path class="s" d="M11 4 H26.6 A7.6 7.6 0 0 1 34.2 11.6 V17.4 A7.6 7.6 0 0 1 26.6 25 H17.4 L10.8 30.2 A1.4 1.4 0 0 1 8.6 29 L8.8 24.7 A7.6 7.6 0 0 1 3.4 17.4 V11.6 A7.6 7.6 0 0 1 11 4 Z"/>
    <circle class="dot" cx="12" cy="14.4" r="1.8"/>
    <circle class="dot" cx="18.8" cy="14.4" r="1.8"/>
    <circle class="dot" cx="25.6" cy="14.4" r="1.8"/>
    </g>`,
  pen: { 0: [23, 6.7], 1: [20, 6.9] },
  parts: { reply: null, bubble: null },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.14, origin: "15% 100%", sfx: "beep" },
    { verb: "pop", part: "reply", scale: 1.16, origin: "85% 100%", delay: 260, sfx: "add" },
  ],
};
