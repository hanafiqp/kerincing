// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-from-line", label: "Arrow down from line", group: "Basic arrows", story: "Arrow lifts off the bar and flies down", color: "#FF8A3D",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M41.5 8.9 Q41.5 11.9 38.5 11.9 L9.5 11.9 Q6.5 11.9 6.5 8.9 L6.5 7.4 Q6.5 4.4 9.5 4.4 L38.5 4.4 Q41.5 4.4 41.5 7.4 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M41.5 8.9 Q41.5 11.9 38.5 11.9 L9.5 11.9 Q6.5 11.9 6.5 8.9 L6.5 7.4 Q6.5 4.4 9.5 4.4 L38.5 4.4 Q41.5 4.4 41.5 7.4 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M25.84 41.66 Q24 43.5 22.16 41.66 L10.84 30.34 Q9 28.5 11.6 28.5 L15.4 28.5 Q18 28.5 18 25.9 L18 18.6 Q18 16 20.6 16 L27.4 16 Q30 16 30 18.6 L30 25.9 Q30 28.5 32.6 28.5 L36.4 28.5 Q39 28.5 37.16 30.34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M25.84 41.66 Q24 43.5 22.16 41.66 L10.84 30.34 Q9 28.5 11.6 28.5 L15.4 28.5 Q18 28.5 18 25.9 L18 18.6 Q18 16 20.6 16 L27.4 16 Q30 16 30 18.6 L30 25.9 Q30 28.5 32.6 28.5 L36.4 28.5 Q39 28.5 37.16 30.34 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M41.5 8.9 Q41.5 11.9 38.5 11.9 L9.5 11.9 Q6.5 11.9 6.5 8.9 L6.5 7.4 Q6.5 4.4 9.5 4.4 L38.5 4.4 Q41.5 4.4 41.5 7.4 Z"/>
    <path d="M41.5 8.9 Q41.5 11.9 38.5 11.9 L9.5 11.9 Q6.5 11.9 6.5 8.9 L6.5 7.4 Q6.5 4.4 9.5 4.4 L38.5 4.4 Q41.5 4.4 41.5 7.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M25.84 41.66 Q24 43.5 22.16 41.66 L10.84 30.34 Q9 28.5 11.6 28.5 L15.4 28.5 Q18 28.5 18 25.9 L18 18.6 Q18 16 20.6 16 L27.4 16 Q30 16 30 18.6 L30 25.9 Q30 28.5 32.6 28.5 L36.4 28.5 Q39 28.5 37.16 30.34 Z"/>
    <path d="M25.84 41.66 Q24 43.5 22.16 41.66 L10.84 30.34 Q9 28.5 11.6 28.5 L15.4 28.5 Q18 28.5 18 25.9 L18 18.6 Q18 16 20.6 16 L27.4 16 Q30 16 30 18.6 L30 25.9 Q30 28.5 32.6 28.5 L36.4 28.5 Q39 28.5 37.16 30.34 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M41.5 8.9 Q41.5 11.9 38.5 11.9 L9.5 11.9 Q6.5 11.9 6.5 8.9 L6.5 7.4 Q6.5 4.4 9.5 4.4 L38.5 4.4 Q41.5 4.4 41.5 7.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M25.84 41.66 Q24 43.5 22.16 41.66 L10.84 30.34 Q9 28.5 11.6 28.5 L15.4 28.5 Q18 28.5 18 25.9 L18 18.6 Q18 16 20.6 16 L27.4 16 Q30 16 30 18.6 L30 25.9 Q30 28.5 32.6 28.5 L36.4 28.5 Q39 28.5 37.16 30.34 Z"/>
    </g>`,
  pen: { 0: "M40.2 8.15 L7.8 8.15", 1: "M24 41.08 L24 17.3 M13.28 31.92 L24 41.08 L34.72 31.92" },
  parts: { bar: null, arrow: null },
  motion: [
    { verb: "press", part: "bar", depth: 1.4, sfx: "depart" },
    { verb: "slide", part: "arrow", by: [0, 3], hold: 160, material: "whoosh", delay: 80, sfx: "none" },
  ],
};
