// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-to-dot", label: "Arrow down to dot", group: "Basic arrows", story: "Arrow drops onto the dot", color: "#FF8A3D",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["dot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dot">
    <path class="sh" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z" fill="#2F9BFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M21.8 5 Q18.8 5 18.8 8 L18.8 17.4 Q18.8 18 18.2 18 L13.4 18 Q11 18 12.7 19.7 L22.3 29.3 Q24 31 25.7 29.3 L35.3 19.7 Q37 18 34.6 18 L29.8 18 Q29.2 18 29.2 17.4 L29.2 8 Q29.2 5 26.2 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M21.8 5 Q18.8 5 18.8 8 L18.8 17.4 Q18.8 18 18.2 18 L13.4 18 Q11 18 12.7 19.7 L22.3 29.3 Q24 31 25.7 29.3 L35.3 19.7 Q37 18 34.6 18 L29.8 18 Q29.2 18 29.2 17.4 L29.2 8 Q29.2 5 26.2 5 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dot">
    <path class="gap" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/>
    <path d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M21.8 5 Q18.8 5 18.8 8 L18.8 17.4 Q18.8 18 18.2 18 L13.4 18 Q11 18 12.7 19.7 L22.3 29.3 Q24 31 25.7 29.3 L35.3 19.7 Q37 18 34.6 18 L29.8 18 Q29.2 18 29.2 17.4 L29.2 8 Q29.2 5 26.2 5 Z"/>
    <path d="M21.8 5 Q18.8 5 18.8 8 L18.8 17.4 Q18.8 18 18.2 18 L13.4 18 Q11 18 12.7 19.7 L22.3 29.3 Q24 31 25.7 29.3 L35.3 19.7 Q37 18 34.6 18 L29.8 18 Q29.2 18 29.2 17.4 L29.2 8 Q29.2 5 26.2 5 Z"/>
    </g>`,
  line: `
    <g data-part="dot">
    <path class="s" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M21.8 5 Q18.8 5 18.8 8 L18.8 17.4 Q18.8 18 18.2 18 L13.4 18 Q11 18 12.7 19.7 L22.3 29.3 Q24 31 25.7 29.3 L35.3 19.7 Q37 18 34.6 18 L29.8 18 Q29.2 18 29.2 17.4 L29.2 8 Q29.2 5 26.2 5 Z"/>
    </g>`,
  pen: { 1: "M24 5 L24 29.4 M11.52 16.92 L24 29.4 L36.48 16.92" },
  parts: { dot: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 3.4], hold: 60, sfx: "arrive" },
    { verb: "pop", part: "dot", scale: 1.25, delay: 190, tone: "pop", sfx: "none" },
  ],
};
