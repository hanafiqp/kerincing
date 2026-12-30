// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-left-to-line", label: "Arrow left to line", group: "Basic arrows", story: "Arrow flies left and bumps the bar", color: "#FFC21F",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M7.5 41.5 Q4.5 41.5 4.5 38.5 L4.5 9.5 Q4.5 6.5 7.5 6.5 L9 6.5 Q12 6.5 12 9.5 L12 38.5 Q12 41.5 9 41.5 Z" fill="#14958f" transform="translate(0 1.6)"/>
    <path d="M7.5 41.5 Q4.5 41.5 4.5 38.5 L4.5 9.5 Q4.5 6.5 7.5 6.5 L9 6.5 Q12 6.5 12 9.5 L12 38.5 Q12 41.5 9 41.5 Z" fill="#16C2B0"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M17.84 25.84 Q16 24 17.84 22.16 L29.16 10.84 Q31 9 31 11.6 L31 15.4 Q31 18 33.6 18 L40.9 18 Q43.5 18 43.5 20.6 L43.5 27.4 Q43.5 30 40.9 30 L33.6 30 Q31 30 31 32.6 L31 36.4 Q31 39 29.16 37.16 Z" fill="#c19523" transform="translate(0 1.6)"/>
    <path d="M17.84 25.84 Q16 24 17.84 22.16 L29.16 10.84 Q31 9 31 11.6 L31 15.4 Q31 18 33.6 18 L40.9 18 Q43.5 18 43.5 20.6 L43.5 27.4 Q43.5 30 40.9 30 L33.6 30 Q31 30 31 32.6 L31 36.4 Q31 39 29.16 37.16 Z" fill="#FFC21F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M7.5 41.5 Q4.5 41.5 4.5 38.5 L4.5 9.5 Q4.5 6.5 7.5 6.5 L9 6.5 Q12 6.5 12 9.5 L12 38.5 Q12 41.5 9 41.5 Z"/>
    <path d="M7.5 41.5 Q4.5 41.5 4.5 38.5 L4.5 9.5 Q4.5 6.5 7.5 6.5 L9 6.5 Q12 6.5 12 9.5 L12 38.5 Q12 41.5 9 41.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M17.84 25.84 Q16 24 17.84 22.16 L29.16 10.84 Q31 9 31 11.6 L31 15.4 Q31 18 33.6 18 L40.9 18 Q43.5 18 43.5 20.6 L43.5 27.4 Q43.5 30 40.9 30 L33.6 30 Q31 30 31 32.6 L31 36.4 Q31 39 29.16 37.16 Z"/>
    <path d="M17.84 25.84 Q16 24 17.84 22.16 L29.16 10.84 Q31 9 31 11.6 L31 15.4 Q31 18 33.6 18 L40.9 18 Q43.5 18 43.5 20.6 L43.5 27.4 Q43.5 30 40.9 30 L33.6 30 Q31 30 31 32.6 L31 36.4 Q31 39 29.16 37.16 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M7.5 41.5 Q4.5 41.5 4.5 38.5 L4.5 9.5 Q4.5 6.5 7.5 6.5 L9 6.5 Q12 6.5 12 9.5 L12 38.5 Q12 41.5 9 41.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M17.84 25.84 Q16 24 17.84 22.16 L29.16 10.84 Q31 9 31 11.6 L31 15.4 Q31 18 33.6 18 L40.9 18 Q43.5 18 43.5 20.6 L43.5 27.4 Q43.5 30 40.9 30 L33.6 30 Q31 30 31 32.6 L31 36.4 Q31 39 29.16 37.16 Z"/>
    </g>`,
  pen: { 0: "M8.25 40.2 L8.25 7.8", 1: "M18.42 24 L42.2 24 M27.58 13.28 L18.42 24 L27.58 34.72" },
  parts: { bar: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [-3, 0], hold: 140, material: "whoosh", sfx: "arrive" },
    { verb: "slide", part: "bar", by: [-2, 0], hold: 60, material: "switch", delay: 220, sfx: "none" },
  ],
};
