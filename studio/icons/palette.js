// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "palette", label: "Palette", group: "Drawing tools", story: "Dabs of paint pop", color: "#E0A05A", accent: "#5B7CFF",
  body: "wood", size: 0.6,
  glass: { front: ["board"], back: ["dabs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="board">
    <path class="sh" d="M24 4 C35.6 4 45 12 45 22.4 C45 29.6 39.4 32.4 34 31.6 C29.4 31 27 33.6 28.4 37 C30 41 27.6 44 24 44 C12.4 44 3 35 3 24 C3 13 12.4 4 24 4 Z" fill="#aa7c4f" transform="translate(0 1.6)"/>
    <path d="M24 4 C35.6 4 45 12 45 22.4 C45 29.6 39.4 32.4 34 31.6 C29.4 31 27 33.6 28.4 37 C30 41 27.6 44 24 44 C12.4 44 3 35 3 24 C3 13 12.4 4 24 4 Z" fill="#E0A05A"/>
    </g>
    <g data-part="dabs">
    <path class="sh" d="M9 19 A4 4 0 1 0 17 19 A4 4 0 1 0 9 19 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M9 19 A4 4 0 1 0 17 19 A4 4 0 1 0 9 19 Z" fill="#5B7CFF"/>
    <path class="sh" d="M19.4 12.6 A4 4 0 1 0 27.4 12.6 A4 4 0 1 0 19.4 12.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M19.4 12.6 A4 4 0 1 0 27.4 12.6 A4 4 0 1 0 19.4 12.6 Z" fill="#5B7CFF"/>
    <path class="sh" d="M30.4 17 A4 4 0 1 0 38.4 17 A4 4 0 1 0 30.4 17 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M30.4 17 A4 4 0 1 0 38.4 17 A4 4 0 1 0 30.4 17 Z" fill="#5B7CFF"/>
    <path class="sh" d="M9.4 31 A4 4 0 1 0 17.4 31 A4 4 0 1 0 9.4 31 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M9.4 31 A4 4 0 1 0 17.4 31 A4 4 0 1 0 9.4 31 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="board">
    <path class="gap" d="M24 4 C35.6 4 45 12 45 22.4 C45 29.6 39.4 32.4 34 31.6 C29.4 31 27 33.6 28.4 37 C30 41 27.6 44 24 44 C12.4 44 3 35 3 24 C3 13 12.4 4 24 4 Z"/>
    <path d="M24 4 C35.6 4 45 12 45 22.4 C45 29.6 39.4 32.4 34 31.6 C29.4 31 27 33.6 28.4 37 C30 41 27.6 44 24 44 C12.4 44 3 35 3 24 C3 13 12.4 4 24 4 Z"/>
    </g>
    <g data-part="dabs">
    <path class="gap" d="M9 19 A4 4 0 1 0 17 19 A4 4 0 1 0 9 19 Z"/>
    <path d="M9 19 A4 4 0 1 0 17 19 A4 4 0 1 0 9 19 Z"/>
    <path class="gap" d="M19.4 12.6 A4 4 0 1 0 27.4 12.6 A4 4 0 1 0 19.4 12.6 Z"/>
    <path d="M19.4 12.6 A4 4 0 1 0 27.4 12.6 A4 4 0 1 0 19.4 12.6 Z"/>
    <path class="gap" d="M30.4 17 A4 4 0 1 0 38.4 17 A4 4 0 1 0 30.4 17 Z"/>
    <path d="M30.4 17 A4 4 0 1 0 38.4 17 A4 4 0 1 0 30.4 17 Z"/>
    <path class="gap" d="M9.4 31 A4 4 0 1 0 17.4 31 A4 4 0 1 0 9.4 31 Z"/>
    <path d="M9.4 31 A4 4 0 1 0 17.4 31 A4 4 0 1 0 9.4 31 Z"/>
    </g>`,
  line: `
    <g data-part="board">
    <path class="s" d="M24 4 C35.6 4 45 12 45 22.4 C45 29.6 39.4 32.4 34 31.6 C29.4 31 27 33.6 28.4 37 C30 41 27.6 44 24 44 C12.4 44 3 35 3 24 C3 13 12.4 4 24 4 Z"/>
    </g>
    <g data-part="dabs">
    <path class="s ac" d="M9 19 A4 4 0 1 0 17 19 A4 4 0 1 0 9 19 Z"/>
    <path class="s ac" d="M19.4 12.6 A4 4 0 1 0 27.4 12.6 A4 4 0 1 0 19.4 12.6 Z"/>
    <path class="s ac" d="M30.4 17 A4 4 0 1 0 38.4 17 A4 4 0 1 0 30.4 17 Z"/>
    <path class="s ac" d="M9.4 31 A4 4 0 1 0 17.4 31 A4 4 0 1 0 9.4 31 Z"/>
    </g>`,
  pen: { 0: [16.4, 7.4] },
  parts: { board: null, dabs: null },
  motion: [
    { verb: "pop", part: "dabs", scale: 1.24, sfx: "bubble", beats: 2, gap: 170 },
  ],
};
