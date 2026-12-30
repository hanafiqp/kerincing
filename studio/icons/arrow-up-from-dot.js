// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-from-dot", label: "Arrow up from dot", group: "Basic arrows", story: "Arrow shoots up from the dot", color: "#3CCB6C",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["dot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dot">
    <path class="sh" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M26.2 31 Q29.2 31 29.2 28 L29.2 17.6 Q29.2 17 29.8 17 L34.6 17 Q37 17 35.3 15.3 L25.7 5.7 Q24 4 22.3 5.7 L12.7 15.3 Q11 17 13.4 17 L18.2 17 Q18.8 17 18.8 17.6 L18.8 28 Q18.8 31 21.8 31 Z" fill="#319b5c" transform="translate(0 1.6)"/>
    <path d="M26.2 31 Q29.2 31 29.2 28 L29.2 17.6 Q29.2 17 29.8 17 L34.6 17 Q37 17 35.3 15.3 L25.7 5.7 Q24 4 22.3 5.7 L12.7 15.3 Q11 17 13.4 17 L18.2 17 Q18.8 17 18.8 17.6 L18.8 28 Q18.8 31 21.8 31 Z" fill="#3CCB6C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dot">
    <path class="gap" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/>
    <path d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M26.2 31 Q29.2 31 29.2 28 L29.2 17.6 Q29.2 17 29.8 17 L34.6 17 Q37 17 35.3 15.3 L25.7 5.7 Q24 4 22.3 5.7 L12.7 15.3 Q11 17 13.4 17 L18.2 17 Q18.8 17 18.8 17.6 L18.8 28 Q18.8 31 21.8 31 Z"/>
    <path d="M26.2 31 Q29.2 31 29.2 28 L29.2 17.6 Q29.2 17 29.8 17 L34.6 17 Q37 17 35.3 15.3 L25.7 5.7 Q24 4 22.3 5.7 L12.7 15.3 Q11 17 13.4 17 L18.2 17 Q18.8 17 18.8 17.6 L18.8 28 Q18.8 31 21.8 31 Z"/>
    </g>`,
  line: `
    <g data-part="dot">
    <path class="s" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M26.2 31 Q29.2 31 29.2 28 L29.2 17.6 Q29.2 17 29.8 17 L34.6 17 Q37 17 35.3 15.3 L25.7 5.7 Q24 4 22.3 5.7 L12.7 15.3 Q11 17 13.4 17 L18.2 17 Q18.8 17 18.8 17.6 L18.8 28 Q18.8 31 21.8 31 Z"/>
    </g>`,
  pen: { 1: "M24 31 L24 5.6 M36.48 18.08 L24 5.6 L11.52 18.08" },
  parts: { dot: null, arrow: null },
  motion: [
    { verb: "pop", part: "dot", scale: 1.25, tone: "pop", sfx: "depart" },
    { verb: "slide", part: "arrow", by: [0, -3], hold: 140, sfx: "none", delay: 120 },
  ],
};
