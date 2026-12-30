// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bird-dove", label: "Bird dove", group: "Wild animals", story: "Carries an olive branch", color: "#6FA8DC", accent: "#2FC274",
  body: "creature", size: 0.3,
  glass: { front: ["dove"], back: ["twig"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="twig">
    <path class="sh" d="M6.4 22 C2 23 1.6 28 3.6 32 C8 31 10 27 9.6 23 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M6.4 22 C2 23 1.6 28 3.6 32 C8 31 10 27 9.6 23 Z" fill="#2FC274"/>
    </g>
    <g data-part="dove">
    <path class="sh" d="M20 14 C21 9 24 5 29 3.6 C31 9 35 12 34.4 17.4 C39 17 42 15 45 11.6 C46 27 38 37.4 26 37.4 L17 44 L18.4 35.4 C13.6 32.4 12.4 28.6 12.6 24 L6 20.6 C8 16 13 12.6 20 14 Z" fill="#5682af" transform="translate(0 1.6)"/>
    <path d="M20 14 C21 9 24 5 29 3.6 C31 9 35 12 34.4 17.4 C39 17 42 15 45 11.6 C46 27 38 37.4 26 37.4 L17 44 L18.4 35.4 C13.6 32.4 12.4 28.6 12.6 24 L6 20.6 C8 16 13 12.6 20 14 Z" fill="#6FA8DC"/>
    <circle cx="16.4" cy="19" r="1.7" fill="#5682af"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="twig">
    <path class="gap" d="M6.4 22 C2 23 1.6 28 3.6 32 C8 31 10 27 9.6 23 Z"/>
    <path d="M6.4 22 C2 23 1.6 28 3.6 32 C8 31 10 27 9.6 23 Z"/>
    </g>
    <g data-part="dove">
    <path class="gap" d="M20 14 C21 9 24 5 29 3.6 C31 9 35 12 34.4 17.4 C39 17 42 15 45 11.6 C46 27 38 37.4 26 37.4 L17 44 L18.4 35.4 C13.6 32.4 12.4 28.6 12.6 24 L6 20.6 C8 16 13 12.6 20 14 Z"/>
    <path d="M20 14 C21 9 24 5 29 3.6 C31 9 35 12 34.4 17.4 C39 17 42 15 45 11.6 C46 27 38 37.4 26 37.4 L17 44 L18.4 35.4 C13.6 32.4 12.4 28.6 12.6 24 L6 20.6 C8 16 13 12.6 20 14 Z"/>
    <circle class="ko" cx="16.4" cy="19" r="1.7"/>
    </g>`,
  line: `
    <g data-part="twig">
    <path class="s ac" d="M6.4 22 C2 23 1.6 28 3.6 32 C8 31 10 27 9.6 23 Z"/>
    </g>
    <g data-part="dove">
    <path class="s" d="M20 14 C21 9 24 5 29 3.6 C31 9 35 12 34.4 17.4 C39 17 42 15 45 11.6 C46 27 38 37.4 26 37.4 L17 44 L18.4 35.4 C13.6 32.4 12.4 28.6 12.6 24 L6 20.6 C8 16 13 12.6 20 14 Z"/>
    <circle class="dot" cx="16.4" cy="19" r="1.44"/>
    </g>`,
  pen: { 0: "M3.05 29.81 L4.52 28.1 Q5.67 26.77 6.23 25.1 L6.79 23.43", 1: [32.6, 7.4] },
  parts: { twig: null, dove: null },
  motion: [
    { verb: "slide", part: "dove", by: [-1, -3.4], hold: 50, sfx: "flute" },
    { verb: "slide", part: "twig", by: [-1, -3.4], hold: 50, sfx: "none", delay: 30 },
  ],
};
