// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-right-to-line", label: "Arrow right to line", group: "Basic arrows", story: "Arrow flies right and bumps the bar", color: "#2F9BFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M40.5 6.5 Q43.5 6.5 43.5 9.5 L43.5 38.5 Q43.5 41.5 40.5 41.5 L39 41.5 Q36 41.5 36 38.5 L36 9.5 Q36 6.5 39 6.5 Z" fill="#14958f" transform="translate(0 1.6)"/>
    <path d="M40.5 6.5 Q43.5 6.5 43.5 9.5 L43.5 38.5 Q43.5 41.5 40.5 41.5 L39 41.5 Q36 41.5 36 38.5 L36 9.5 Q36 6.5 39 6.5 Z" fill="#16C2B0"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M30.16 22.16 Q32 24 30.16 25.84 L18.84 37.16 Q17 39 17 36.4 L17 32.6 Q17 30 14.4 30 L7.1 30 Q4.5 30 4.5 27.4 L4.5 20.6 Q4.5 18 7.1 18 L14.4 18 Q17 18 17 15.4 L17 11.6 Q17 9 18.84 10.84 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M30.16 22.16 Q32 24 30.16 25.84 L18.84 37.16 Q17 39 17 36.4 L17 32.6 Q17 30 14.4 30 L7.1 30 Q4.5 30 4.5 27.4 L4.5 20.6 Q4.5 18 7.1 18 L14.4 18 Q17 18 17 15.4 L17 11.6 Q17 9 18.84 10.84 Z" fill="#2F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M40.5 6.5 Q43.5 6.5 43.5 9.5 L43.5 38.5 Q43.5 41.5 40.5 41.5 L39 41.5 Q36 41.5 36 38.5 L36 9.5 Q36 6.5 39 6.5 Z"/>
    <path d="M40.5 6.5 Q43.5 6.5 43.5 9.5 L43.5 38.5 Q43.5 41.5 40.5 41.5 L39 41.5 Q36 41.5 36 38.5 L36 9.5 Q36 6.5 39 6.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M30.16 22.16 Q32 24 30.16 25.84 L18.84 37.16 Q17 39 17 36.4 L17 32.6 Q17 30 14.4 30 L7.1 30 Q4.5 30 4.5 27.4 L4.5 20.6 Q4.5 18 7.1 18 L14.4 18 Q17 18 17 15.4 L17 11.6 Q17 9 18.84 10.84 Z"/>
    <path d="M30.16 22.16 Q32 24 30.16 25.84 L18.84 37.16 Q17 39 17 36.4 L17 32.6 Q17 30 14.4 30 L7.1 30 Q4.5 30 4.5 27.4 L4.5 20.6 Q4.5 18 7.1 18 L14.4 18 Q17 18 17 15.4 L17 11.6 Q17 9 18.84 10.84 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M40.5 6.5 Q43.5 6.5 43.5 9.5 L43.5 38.5 Q43.5 41.5 40.5 41.5 L39 41.5 Q36 41.5 36 38.5 L36 9.5 Q36 6.5 39 6.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M30.16 22.16 Q32 24 30.16 25.84 L18.84 37.16 Q17 39 17 36.4 L17 32.6 Q17 30 14.4 30 L7.1 30 Q4.5 30 4.5 27.4 L4.5 20.6 Q4.5 18 7.1 18 L14.4 18 Q17 18 17 15.4 L17 11.6 Q17 9 18.84 10.84 Z"/>
    </g>`,
  pen: { 0: "M39.75 7.8 L39.75 40.2", 1: "M29.58 24 L5.8 24 M20.42 34.72 L29.58 24 L20.42 13.28" },
  parts: { bar: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [3, 0], hold: 140, material: "whoosh", sfx: "arrive" },
    { verb: "slide", part: "bar", by: [2, 0], hold: 60, material: "switch", delay: 220, sfx: "none" },
  ],
};
