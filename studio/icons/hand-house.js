// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hand-house", label: "Hand house", group: "Hands", story: "Keeps the house safe", color: "#FF8A3D", accent: "#FFB067",
  body: "wood", size: 1,
  glass: { front: ["gift"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hand">
    <path class="sh" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#FFB067"/>
    </g>
    <g data-part="gift">
    <path class="sh" d="M22.4 4 A2.6 2.6 0 0 1 25.6 4 L38 14 A1.6 1.6 0 0 1 37 17 H34.6 V24 A2.4 2.4 0 0 1 32.2 26.4 H15.8 A2.4 2.4 0 0 1 13.4 24 V17 H11 A1.6 1.6 0 0 1 10 14 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.4 4 A2.6 2.6 0 0 1 25.6 4 L38 14 A1.6 1.6 0 0 1 37 17 H34.6 V24 A2.4 2.4 0 0 1 32.2 26.4 H15.8 A2.4 2.4 0 0 1 13.4 24 V17 H11 A1.6 1.6 0 0 1 10 14 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hand">
    <path class="gap" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="gap" d="M22.4 4 A2.6 2.6 0 0 1 25.6 4 L38 14 A1.6 1.6 0 0 1 37 17 H34.6 V24 A2.4 2.4 0 0 1 32.2 26.4 H15.8 A2.4 2.4 0 0 1 13.4 24 V17 H11 A1.6 1.6 0 0 1 10 14 Z"/>
    <path d="M22.4 4 A2.6 2.6 0 0 1 25.6 4 L38 14 A1.6 1.6 0 0 1 37 17 H34.6 V24 A2.4 2.4 0 0 1 32.2 26.4 H15.8 A2.4 2.4 0 0 1 13.4 24 V17 H11 A1.6 1.6 0 0 1 10 14 Z"/>
    </g>`,
  line: `
    <g data-part="hand">
    <path class="s ac" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="s" d="M22.4 4 A2.6 2.6 0 0 1 25.6 4 L38 14 A1.6 1.6 0 0 1 37 17 H34.6 V24 A2.4 2.4 0 0 1 32.2 26.4 H15.8 A2.4 2.4 0 0 1 13.4 24 V17 H11 A1.6 1.6 0 0 1 10 14 Z"/>
    </g>`,
  pen: { 0: [32, 7.1], 1: [9.8, 6.4] },
  parts: { hand: null, gift: null },
  motion: [
    { verb: "slide", part: "gift", by: [0, -3], hold: 50, sfx: "chop" },
    { verb: "slide", part: "hand", by: [0, 1.6], hold: 50, sfx: "none", delay: 90 },
  ],
};
