// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hand-plant", label: "Hand plant", group: "Hands", story: "A sprout grows in the palm", color: "#2FC274", accent: "#FFB067",
  body: "plant", size: 0.4,
  glass: { front: ["gift"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hand">
    <path class="sh" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#FFB067"/>
    </g>
    <g data-part="gift">
    <path class="sh" d="M25.9 26 A1.9 1.9 0 0 1 22.1 26 L22.1 14 A1.9 1.9 0 0 1 25.9 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M25.9 26 A1.9 1.9 0 0 1 22.1 26 L22.1 14 A1.9 1.9 0 0 1 25.9 14 Z" fill="#2FC274"/>
    <path class="sh" d="M22.6 17 C15 17.6 10.4 13 10.4 5.4 C18 4.6 23 9.4 22.6 17 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22.6 17 C15 17.6 10.4 13 10.4 5.4 C18 4.6 23 9.4 22.6 17 Z" fill="#2FC274"/>
    <path class="sh" d="M25.6 14 C32.4 14.6 37 10.6 37 4 C30 3.2 25.4 7.4 25.6 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M25.6 14 C32.4 14.6 37 10.6 37 4 C30 3.2 25.4 7.4 25.6 14 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hand">
    <path class="gap" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="gap" d="M25.9 26 A1.9 1.9 0 0 1 22.1 26 L22.1 14 A1.9 1.9 0 0 1 25.9 14 Z"/>
    <path d="M25.9 26 A1.9 1.9 0 0 1 22.1 26 L22.1 14 A1.9 1.9 0 0 1 25.9 14 Z"/>
    <path class="gap" d="M22.6 17 C15 17.6 10.4 13 10.4 5.4 C18 4.6 23 9.4 22.6 17 Z"/>
    <path d="M22.6 17 C15 17.6 10.4 13 10.4 5.4 C18 4.6 23 9.4 22.6 17 Z"/>
    <path class="gap" d="M25.6 14 C32.4 14.6 37 10.6 37 4 C30 3.2 25.4 7.4 25.6 14 Z"/>
    <path d="M25.6 14 C32.4 14.6 37 10.6 37 4 C30 3.2 25.4 7.4 25.6 14 Z"/>
    </g>`,
  line: `
    <g data-part="hand">
    <path class="s ac" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="s" d="M25.9 26 A1.9 1.9 0 0 1 22.1 26 L22.1 14 A1.9 1.9 0 0 1 25.9 14 Z"/>
    <path class="s" d="M22.6 17 C15 17.6 10.4 13 10.4 5.4 C18 4.6 23 9.4 22.6 17 Z"/>
    <path class="s" d="M25.6 14 C32.4 14.6 37 10.6 37 4 C30 3.2 25.4 7.4 25.6 14 Z"/>
    </g>`,
  pen: { 0: [32, 7.1], 1: "M24 26.4 L24 13.6", 2: "M10.63 7.53 L16.55 11.14 L20.43 16.89", 3: "M36.58 5.86 L31.06 9.1 L27.61 13.85" },
  parts: { hand: null, gift: null },
  motion: [
    { verb: "pop", part: "gift", scale: 1.16, sfx: "rustle" },
    { verb: "slide", part: "hand", by: [0, 1.6], hold: 50, sfx: "none", delay: 90 },
  ],
};
