// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-user", label: "Message circle user", group: "Round messages", story: "Bubble pops, face nods", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M13.92 33.4 V31.82 A7.56 7.56 0 0 1 21.48 24.89 H26.52 A7.56 7.56 0 0 1 34.08 31.82 V33.4 Z" fill="#cceff2"/>
    <g data-part="face">
    <path d="M18.8 17.64 A5.2 5.2 0 1 0 29.2 17.64 A5.2 5.2 0 1 0 18.8 17.64 Z" fill="#cceff2"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.92 33.4 V31.82 A7.56 7.56 0 0 1 21.48 24.89 H26.52 A7.56 7.56 0 0 1 34.08 31.82 V33.4 Z"/>
    <g data-part="face">
    <path class="ko" d="M18.8 17.64 A5.2 5.2 0 1 0 29.2 17.64 A5.2 5.2 0 1 0 18.8 17.64 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M13.92 33.4 V31.82 A7.56 7.56 0 0 1 21.48 24.89 H26.52 A7.56 7.56 0 0 1 34.08 31.82 V33.4 Z"/>
    <g data-part="face">
    <path class="s lt" d="M18.8 17.64 A5.2 5.2 0 1 0 29.2 17.64 A5.2 5.2 0 1 0 18.8 17.64 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1", face: "mark" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "ring", part: "face", pivot: [24, 23], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
