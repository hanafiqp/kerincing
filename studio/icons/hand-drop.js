// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hand-drop", label: "Hand drop", group: "Hands", story: "A drop falls in", color: "#4A90FF", accent: "#FFB067",
  body: "water", size: 0.3,
  glass: { front: ["gift"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hand">
    <path class="sh" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#FFB067"/>
    </g>
    <g data-part="gift">
    <path class="sh" d="M24 3 C28.6 9 32.4 12.6 32.4 17.4 A8.4 8.4 0 0 1 15.6 17.4 C15.6 12.6 19.4 9 24 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 3 C28.6 9 32.4 12.6 32.4 17.4 A8.4 8.4 0 0 1 15.6 17.4 C15.6 12.6 19.4 9 24 3 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hand">
    <path class="gap" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="gap" d="M24 3 C28.6 9 32.4 12.6 32.4 17.4 A8.4 8.4 0 0 1 15.6 17.4 C15.6 12.6 19.4 9 24 3 Z"/>
    <path d="M24 3 C28.6 9 32.4 12.6 32.4 17.4 A8.4 8.4 0 0 1 15.6 17.4 C15.6 12.6 19.4 9 24 3 Z"/>
    </g>`,
  line: `
    <g data-part="hand">
    <path class="s ac" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="s" d="M24 3 C28.6 9 32.4 12.6 32.4 17.4 A8.4 8.4 0 0 1 15.6 17.4 C15.6 12.6 19.4 9 24 3 Z"/>
    </g>`,
  pen: { 0: [32, 7.1], 1: [4.4, 6.2] },
  parts: { hand: null, gift: null },
  motion: [
    { verb: "slide", part: "gift", by: [0, 4], hold: 30, sfx: "drop" },
    { verb: "slide", part: "hand", by: [0, 1.6], hold: 50, sfx: "none", delay: 90 },
  ],
};
