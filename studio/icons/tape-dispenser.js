// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tape-dispenser", label: "Tape dispenser", group: "School & office", story: "Rips a strip", color: "#16B8C4", accent: "#FF8A3D",
  body: "plastic", size: 0.6,
  glass: { front: ["base"], back: ["roll"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="roll">
    <path class="sh" d="M3.6 20 A14.4 14.4 0 1 0 32.4 20 A14.4 14.4 0 1 0 3.6 20 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.6 20 A14.4 14.4 0 1 0 32.4 20 A14.4 14.4 0 1 0 3.6 20 Z" fill="#FF8A3D"/>
    <path d="M12 20 A6 6 0 1 0 24 20 A6 6 0 1 0 12 20 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M3.4 30 C8 36 26 37 32 28 H37 L41 22 L44.6 24 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.4 30 C8 36 26 37 32 28 H37 L41 22 L44.6 24 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="roll">
    <path class="gap" d="M3.6 20 A14.4 14.4 0 1 0 32.4 20 A14.4 14.4 0 1 0 3.6 20 Z"/>
    <path d="M3.6 20 A14.4 14.4 0 1 0 32.4 20 A14.4 14.4 0 1 0 3.6 20 Z"/>
    <path class="ko" d="M12 20 A6 6 0 1 0 24 20 A6 6 0 1 0 12 20 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M3.4 30 C8 36 26 37 32 28 H37 L41 22 L44.6 24 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 Z"/>
    <path d="M3.4 30 C8 36 26 37 32 28 H37 L41 22 L44.6 24 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 Z"/>
    </g>`,
  line: `
    <g data-part="roll">
    <path class="s ac" d="M3.6 20 A14.4 14.4 0 1 0 32.4 20 A14.4 14.4 0 1 0 3.6 20 Z"/>
    <path class="s lt" d="M12 20 A6 6 0 1 0 24 20 A6 6 0 1 0 12 20 Z"/>
    </g>
    <g data-part="base">
    <path class="s" d="M3.4 30 C8 36 26 37 32 28 H37 L41 22 L44.6 24 V39 A4 4 0 0 1 40.6 43 H7.4 A4 4 0 0 1 3.4 39 Z"/>
    </g>`,
  pen: { 0: [50.6, 6.5], 2: [50, 7.4] },
  parts: { roll: null, base: null },
  motion: [
    { verb: "spin", part: "roll", pivot: [18, 20], turns: 0.4, duration: 800, sfx: "rasp" },
  ],
};
