// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "list-play", label: "List play", group: "Text & lists", story: "Plays from the top", color: "#FF8F4A", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["rows"], back: ["front"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rows">
    <path class="sh" d="M22.8 7 H41.2 A2.8 2.8 0 0 1 44 9.8 V10.6 A2.8 2.8 0 0 1 41.2 13.4 H22.8 A2.8 2.8 0 0 1 20 10.6 V9.8 A2.8 2.8 0 0 1 22.8 7 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M22.8 7 H41.2 A2.8 2.8 0 0 1 44 9.8 V10.6 A2.8 2.8 0 0 1 41.2 13.4 H22.8 A2.8 2.8 0 0 1 20 10.6 V9.8 A2.8 2.8 0 0 1 22.8 7 Z" fill="#FF8F4A"/>
    <path class="sh" d="M22.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H22.8 A2.8 2.8 0 0 1 20 24.4 V23.6 A2.8 2.8 0 0 1 22.8 20.8 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M22.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H22.8 A2.8 2.8 0 0 1 20 24.4 V23.6 A2.8 2.8 0 0 1 22.8 20.8 Z" fill="#FF8F4A"/>
    <path class="sh" d="M22.8 34.6 H34 A2.8 2.8 0 0 1 36.8 37.4 V38.2 A2.8 2.8 0 0 1 34 41 H22.8 A2.8 2.8 0 0 1 20 38.2 V37.4 A2.8 2.8 0 0 1 22.8 34.6 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M22.8 34.6 H34 A2.8 2.8 0 0 1 36.8 37.4 V38.2 A2.8 2.8 0 0 1 34 41 H22.8 A2.8 2.8 0 0 1 20 38.2 V37.4 A2.8 2.8 0 0 1 22.8 34.6 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M4.4 17 Q4.4 14.4 6.4 16.06 L14 22.34 Q16 24 14 25.66 L6.4 31.94 Q4.4 33.6 4.4 31 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M4.4 17 Q4.4 14.4 6.4 16.06 L14 22.34 Q16 24 14 25.66 L6.4 31.94 Q4.4 33.6 4.4 31 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rows">
    <path class="gap" d="M22.8 7 H41.2 A2.8 2.8 0 0 1 44 9.8 V10.6 A2.8 2.8 0 0 1 41.2 13.4 H22.8 A2.8 2.8 0 0 1 20 10.6 V9.8 A2.8 2.8 0 0 1 22.8 7 Z"/>
    <path d="M22.8 7 H41.2 A2.8 2.8 0 0 1 44 9.8 V10.6 A2.8 2.8 0 0 1 41.2 13.4 H22.8 A2.8 2.8 0 0 1 20 10.6 V9.8 A2.8 2.8 0 0 1 22.8 7 Z"/>
    <path class="gap" d="M22.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H22.8 A2.8 2.8 0 0 1 20 24.4 V23.6 A2.8 2.8 0 0 1 22.8 20.8 Z"/>
    <path d="M22.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H22.8 A2.8 2.8 0 0 1 20 24.4 V23.6 A2.8 2.8 0 0 1 22.8 20.8 Z"/>
    <path class="gap" d="M22.8 34.6 H34 A2.8 2.8 0 0 1 36.8 37.4 V38.2 A2.8 2.8 0 0 1 34 41 H22.8 A2.8 2.8 0 0 1 20 38.2 V37.4 A2.8 2.8 0 0 1 22.8 34.6 Z"/>
    <path d="M22.8 34.6 H34 A2.8 2.8 0 0 1 36.8 37.4 V38.2 A2.8 2.8 0 0 1 34 41 H22.8 A2.8 2.8 0 0 1 20 38.2 V37.4 A2.8 2.8 0 0 1 22.8 34.6 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M4.4 17 Q4.4 14.4 6.4 16.06 L14 22.34 Q16 24 14 25.66 L6.4 31.94 Q4.4 33.6 4.4 31 Z"/>
    <path d="M4.4 17 Q4.4 14.4 6.4 16.06 L14 22.34 Q16 24 14 25.66 L6.4 31.94 Q4.4 33.6 4.4 31 Z"/>
    </g>`,
  line: `
    <g data-part="rows">
    <path class="s" d="M22.8 7 H41.2 A2.8 2.8 0 0 1 44 9.8 V10.6 A2.8 2.8 0 0 1 41.2 13.4 H22.8 A2.8 2.8 0 0 1 20 10.6 V9.8 A2.8 2.8 0 0 1 22.8 7 Z"/>
    <path class="s" d="M22.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H22.8 A2.8 2.8 0 0 1 20 24.4 V23.6 A2.8 2.8 0 0 1 22.8 20.8 Z"/>
    <path class="s" d="M22.8 34.6 H34 A2.8 2.8 0 0 1 36.8 37.4 V38.2 A2.8 2.8 0 0 1 34 41 H22.8 A2.8 2.8 0 0 1 20 38.2 V37.4 A2.8 2.8 0 0 1 22.8 34.6 Z"/>
    </g>
    <g data-part="front">
    <path class="s ac" d="M4.4 17 Q4.4 14.4 6.4 16.06 L14 22.34 Q16 24 14 25.66 L6.4 31.94 Q4.4 33.6 4.4 31 Z"/>
    </g>`,
  pen: { 0: "M42.7 10.2 L21.3 10.2", 1: "M42.7 24 L21.3 24", 2: "M35.5 37.8 L21.3 37.8", 3: [6.8, 6.2] },
  parts: { rows: null, front: null },
  motion: [
    { verb: "slide", part: "front", by: [2.4, 0], hold: 50, sfx: "play" },
  ],
};
