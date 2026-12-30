// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-left-from-line", label: "Arrow left from line", group: "Basic arrows", story: "Arrow lifts off the bar and flies left", color: "#FFC21F",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M39.1 41.5 Q36.1 41.5 36.1 38.5 L36.1 9.5 Q36.1 6.5 39.1 6.5 L40.6 6.5 Q43.6 6.5 43.6 9.5 L43.6 38.5 Q43.6 41.5 40.6 41.5 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M39.1 41.5 Q36.1 41.5 36.1 38.5 L36.1 9.5 Q36.1 6.5 39.1 6.5 L40.6 6.5 Q43.6 6.5 43.6 9.5 L43.6 38.5 Q43.6 41.5 40.6 41.5 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M6.34 25.84 Q4.5 24 6.34 22.16 L17.66 10.84 Q19.5 9 19.5 11.6 L19.5 15.4 Q19.5 18 22.1 18 L29.4 18 Q32 18 32 20.6 L32 27.4 Q32 30 29.4 30 L22.1 30 Q19.5 30 19.5 32.6 L19.5 36.4 Q19.5 39 17.66 37.16 Z" fill="#c19523" transform="translate(0 1.6)"/>
    <path d="M6.34 25.84 Q4.5 24 6.34 22.16 L17.66 10.84 Q19.5 9 19.5 11.6 L19.5 15.4 Q19.5 18 22.1 18 L29.4 18 Q32 18 32 20.6 L32 27.4 Q32 30 29.4 30 L22.1 30 Q19.5 30 19.5 32.6 L19.5 36.4 Q19.5 39 17.66 37.16 Z" fill="#FFC21F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M39.1 41.5 Q36.1 41.5 36.1 38.5 L36.1 9.5 Q36.1 6.5 39.1 6.5 L40.6 6.5 Q43.6 6.5 43.6 9.5 L43.6 38.5 Q43.6 41.5 40.6 41.5 Z"/>
    <path d="M39.1 41.5 Q36.1 41.5 36.1 38.5 L36.1 9.5 Q36.1 6.5 39.1 6.5 L40.6 6.5 Q43.6 6.5 43.6 9.5 L43.6 38.5 Q43.6 41.5 40.6 41.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M6.34 25.84 Q4.5 24 6.34 22.16 L17.66 10.84 Q19.5 9 19.5 11.6 L19.5 15.4 Q19.5 18 22.1 18 L29.4 18 Q32 18 32 20.6 L32 27.4 Q32 30 29.4 30 L22.1 30 Q19.5 30 19.5 32.6 L19.5 36.4 Q19.5 39 17.66 37.16 Z"/>
    <path d="M6.34 25.84 Q4.5 24 6.34 22.16 L17.66 10.84 Q19.5 9 19.5 11.6 L19.5 15.4 Q19.5 18 22.1 18 L29.4 18 Q32 18 32 20.6 L32 27.4 Q32 30 29.4 30 L22.1 30 Q19.5 30 19.5 32.6 L19.5 36.4 Q19.5 39 17.66 37.16 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M39.1 41.5 Q36.1 41.5 36.1 38.5 L36.1 9.5 Q36.1 6.5 39.1 6.5 L40.6 6.5 Q43.6 6.5 43.6 9.5 L43.6 38.5 Q43.6 41.5 40.6 41.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M6.34 25.84 Q4.5 24 6.34 22.16 L17.66 10.84 Q19.5 9 19.5 11.6 L19.5 15.4 Q19.5 18 22.1 18 L29.4 18 Q32 18 32 20.6 L32 27.4 Q32 30 29.4 30 L22.1 30 Q19.5 30 19.5 32.6 L19.5 36.4 Q19.5 39 17.66 37.16 Z"/>
    </g>`,
  pen: { 0: "M39.85 40.2 L39.85 7.8", 1: "M6.92 24 L30.7 24 M16.08 13.28 L6.92 24 L16.08 34.72" },
  parts: { bar: null, arrow: null },
  motion: [
    { verb: "press", part: "bar", depth: 1.4, sfx: "depart" },
    { verb: "slide", part: "arrow", by: [-3, 0], hold: 160, material: "whoosh", delay: 80, sfx: "none" },
  ],
};
