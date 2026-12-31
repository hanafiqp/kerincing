// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "samosa", label: "Samosa", group: "Snacks & sweets", story: "Hot corner first", color: "#E39A3B", accent: "#2FC274",
  body: "food", size: 0.3,
  glass: { front: ["samosa"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="samosa">
    <path class="sh" d="M21 6 A4 4 0 0 1 27 6 L44 35 A5 5 0 0 1 40 42 H8 A5 5 0 0 1 4 35 Z" fill="#ac7738" transform="translate(0 1.6)"/>
    <path d="M21 6 A4 4 0 0 1 27 6 L44 35 A5 5 0 0 1 40 42 H8 A5 5 0 0 1 4 35 Z" fill="#E39A3B"/>
    <path d="M24 14 L15 30 M12 36 L36 36" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="leaf">
    <path class="sh" d="M30 20 C36 13 43 14 45 15 C44 22 38 26 32 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M30 20 C36 13 43 14 45 15 C44 22 38 26 32 24 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="samosa">
    <path class="gap" d="M21 6 A4 4 0 0 1 27 6 L44 35 A5 5 0 0 1 40 42 H8 A5 5 0 0 1 4 35 Z"/>
    <path d="M21 6 A4 4 0 0 1 27 6 L44 35 A5 5 0 0 1 40 42 H8 A5 5 0 0 1 4 35 Z"/>
    <path class="ko" d="M23.9 13.94 Q22.59 13.21 21.85 14.51 L14.32 27.9 Q13.59 29.21 14.9 29.94 L15.1 30.06 Q16.41 30.79 17.15 29.49 L24.68 16.1 Q25.41 14.79 24.1 14.06 Z"/>
    <path class="ko" d="M12 36.12 Q12 37.62 13.5 37.62 L34.5 37.62 Q36 37.62 36 36.12 L36 35.88 Q36 34.38 34.5 34.38 L13.5 34.38 Q12 34.38 12 35.88 Z"/>
    </g>
    <g data-part="leaf">
    <path class="gap" d="M30 20 C36 13 43 14 45 15 C44 22 38 26 32 24 Z"/>
    <path d="M30 20 C36 13 43 14 45 15 C44 22 38 26 32 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="samosa">
    <path class="s" d="M21 6 A4 4 0 0 1 27 6 L44 35 A5 5 0 0 1 40 42 H8 A5 5 0 0 1 4 35 Z"/>
    <path d="M24 14 L15 30 M12 36 L36 36"/>
    </g>
    <g data-part="leaf">
    <path class="s ac" d="M30 20 C36 13 43 14 45 15 C44 22 38 26 32 24 Z"/>
    </g>
    </g>`,
  pen: { 0: [8.6, 7.4], 2: "M43.13 14.77 L37.15 19.7 L31.41 20.61" },
  parts: { all: null, samosa: "all", leaf: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crunch" },
  ],
};
