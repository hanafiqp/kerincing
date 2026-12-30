// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-elbow-left", label: "Arrow elbow left", group: "Arrows & navigation", story: "Turns back the other way", color: "#16B8C4",
  body: "ui", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arrow">
    <path class="sh" d="M38.7 5 Q35.7 5 35.7 8 L35.7 20.7 Q35.7 25.7 30.7 25.7 L17 25.7 Q14 25.7 14 28.7 L14 29.3 Q14 32.3 17 32.3 L37.3 32.3 Q42.3 32.3 42.3 27.3 L42.3 8 Q42.3 5 39.3 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M38.7 5 Q35.7 5 35.7 8 L35.7 20.7 Q35.7 25.7 30.7 25.7 L17 25.7 Q14 25.7 14 28.7 L14 29.3 Q14 32.3 17 32.3 L37.3 32.3 Q42.3 32.3 42.3 27.3 L42.3 8 Q42.3 5 39.3 5 Z" fill="#16B8C4"/>
    <path class="sh" d="M3.86 29.56 Q2.8 29 3.86 28.44 L18.06 20.92 Q19.12 20.36 19.12 21.56 L19.12 36.44 Q19.12 37.64 18.06 37.08 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.86 29.56 Q2.8 29 3.86 28.44 L18.06 20.92 Q19.12 20.36 19.12 21.56 L19.12 36.44 Q19.12 37.64 18.06 37.08 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="gap" d="M38.7 5 Q35.7 5 35.7 8 L35.7 20.7 Q35.7 25.7 30.7 25.7 L17 25.7 Q14 25.7 14 28.7 L14 29.3 Q14 32.3 17 32.3 L37.3 32.3 Q42.3 32.3 42.3 27.3 L42.3 8 Q42.3 5 39.3 5 Z"/>
    <path d="M38.7 5 Q35.7 5 35.7 8 L35.7 20.7 Q35.7 25.7 30.7 25.7 L17 25.7 Q14 25.7 14 28.7 L14 29.3 Q14 32.3 17 32.3 L37.3 32.3 Q42.3 32.3 42.3 27.3 L42.3 8 Q42.3 5 39.3 5 Z"/>
    <path class="gap" d="M3.86 29.56 Q2.8 29 3.86 28.44 L18.06 20.92 Q19.12 20.36 19.12 21.56 L19.12 36.44 Q19.12 37.64 18.06 37.08 Z"/>
    <path d="M3.86 29.56 Q2.8 29 3.86 28.44 L18.06 20.92 Q19.12 20.36 19.12 21.56 L19.12 36.44 Q19.12 37.64 18.06 37.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="s" d="M38.7 5 Q35.7 5 35.7 8 L35.7 20.7 Q35.7 25.7 30.7 25.7 L17 25.7 Q14 25.7 14 28.7 L14 29.3 Q14 32.3 17 32.3 L37.3 32.3 Q42.3 32.3 42.3 27.3 L42.3 8 Q42.3 5 39.3 5 Z"/>
    <path class="s" d="M3.86 29.56 Q2.8 29 3.86 28.44 L18.06 20.92 Q19.12 20.36 19.12 21.56 L19.12 36.44 Q19.12 37.64 18.06 37.08 Z"/>
    </g>
    </g>`,
  pen: { 0: "M39 5 L39 23 Q39 29 33 29 L14 29", 1: "M14 29 L4.96 29.13 M18.11 21.41 L4.96 29.13 L17.99 36.7" },
  parts: { all: null, arrow: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-4, 0], hold: 50, sfx: "bend" },
  ],
};
