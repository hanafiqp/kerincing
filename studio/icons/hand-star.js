// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hand-star", label: "Hand star", group: "Hands", story: "Hands you a star", color: "#FFBE2E", accent: "#FFB067",
  body: "metal", size: 0.3,
  glass: { front: ["gift"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hand">
    <path class="sh" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#FFB067"/>
    </g>
    <g data-part="gift">
    <path class="sh" d="M24 2.2 L27.64 9.58 L35.79 10.77 L29.9 16.52 L31.29 24.63 L24 20.8 L16.71 24.63 L18.1 16.52 L12.21 10.77 L20.36 9.58 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 2.2 L27.64 9.58 L35.79 10.77 L29.9 16.52 L31.29 24.63 L24 20.8 L16.71 24.63 L18.1 16.52 L12.21 10.77 L20.36 9.58 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hand">
    <path class="gap" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="gap" d="M24 2.2 L27.64 9.58 L35.79 10.77 L29.9 16.52 L31.29 24.63 L24 20.8 L16.71 24.63 L18.1 16.52 L12.21 10.77 L20.36 9.58 Z"/>
    <path d="M24 2.2 L27.64 9.58 L35.79 10.77 L29.9 16.52 L31.29 24.63 L24 20.8 L16.71 24.63 L18.1 16.52 L12.21 10.77 L20.36 9.58 Z"/>
    </g>`,
  line: `
    <g data-part="hand">
    <path class="s ac" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="s" d="M24 2.2 L27.64 9.58 L35.79 10.77 L29.9 16.52 L31.29 24.63 L24 20.8 L16.71 24.63 L18.1 16.52 L12.21 10.77 L20.36 9.58 Z"/>
    </g>`,
  pen: { 0: [32, 7.1] },
  parts: { hand: null, gift: null },
  motion: [
    { verb: "spin", part: "gift", pivot: [24, 14.6], turns: 0.4, duration: 800, sfx: "sparkle" },
    { verb: "slide", part: "hand", by: [0, 1.6], hold: 50, sfx: "none", delay: 90 },
  ],
};
