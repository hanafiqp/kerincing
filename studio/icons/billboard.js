// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "billboard", label: "Billboard", group: "Street", story: "Big news up there", color: "#8B5CF6", accent: "#7C8DB5",
  body: "metal", size: 4,
  glass: { front: ["board"], back: ["posts"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="posts">
    <path class="sh" d="M11.5 30 A2.5 2.5 0 0 1 16.5 30 L16.5 44 A2.5 2.5 0 0 1 11.5 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11.5 30 A2.5 2.5 0 0 1 16.5 30 L16.5 44 A2.5 2.5 0 0 1 11.5 44 Z" fill="#7C8DB5"/>
    <path class="sh" d="M31.5 30 A2.5 2.5 0 0 1 36.5 30 L36.5 44 A2.5 2.5 0 0 1 31.5 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M31.5 30 A2.5 2.5 0 0 1 36.5 30 L36.5 44 A2.5 2.5 0 0 1 31.5 44 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="board">
    <path class="sh" d="M6.8 5 H41.2 A3.4 3.4 0 0 1 44.6 8.4 V28.6 A3.4 3.4 0 0 1 41.2 32 H6.8 A3.4 3.4 0 0 1 3.4 28.6 V8.4 A3.4 3.4 0 0 1 6.8 5 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M6.8 5 H41.2 A3.4 3.4 0 0 1 44.6 8.4 V28.6 A3.4 3.4 0 0 1 41.2 32 H6.8 A3.4 3.4 0 0 1 3.4 28.6 V8.4 A3.4 3.4 0 0 1 6.8 5 Z" fill="#8B5CF6"/>
    <path d="M25 14 L38 14 M25 22 L34 22" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14 12 L15.88 15.81 L20.09 16.42 L17.04 19.39 L17.76 23.58 L14 21.6 L10.24 23.58 L10.96 19.39 L7.91 16.42 L12.12 15.81 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="posts">
    <path class="gap" d="M11.5 30 A2.5 2.5 0 0 1 16.5 30 L16.5 44 A2.5 2.5 0 0 1 11.5 44 Z"/>
    <path d="M11.5 30 A2.5 2.5 0 0 1 16.5 30 L16.5 44 A2.5 2.5 0 0 1 11.5 44 Z"/>
    <path class="gap" d="M31.5 30 A2.5 2.5 0 0 1 36.5 30 L36.5 44 A2.5 2.5 0 0 1 31.5 44 Z"/>
    <path d="M31.5 30 A2.5 2.5 0 0 1 36.5 30 L36.5 44 A2.5 2.5 0 0 1 31.5 44 Z"/>
    </g>
    <g data-part="board">
    <path class="gap" d="M6.8 5 H41.2 A3.4 3.4 0 0 1 44.6 8.4 V28.6 A3.4 3.4 0 0 1 41.2 32 H6.8 A3.4 3.4 0 0 1 3.4 28.6 V8.4 A3.4 3.4 0 0 1 6.8 5 Z"/>
    <path d="M6.8 5 H41.2 A3.4 3.4 0 0 1 44.6 8.4 V28.6 A3.4 3.4 0 0 1 41.2 32 H6.8 A3.4 3.4 0 0 1 3.4 28.6 V8.4 A3.4 3.4 0 0 1 6.8 5 Z"/>
    <path class="ko" d="M25 14.14 Q25 15.84 26.7 15.84 L36.3 15.84 Q38 15.84 38 14.14 L38 13.86 Q38 12.16 36.3 12.16 L26.7 12.16 Q25 12.16 25 13.86 Z"/>
    <path class="ko" d="M25 22.14 Q25 23.84 26.7 23.84 L32.3 23.84 Q34 23.84 34 22.14 L34 21.86 Q34 20.16 32.3 20.16 L26.7 20.16 Q25 20.16 25 21.86 Z"/>
    <path class="ko" d="M14 12 L15.88 15.81 L20.09 16.42 L17.04 19.39 L17.76 23.58 L14 21.6 L10.24 23.58 L10.96 19.39 L7.91 16.42 L12.12 15.81 Z"/>
    </g>`,
  line: `
    <g data-part="posts">
    <path class="s ac" d="M11.5 30 A2.5 2.5 0 0 1 16.5 30 L16.5 44 A2.5 2.5 0 0 1 11.5 44 Z"/>
    <path class="s ac" d="M31.5 30 A2.5 2.5 0 0 1 36.5 30 L36.5 44 A2.5 2.5 0 0 1 31.5 44 Z"/>
    </g>
    <g data-part="board">
    <path class="s" d="M6.8 5 H41.2 A3.4 3.4 0 0 1 44.6 8.4 V28.6 A3.4 3.4 0 0 1 41.2 32 H6.8 A3.4 3.4 0 0 1 3.4 28.6 V8.4 A3.4 3.4 0 0 1 6.8 5 Z"/>
    <path d="M25 14 L38 14 M25 22 L34 22"/>
    <path class="s lt" d="M14 12 L15.88 15.81 L20.09 16.42 L17.04 19.39 L17.76 23.58 L14 21.6 L10.24 23.58 L10.96 19.39 L7.91 16.42 L12.12 15.81 Z"/>
    </g>`,
  pen: { 0: "M14 29 L14 45", 1: "M34 29 L34 45", 2: [41.6, 7.4] },
  parts: { posts: null, board: null },
  motion: [
    { verb: "press", part: "board", depth: 2, sfx: "boot" },
  ],
};
