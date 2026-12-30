// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hand-heart", label: "Hand heart", group: "Hands", story: "Gives a heart", color: "#FF5C93", accent: "#FFB067",
  body: "rubber", size: 0.4,
  glass: { front: ["gift"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hand">
    <path class="sh" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#FFB067"/>
    </g>
    <g data-part="gift">
    <path class="sh" d="M24 25.72 C18.49 21.83 12.66 17.3 12.66 12.11 C12.66 5.31 21.08 4.01 24 10.17 C26.92 4.01 35.34 5.31 35.34 12.11 C35.34 17.3 29.51 21.83 24 25.72 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 25.72 C18.49 21.83 12.66 17.3 12.66 12.11 C12.66 5.31 21.08 4.01 24 10.17 C26.92 4.01 35.34 5.31 35.34 12.11 C35.34 17.3 29.51 21.83 24 25.72 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hand">
    <path class="gap" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="gap" d="M24 25.72 C18.49 21.83 12.66 17.3 12.66 12.11 C12.66 5.31 21.08 4.01 24 10.17 C26.92 4.01 35.34 5.31 35.34 12.11 C35.34 17.3 29.51 21.83 24 25.72 Z"/>
    <path d="M24 25.72 C18.49 21.83 12.66 17.3 12.66 12.11 C12.66 5.31 21.08 4.01 24 10.17 C26.92 4.01 35.34 5.31 35.34 12.11 C35.34 17.3 29.51 21.83 24 25.72 Z"/>
    </g>`,
  line: `
    <g data-part="hand">
    <path class="s ac" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="s" d="M24 25.72 C18.49 21.83 12.66 17.3 12.66 12.11 C12.66 5.31 21.08 4.01 24 10.17 C26.92 4.01 35.34 5.31 35.34 12.11 C35.34 17.3 29.51 21.83 24 25.72 Z"/>
    </g>`,
  pen: { 0: [32, 7.1], 1: [47, 6.2] },
  parts: { hand: null, gift: null },
  motion: [
    { verb: "pop", part: "gift", scale: 1.16, sfx: "heartbeat", beats: 2 },
    { verb: "slide", part: "hand", by: [0, 1.6], hold: 50, sfx: "none", delay: 90 },
  ],
};
