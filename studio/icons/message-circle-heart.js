// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-heart", label: "Message circle heart", group: "Round messages", story: "Bubble pops, heart beats", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M24 33.96 C18.02 29.74 11.68 24.81 11.68 19.18 C11.68 11.78 20.83 10.38 24 17.06 C27.17 10.38 36.32 11.78 36.32 19.18 C36.32 24.81 29.98 29.74 24 33.96 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 33.96 C18.02 29.74 11.68 24.81 11.68 19.18 C11.68 11.78 20.83 10.38 24 17.06 C27.17 10.38 36.32 11.78 36.32 19.18 C36.32 24.81 29.98 29.74 24 33.96 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 33.96 C18.02 29.74 11.68 24.81 11.68 19.18 C11.68 11.78 20.83 10.38 24 17.06 C27.17 10.38 36.32 11.78 36.32 19.18 C36.32 24.81 29.98 29.74 24 33.96 Z"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "heartbeat" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150, sfx: "none" },
  ],
};
