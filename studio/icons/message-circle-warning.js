// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-warning", label: "Message circle warning", group: "Round messages", story: "Bubble pops, warning wobbles", color: "#8B6CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#6b55c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M22.25 14.43 A1.75 1.75 0 0 1 25.75 14.43 L25.75 24.43 A1.75 1.75 0 0 1 22.25 24.43 Z" fill="#e5dfff"/>
    <path d="M21.97 31.16 A2.03 2.03 0 1 0 26.03 31.16 A2.03 2.03 0 1 0 21.97 31.16 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 14.43 A1.75 1.75 0 0 1 25.75 14.43 L25.75 24.43 A1.75 1.75 0 0 1 22.25 24.43 Z"/>
    <path class="ko" d="M21.97 31.16 A2.03 2.03 0 1 0 26.03 31.16 A2.03 2.03 0 1 0 21.97 31.16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M24 14.43 L24 24.43"/>
    <circle class="dot" cx="24" cy="31.16" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [24, 33.2], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
