// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "basketball-hoop", label: "Basketball hoop", group: "Sports", story: "Nothing but net", color: "#FF8A3D", accent: "#4A90FF",
  body: "metal", size: 2,
  glass: { front: ["rim"], back: ["board", "net"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="board">
    <path class="sh" d="M8.4 4 H39.6 A3.4 3.4 0 0 1 43 7.4 V24.6 A3.4 3.4 0 0 1 39.6 28 H8.4 A3.4 3.4 0 0 1 5 24.6 V7.4 A3.4 3.4 0 0 1 8.4 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.4 4 H39.6 A3.4 3.4 0 0 1 43 7.4 V24.6 A3.4 3.4 0 0 1 39.6 28 H8.4 A3.4 3.4 0 0 1 5 24.6 V7.4 A3.4 3.4 0 0 1 8.4 4 Z" fill="#4A90FF"/>
    <path d="M18 11 H30 A1.6 1.6 0 0 1 31.6 12.6 V20.4 A1.6 1.6 0 0 1 30 22 H18 A1.6 1.6 0 0 1 16.4 20.4 V12.6 A1.6 1.6 0 0 1 18 11 Z" fill="#d7e7ff"/>
    </g>
    <g data-part="rim">
    <path class="sh" d="M13.4 25 H34.6 A2.4 2.4 0 0 1 37 27.4 V27.6 A2.4 2.4 0 0 1 34.6 30 H13.4 A2.4 2.4 0 0 1 11 27.6 V27.4 A2.4 2.4 0 0 1 13.4 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13.4 25 H34.6 A2.4 2.4 0 0 1 37 27.4 V27.6 A2.4 2.4 0 0 1 34.6 30 H13.4 A2.4 2.4 0 0 1 11 27.6 V27.4 A2.4 2.4 0 0 1 13.4 25 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="net">
    <path class="sh" d="M14 30 H34 L30 44 H18 Z" fill="#99a4bd" transform="translate(0 1.6)"/>
    <path d="M14 30 H34 L30 44 H18 Z" fill="#C9D6EE"/>
    <path d="M19 31 L28 43 M29 31 L20 43" fill="none" stroke="#99a4bd" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="board">
    <path class="gap" d="M8.4 4 H39.6 A3.4 3.4 0 0 1 43 7.4 V24.6 A3.4 3.4 0 0 1 39.6 28 H8.4 A3.4 3.4 0 0 1 5 24.6 V7.4 A3.4 3.4 0 0 1 8.4 4 Z"/>
    <path d="M8.4 4 H39.6 A3.4 3.4 0 0 1 43 7.4 V24.6 A3.4 3.4 0 0 1 39.6 28 H8.4 A3.4 3.4 0 0 1 5 24.6 V7.4 A3.4 3.4 0 0 1 8.4 4 Z"/>
    <path class="ko" d="M18 11 H30 A1.6 1.6 0 0 1 31.6 12.6 V20.4 A1.6 1.6 0 0 1 30 22 H18 A1.6 1.6 0 0 1 16.4 20.4 V12.6 A1.6 1.6 0 0 1 18 11 Z"/>
    </g>
    <g data-part="rim">
    <path class="gap" d="M13.4 25 H34.6 A2.4 2.4 0 0 1 37 27.4 V27.6 A2.4 2.4 0 0 1 34.6 30 H13.4 A2.4 2.4 0 0 1 11 27.6 V27.4 A2.4 2.4 0 0 1 13.4 25 Z"/>
    <path d="M13.4 25 H34.6 A2.4 2.4 0 0 1 37 27.4 V27.6 A2.4 2.4 0 0 1 34.6 30 H13.4 A2.4 2.4 0 0 1 11 27.6 V27.4 A2.4 2.4 0 0 1 13.4 25 Z"/>
    </g>
    <g data-part="net">
    <path class="gap" d="M14 30 H34 L30 44 H18 Z"/>
    <path d="M14 30 H34 L30 44 H18 Z"/>
    <path class="ko" d="M18.93 31.05 Q18.05 31.71 18.71 32.59 L26.39 42.83 Q27.05 43.71 27.93 43.05 L28.07 42.95 Q28.95 42.29 28.29 41.41 L20.61 31.17 Q19.95 30.29 19.07 30.95 Z"/>
    <path class="ko" d="M28.93 30.95 Q28.05 30.29 27.39 31.17 L19.71 41.41 Q19.05 42.29 19.93 42.95 L20.07 43.05 Q20.95 43.71 21.61 42.83 L29.29 32.59 Q29.95 31.71 29.07 31.05 Z"/>
    </g>`,
  line: `
    <g data-part="board">
    <path class="s ac" d="M8.4 4 H39.6 A3.4 3.4 0 0 1 43 7.4 V24.6 A3.4 3.4 0 0 1 39.6 28 H8.4 A3.4 3.4 0 0 1 5 24.6 V7.4 A3.4 3.4 0 0 1 8.4 4 Z"/>
    <path class="s lt" d="M18 11 H30 A1.6 1.6 0 0 1 31.6 12.6 V20.4 A1.6 1.6 0 0 1 30 22 H18 A1.6 1.6 0 0 1 16.4 20.4 V12.6 A1.6 1.6 0 0 1 18 11 Z"/>
    </g>
    <g data-part="rim">
    <path class="s" d="M13.4 25 H34.6 A2.4 2.4 0 0 1 37 27.4 V27.6 A2.4 2.4 0 0 1 34.6 30 H13.4 A2.4 2.4 0 0 1 11 27.6 V27.4 A2.4 2.4 0 0 1 13.4 25 Z"/>
    </g>
    <g data-part="net">
    <path class="s ac" d="M14 30 H34 L30 44 H18 Z"/>
    <path d="M19 31 L28 43 M29 31 L20 43"/>
    </g>`,
  pen: { 0: [38, 7.4], 2: "M35.7 27.5 L12.3 27.5" },
  parts: { board: null, rim: null, net: null },
  motion: [
    { verb: "press", part: "net", depth: 2, sfx: "swoosh" },
    { verb: "slide", part: "rim", by: [0, 1.4], hold: 50, sfx: "none" },
  ],
};
