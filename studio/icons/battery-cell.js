// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-cell", label: "Battery cell", group: "Science", story: "Current hums", color: "#2FC274", accent: "#8FA0BF",
  body: "metal", size: 0.5,
  glass: { front: ["cell"], back: ["tip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tip">
    <path class="sh" d="M21 2.6 H27 A2.4 2.4 0 0 1 29.4 5 V8.2 A2.4 2.4 0 0 1 27 10.6 H21 A2.4 2.4 0 0 1 18.6 8.2 V5 A2.4 2.4 0 0 1 21 2.6 Z" fill="#6e7c9a" transform="translate(0 1.6)"/>
    <path d="M21 2.6 H27 A2.4 2.4 0 0 1 29.4 5 V8.2 A2.4 2.4 0 0 1 27 10.6 H21 A2.4 2.4 0 0 1 18.6 8.2 V5 A2.4 2.4 0 0 1 21 2.6 Z" fill="#8FA0BF"/>
    </g>
    <g data-part="cell">
    <path class="sh" d="M15.6 7.6 H32.4 A5 5 0 0 1 37.4 12.6 V39.6 A5 5 0 0 1 32.4 44.6 H15.6 A5 5 0 0 1 10.6 39.6 V12.6 A5 5 0 0 1 15.6 7.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15.6 7.6 H32.4 A5 5 0 0 1 37.4 12.6 V39.6 A5 5 0 0 1 32.4 44.6 H15.6 A5 5 0 0 1 10.6 39.6 V12.6 A5 5 0 0 1 15.6 7.6 Z" fill="#2FC274"/>
    <path d="M24 14.4 L24 22.4 M20 18.4 L28 18.4 M20 36 L28 36" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tip">
    <path class="gap" d="M21 2.6 H27 A2.4 2.4 0 0 1 29.4 5 V8.2 A2.4 2.4 0 0 1 27 10.6 H21 A2.4 2.4 0 0 1 18.6 8.2 V5 A2.4 2.4 0 0 1 21 2.6 Z"/>
    <path d="M21 2.6 H27 A2.4 2.4 0 0 1 29.4 5 V8.2 A2.4 2.4 0 0 1 27 10.6 H21 A2.4 2.4 0 0 1 18.6 8.2 V5 A2.4 2.4 0 0 1 21 2.6 Z"/>
    </g>
    <g data-part="cell">
    <path class="gap" d="M15.6 7.6 H32.4 A5 5 0 0 1 37.4 12.6 V39.6 A5 5 0 0 1 32.4 44.6 H15.6 A5 5 0 0 1 10.6 39.6 V12.6 A5 5 0 0 1 15.6 7.6 Z"/>
    <path d="M15.6 7.6 H32.4 A5 5 0 0 1 37.4 12.6 V39.6 A5 5 0 0 1 32.4 44.6 H15.6 A5 5 0 0 1 10.6 39.6 V12.6 A5 5 0 0 1 15.6 7.6 Z"/>
    <path class="ko" d="M23.88 14.4 Q22.38 14.4 22.38 15.9 L22.38 20.9 Q22.38 22.4 23.88 22.4 L24.12 22.4 Q25.62 22.4 25.62 20.9 L25.62 15.9 Q25.62 14.4 24.12 14.4 Z"/>
    <path class="ko" d="M20 18.52 Q20 20.02 21.5 20.02 L26.5 20.02 Q28 20.02 28 18.52 L28 18.28 Q28 16.78 26.5 16.78 L21.5 16.78 Q20 16.78 20 18.28 Z"/>
    <path class="ko" d="M20 36.12 Q20 37.62 21.5 37.62 L26.5 37.62 Q28 37.62 28 36.12 L28 35.88 Q28 34.38 26.5 34.38 L21.5 34.38 Q20 34.38 20 35.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tip">
    <path class="s ac" d="M21 2.6 H27 A2.4 2.4 0 0 1 29.4 5 V8.2 A2.4 2.4 0 0 1 27 10.6 H21 A2.4 2.4 0 0 1 18.6 8.2 V5 A2.4 2.4 0 0 1 21 2.6 Z"/>
    </g>
    <g data-part="cell">
    <path class="s" d="M15.6 7.6 H32.4 A5 5 0 0 1 37.4 12.6 V39.6 A5 5 0 0 1 32.4 44.6 H15.6 A5 5 0 0 1 10.6 39.6 V12.6 A5 5 0 0 1 15.6 7.6 Z"/>
    <path d="M24 14.4 L24 22.4 M20 18.4 L28 18.4 M20 36 L28 36"/>
    </g>
    </g>`,
  pen: { 1: [26, 7.4] },
  parts: { all: null, tip: "all", cell: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "hum" },
  ],
};
