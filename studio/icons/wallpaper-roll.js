// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wallpaper-roll", label: "Wallpaper roll", group: "Home & furniture", story: "Unrolls a pattern", color: "#16B8C4", accent: "#FF8A3D",
  body: "paper", size: 1,
  glass: { front: ["sheet"], back: ["roll"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sheet">
    <path class="sh" d="M9 14 H33 V44 H9 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 14 H33 V44 H9 Z" fill="#16B8C4"/>
    <path d="M13.2 24 A2.8 2.8 0 1 0 18.8 24 A2.8 2.8 0 1 0 13.2 24 Z" fill="#cceff2"/>
    <path d="M23.2 24 A2.8 2.8 0 1 0 28.8 24 A2.8 2.8 0 1 0 23.2 24 Z" fill="#cceff2"/>
    <path d="M18.2 34 A2.8 2.8 0 1 0 23.8 34 A2.8 2.8 0 1 0 18.2 34 Z" fill="#cceff2"/>
    </g>
    <g data-part="roll">
    <path class="sh" d="M9.6 4 H38.4 A5.6 5.6 0 0 1 44 9.6 V10.4 A5.6 5.6 0 0 1 38.4 16 H9.6 A5.6 5.6 0 0 1 4 10.4 V9.6 A5.6 5.6 0 0 1 9.6 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9.6 4 H38.4 A5.6 5.6 0 0 1 44 9.6 V10.4 A5.6 5.6 0 0 1 38.4 16 H9.6 A5.6 5.6 0 0 1 4 10.4 V9.6 A5.6 5.6 0 0 1 9.6 4 Z" fill="#FF8A3D"/>
    <circle cx="38" cy="10" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sheet">
    <path class="gap" d="M9 14 H33 V44 H9 Z"/>
    <path d="M9 14 H33 V44 H9 Z"/>
    <path class="ko" d="M13.2 24 A2.8 2.8 0 1 0 18.8 24 A2.8 2.8 0 1 0 13.2 24 Z"/>
    <path class="ko" d="M23.2 24 A2.8 2.8 0 1 0 28.8 24 A2.8 2.8 0 1 0 23.2 24 Z"/>
    <path class="ko" d="M18.2 34 A2.8 2.8 0 1 0 23.8 34 A2.8 2.8 0 1 0 18.2 34 Z"/>
    </g>
    <g data-part="roll">
    <path class="gap" d="M9.6 4 H38.4 A5.6 5.6 0 0 1 44 9.6 V10.4 A5.6 5.6 0 0 1 38.4 16 H9.6 A5.6 5.6 0 0 1 4 10.4 V9.6 A5.6 5.6 0 0 1 9.6 4 Z"/>
    <path d="M9.6 4 H38.4 A5.6 5.6 0 0 1 44 9.6 V10.4 A5.6 5.6 0 0 1 38.4 16 H9.6 A5.6 5.6 0 0 1 4 10.4 V9.6 A5.6 5.6 0 0 1 9.6 4 Z"/>
    <circle class="ko" cx="38" cy="10" r="2.2"/>
    </g>`,
  line: `
    <g data-part="sheet">
    <path class="s" d="M9 14 H33 V44 H9 Z"/>
    <path class="s lt" d="M13.2 24 A2.8 2.8 0 1 0 18.8 24 A2.8 2.8 0 1 0 13.2 24 Z"/>
    <path class="s lt" d="M23.2 24 A2.8 2.8 0 1 0 28.8 24 A2.8 2.8 0 1 0 23.2 24 Z"/>
    <path class="s lt" d="M18.2 34 A2.8 2.8 0 1 0 23.8 34 A2.8 2.8 0 1 0 18.2 34 Z"/>
    </g>
    <g data-part="roll">
    <path class="s ac" d="M9.6 4 H38.4 A5.6 5.6 0 0 1 44 9.6 V10.4 A5.6 5.6 0 0 1 38.4 16 H9.6 A5.6 5.6 0 0 1 4 10.4 V9.6 A5.6 5.6 0 0 1 9.6 4 Z"/>
    <circle class="dot" cx="38" cy="10" r="1.87"/>
    </g>`,
  pen: { 0: [31.4, 7.4], 4: [14.6, 6.7] },
  parts: { sheet: null, roll: null },
  motion: [
    { verb: "slide", part: "sheet", by: [0, 3], hold: 50, sfx: "rustle" },
  ],
};
