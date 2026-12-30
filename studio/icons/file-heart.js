// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-heart", label: "File heart", group: "File actions", story: "Page lifts, heart beats", color: "#4D8BF5", accent: "#FF5C93",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M34.8 42.8 C30.38 39.68 25.7 36.04 25.7 31.88 C25.7 26.42 32.46 25.38 34.8 30.32 C37.14 25.38 43.9 26.42 43.9 31.88 C43.9 36.04 39.22 39.68 34.8 42.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M34.8 42.8 C30.38 39.68 25.7 36.04 25.7 31.88 C25.7 26.42 32.46 25.38 34.8 30.32 C37.14 25.38 43.9 26.42 43.9 31.88 C43.9 36.04 39.22 39.68 34.8 42.8 Z" fill="#FF5C93"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M34.8 42.8 C30.38 39.68 25.7 36.04 25.7 31.88 C25.7 26.42 32.46 25.38 34.8 30.32 C37.14 25.38 43.9 26.42 43.9 31.88 C43.9 36.04 39.22 39.68 34.8 42.8 Z"/>
    <path d="M34.8 42.8 C30.38 39.68 25.7 36.04 25.7 31.88 C25.7 26.42 32.46 25.38 34.8 30.32 C37.14 25.38 43.9 26.42 43.9 31.88 C43.9 36.04 39.22 39.68 34.8 42.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="s ac" d="M34.8 42.8 C30.38 39.68 25.7 36.04 25.7 31.88 C25.7 26.42 32.46 25.38 34.8 30.32 C37.14 25.38 43.9 26.42 43.9 31.88 C43.9 36.04 39.22 39.68 34.8 42.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
