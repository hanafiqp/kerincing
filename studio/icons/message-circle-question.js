// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-question", label: "Message circle question", group: "Round messages", story: "Bubble pops, question tilts", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M23.19 23.37 A1.75 1.75 0 0 1 26.44 24.67 L25.62 26.71 A1.75 1.75 0 0 1 22.38 25.41 Z" fill="#cceff2"/>
    <path d="M17.25 17.93 A6.85 6.85 0 1 1 26.34 25.56 L25.15 22.27 A3.35 3.35 0 1 0 20.7 18.54 Z" fill="#cceff2"/>
    <path d="M21.97 31.77 A2.03 2.03 0 1 0 26.03 31.77 A2.03 2.03 0 1 0 21.97 31.77 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.19 23.37 A1.75 1.75 0 0 1 26.44 24.67 L25.62 26.71 A1.75 1.75 0 0 1 22.38 25.41 Z"/>
    <path class="ko" d="M17.25 17.93 A6.85 6.85 0 1 1 26.34 25.56 L25.15 22.27 A3.35 3.35 0 1 0 20.7 18.54 Z"/>
    <path class="ko" d="M21.97 31.77 A2.03 2.03 0 1 0 26.03 31.77 A2.03 2.03 0 1 0 21.97 31.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M18.98 18.24 A5.1 5.1 0 1 1 25.74 23.92 L24 26.06"/>
    <circle class="dot" cx="24" cy="31.77" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [24, 31.16], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
