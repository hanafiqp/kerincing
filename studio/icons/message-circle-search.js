// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-search", label: "Message circle search", group: "Round messages", story: "Bubble pops, lens looks round", color: "#FF6FA5",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M27.53 29.21 A1.9 1.9 0 0 1 30.21 26.53 L35.9 32.22 A1.9 1.9 0 0 1 33.22 34.9 Z" fill="#ffdfeb"/>
    <path d="M13.76 21.08 A8.32 8.32 0 1 0 30.4 21.08 A8.32 8.32 0 1 0 13.76 21.08 Z" fill="#ffdfeb"/>
    <path d="M17.25 21.08 A4.83 4.83 0 1 0 26.91 21.08 A4.83 4.83 0 1 0 17.25 21.08 Z" fill="#FF6FA5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.53 29.21 A1.9 1.9 0 0 1 30.21 26.53 L35.9 32.22 A1.9 1.9 0 0 1 33.22 34.9 Z"/>
    <path class="ko" d="M13.76 21.08 A8.32 8.32 0 1 0 30.4 21.08 A8.32 8.32 0 1 0 13.76 21.08 Z"/>
    <path d="M17.5 21.08 A4.58 4.58 0 1 0 26.66 21.08 A4.58 4.58 0 1 0 17.5 21.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M28.07 27.07 L34.56 33.56"/>
    <circle class="s lt" cx="22.08" cy="21.08" r="8.32"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
