// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-blocked", label: "Arrow blocked", group: "Arrow ways", story: "Runs into the wall", color: "#FF5263", accent: "#5B6CFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["wall"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wall">
    <path class="sh" d="M40.4 4 H41.4 A3 3 0 0 1 44.4 7 V41 A3 3 0 0 1 41.4 44 H40.4 A3 3 0 0 1 37.4 41 V7 A3 3 0 0 1 40.4 4 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M40.4 4 H41.4 A3 3 0 0 1 44.4 7 V41 A3 3 0 0 1 41.4 44 H40.4 A3 3 0 0 1 37.4 41 V7 A3 3 0 0 1 40.4 4 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M3.6 25.5 Q3.6 28.5 6.6 28.5 L18.4 28.5 Q19 28.5 19 29.1 L19 34.6 Q19 37 20.7 35.3 L30.3 25.7 Q32 24 30.3 22.3 L20.7 12.7 Q19 11 19 13.4 L19 18.9 Q19 19.5 18.4 19.5 L6.6 19.5 Q3.6 19.5 3.6 22.5 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 25.5 Q3.6 28.5 6.6 28.5 L18.4 28.5 Q19 28.5 19 29.1 L19 34.6 Q19 37 20.7 35.3 L30.3 25.7 Q32 24 30.3 22.3 L20.7 12.7 Q19 11 19 13.4 L19 18.9 Q19 19.5 18.4 19.5 L6.6 19.5 Q3.6 19.5 3.6 22.5 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wall">
    <path class="gap" d="M40.4 4 H41.4 A3 3 0 0 1 44.4 7 V41 A3 3 0 0 1 41.4 44 H40.4 A3 3 0 0 1 37.4 41 V7 A3 3 0 0 1 40.4 4 Z"/>
    <path d="M40.4 4 H41.4 A3 3 0 0 1 44.4 7 V41 A3 3 0 0 1 41.4 44 H40.4 A3 3 0 0 1 37.4 41 V7 A3 3 0 0 1 40.4 4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M3.6 25.5 Q3.6 28.5 6.6 28.5 L18.4 28.5 Q19 28.5 19 29.1 L19 34.6 Q19 37 20.7 35.3 L30.3 25.7 Q32 24 30.3 22.3 L20.7 12.7 Q19 11 19 13.4 L19 18.9 Q19 19.5 18.4 19.5 L6.6 19.5 Q3.6 19.5 3.6 22.5 Z"/>
    <path d="M3.6 25.5 Q3.6 28.5 6.6 28.5 L18.4 28.5 Q19 28.5 19 29.1 L19 34.6 Q19 37 20.7 35.3 L30.3 25.7 Q32 24 30.3 22.3 L20.7 12.7 Q19 11 19 13.4 L19 18.9 Q19 19.5 18.4 19.5 L6.6 19.5 Q3.6 19.5 3.6 22.5 Z"/>
    </g>`,
  line: `
    <g data-part="wall">
    <path class="s ac" d="M40.4 4 H41.4 A3 3 0 0 1 44.4 7 V41 A3 3 0 0 1 41.4 44 H40.4 A3 3 0 0 1 37.4 41 V7 A3 3 0 0 1 40.4 4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M3.6 25.5 Q3.6 28.5 6.6 28.5 L18.4 28.5 Q19 28.5 19 29.1 L19 34.6 Q19 37 20.7 35.3 L30.3 25.7 Q32 24 30.3 22.3 L20.7 12.7 Q19 11 19 13.4 L19 18.9 Q19 19.5 18.4 19.5 L6.6 19.5 Q3.6 19.5 3.6 22.5 Z"/>
    </g>`,
  pen: { 0: "M40.9 5.3 L40.9 42.7", 1: "M3.6 24 L30.4 24 M17.92 36.48 L30.4 24 L17.92 11.52" },
  parts: { wall: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [3, 0], hold: 40, sfx: "halt" },
  ],
};
