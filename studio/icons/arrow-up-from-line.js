// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-from-line", label: "Arrow up from line", group: "Basic arrows", story: "Arrow lifts off the bar and flies up", color: "#3CCB6C",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M6.5 39.1 Q6.5 36.1 9.5 36.1 L38.5 36.1 Q41.5 36.1 41.5 39.1 L41.5 40.6 Q41.5 43.6 38.5 43.6 L9.5 43.6 Q6.5 43.6 6.5 40.6 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M6.5 39.1 Q6.5 36.1 9.5 36.1 L38.5 36.1 Q41.5 36.1 41.5 39.1 L41.5 40.6 Q41.5 43.6 38.5 43.6 L9.5 43.6 Q6.5 43.6 6.5 40.6 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M22.16 6.34 Q24 4.5 25.84 6.34 L37.16 17.66 Q39 19.5 36.4 19.5 L32.6 19.5 Q30 19.5 30 22.1 L30 29.4 Q30 32 27.4 32 L20.6 32 Q18 32 18 29.4 L18 22.1 Q18 19.5 15.4 19.5 L11.6 19.5 Q9 19.5 10.84 17.66 Z" fill="#319b5c" transform="translate(0 1.6)"/>
    <path d="M22.16 6.34 Q24 4.5 25.84 6.34 L37.16 17.66 Q39 19.5 36.4 19.5 L32.6 19.5 Q30 19.5 30 22.1 L30 29.4 Q30 32 27.4 32 L20.6 32 Q18 32 18 29.4 L18 22.1 Q18 19.5 15.4 19.5 L11.6 19.5 Q9 19.5 10.84 17.66 Z" fill="#3CCB6C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M6.5 39.1 Q6.5 36.1 9.5 36.1 L38.5 36.1 Q41.5 36.1 41.5 39.1 L41.5 40.6 Q41.5 43.6 38.5 43.6 L9.5 43.6 Q6.5 43.6 6.5 40.6 Z"/>
    <path d="M6.5 39.1 Q6.5 36.1 9.5 36.1 L38.5 36.1 Q41.5 36.1 41.5 39.1 L41.5 40.6 Q41.5 43.6 38.5 43.6 L9.5 43.6 Q6.5 43.6 6.5 40.6 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M22.16 6.34 Q24 4.5 25.84 6.34 L37.16 17.66 Q39 19.5 36.4 19.5 L32.6 19.5 Q30 19.5 30 22.1 L30 29.4 Q30 32 27.4 32 L20.6 32 Q18 32 18 29.4 L18 22.1 Q18 19.5 15.4 19.5 L11.6 19.5 Q9 19.5 10.84 17.66 Z"/>
    <path d="M22.16 6.34 Q24 4.5 25.84 6.34 L37.16 17.66 Q39 19.5 36.4 19.5 L32.6 19.5 Q30 19.5 30 22.1 L30 29.4 Q30 32 27.4 32 L20.6 32 Q18 32 18 29.4 L18 22.1 Q18 19.5 15.4 19.5 L11.6 19.5 Q9 19.5 10.84 17.66 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M6.5 39.1 Q6.5 36.1 9.5 36.1 L38.5 36.1 Q41.5 36.1 41.5 39.1 L41.5 40.6 Q41.5 43.6 38.5 43.6 L9.5 43.6 Q6.5 43.6 6.5 40.6 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M22.16 6.34 Q24 4.5 25.84 6.34 L37.16 17.66 Q39 19.5 36.4 19.5 L32.6 19.5 Q30 19.5 30 22.1 L30 29.4 Q30 32 27.4 32 L20.6 32 Q18 32 18 29.4 L18 22.1 Q18 19.5 15.4 19.5 L11.6 19.5 Q9 19.5 10.84 17.66 Z"/>
    </g>`,
  pen: { 0: "M7.8 39.85 L40.2 39.85", 1: "M24 6.92 L24 30.7 M34.72 16.08 L24 6.92 L13.28 16.08" },
  parts: { bar: null, arrow: null },
  motion: [
    { verb: "press", part: "bar", depth: 1.4, sfx: "depart" },
    { verb: "slide", part: "arrow", by: [0, -3], hold: 160, material: "whoosh", delay: 80, sfx: "none" },
  ],
};
