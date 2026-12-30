// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-right-from-line", label: "Arrow right from line", group: "Basic arrows", story: "Arrow lifts off the bar and flies right", color: "#2F9BFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M8.9 6.5 Q11.9 6.5 11.9 9.5 L11.9 38.5 Q11.9 41.5 8.9 41.5 L7.4 41.5 Q4.4 41.5 4.4 38.5 L4.4 9.5 Q4.4 6.5 7.4 6.5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.9 6.5 Q11.9 6.5 11.9 9.5 L11.9 38.5 Q11.9 41.5 8.9 41.5 L7.4 41.5 Q4.4 41.5 4.4 38.5 L4.4 9.5 Q4.4 6.5 7.4 6.5 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M41.66 22.16 Q43.5 24 41.66 25.84 L30.34 37.16 Q28.5 39 28.5 36.4 L28.5 32.6 Q28.5 30 25.9 30 L18.6 30 Q16 30 16 27.4 L16 20.6 Q16 18 18.6 18 L25.9 18 Q28.5 18 28.5 15.4 L28.5 11.6 Q28.5 9 30.34 10.84 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M41.66 22.16 Q43.5 24 41.66 25.84 L30.34 37.16 Q28.5 39 28.5 36.4 L28.5 32.6 Q28.5 30 25.9 30 L18.6 30 Q16 30 16 27.4 L16 20.6 Q16 18 18.6 18 L25.9 18 Q28.5 18 28.5 15.4 L28.5 11.6 Q28.5 9 30.34 10.84 Z" fill="#2F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M8.9 6.5 Q11.9 6.5 11.9 9.5 L11.9 38.5 Q11.9 41.5 8.9 41.5 L7.4 41.5 Q4.4 41.5 4.4 38.5 L4.4 9.5 Q4.4 6.5 7.4 6.5 Z"/>
    <path d="M8.9 6.5 Q11.9 6.5 11.9 9.5 L11.9 38.5 Q11.9 41.5 8.9 41.5 L7.4 41.5 Q4.4 41.5 4.4 38.5 L4.4 9.5 Q4.4 6.5 7.4 6.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M41.66 22.16 Q43.5 24 41.66 25.84 L30.34 37.16 Q28.5 39 28.5 36.4 L28.5 32.6 Q28.5 30 25.9 30 L18.6 30 Q16 30 16 27.4 L16 20.6 Q16 18 18.6 18 L25.9 18 Q28.5 18 28.5 15.4 L28.5 11.6 Q28.5 9 30.34 10.84 Z"/>
    <path d="M41.66 22.16 Q43.5 24 41.66 25.84 L30.34 37.16 Q28.5 39 28.5 36.4 L28.5 32.6 Q28.5 30 25.9 30 L18.6 30 Q16 30 16 27.4 L16 20.6 Q16 18 18.6 18 L25.9 18 Q28.5 18 28.5 15.4 L28.5 11.6 Q28.5 9 30.34 10.84 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M8.9 6.5 Q11.9 6.5 11.9 9.5 L11.9 38.5 Q11.9 41.5 8.9 41.5 L7.4 41.5 Q4.4 41.5 4.4 38.5 L4.4 9.5 Q4.4 6.5 7.4 6.5 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M41.66 22.16 Q43.5 24 41.66 25.84 L30.34 37.16 Q28.5 39 28.5 36.4 L28.5 32.6 Q28.5 30 25.9 30 L18.6 30 Q16 30 16 27.4 L16 20.6 Q16 18 18.6 18 L25.9 18 Q28.5 18 28.5 15.4 L28.5 11.6 Q28.5 9 30.34 10.84 Z"/>
    </g>`,
  pen: { 0: "M8.15 7.8 L8.15 40.2", 1: "M41.08 24 L17.3 24 M31.92 34.72 L41.08 24 L31.92 13.28" },
  parts: { bar: null, arrow: null },
  motion: [
    { verb: "press", part: "bar", depth: 1.4, sfx: "depart" },
    { verb: "slide", part: "arrow", by: [3, 0], hold: 160, material: "whoosh", delay: 80, sfx: "none" },
  ],
};
