// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-clock", label: "Heart clock", group: "Goals & flags", story: "Heart beats, hands tick", color: "#FF4D7D", accent: "#B98CFF",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.8 34.4 A9 9 0 1 0 44.8 34.4 A9 9 0 1 0 26.8 34.4 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.8 34.4 A9 9 0 1 0 44.8 34.4 A9 9 0 1 0 26.8 34.4 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.9 34.4 A1.1 1.1 0 0 1 34.7 34.4 L34.7 29.72 A1.1 1.1 0 0 1 36.9 29.72 Z" fill="#fff"/>
    <path d="M35.29 35.37 A1.1 1.1 0 0 1 36.31 33.43 L39.73 35.23 A1.1 1.1 0 0 1 38.71 37.17 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.8 34.4 A9 9 0 1 0 44.8 34.4 A9 9 0 1 0 26.8 34.4 Z"/>
    <path d="M26.8 34.4 A9 9 0 1 0 44.8 34.4 A9 9 0 1 0 26.8 34.4 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.1 34.4 A1.3 1.3 0 0 1 34.5 34.4 L34.5 29.72 A1.3 1.3 0 0 1 37.1 29.72 Z"/>
    <path class="ko" d="M35.19 35.55 A1.3 1.3 0 0 1 36.41 33.25 L39.83 35.05 A1.3 1.3 0 0 1 38.61 37.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.4" r="9"/>
    <g data-part="hands">
    <path d="M35.8 29.72 V34.4 L39.22 36.2"/>
    </g>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { heart: null, mark: null, hands: "mark" },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { verb: "spin", part: "hands", pivot: [35.8, 34.4], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
