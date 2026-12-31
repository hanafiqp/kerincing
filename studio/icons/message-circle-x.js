// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-x", label: "Message circle x", group: "Round messages", story: "Bubble pops, x shakes no", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M16.85 18.32 A1.75 1.75 0 0 1 19.32 15.85 L31.15 27.68 A1.75 1.75 0 0 1 28.68 30.15 Z" fill="#dbe2ff"/>
    <path d="M28.68 15.85 A1.75 1.75 0 0 1 31.15 18.32 L19.32 30.15 A1.75 1.75 0 0 1 16.85 27.68 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.85 18.32 A1.75 1.75 0 0 1 19.32 15.85 L31.15 27.68 A1.75 1.75 0 0 1 28.68 30.15 Z"/>
    <path class="ko" d="M28.68 15.85 A1.75 1.75 0 0 1 31.15 18.32 L19.32 30.15 A1.75 1.75 0 0 1 16.85 27.68 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M18.08 17.08 L29.92 28.92 M29.92 17.08 L18.08 28.92"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [24, 23], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
