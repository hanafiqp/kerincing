// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hand-coin", label: "Hand coin", group: "Hands", story: "Coin lands in the palm", color: "#FFBE2E", accent: "#FFB067",
  body: "metal", size: 0.2,
  glass: { front: ["gift"], back: ["hand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hand">
    <path class="sh" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z" fill="#FFB067"/>
    </g>
    <g data-part="gift">
    <path class="sh" d="M13.4 14.6 A10.6 10.6 0 1 0 34.6 14.6 A10.6 10.6 0 1 0 13.4 14.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13.4 14.6 A10.6 10.6 0 1 0 34.6 14.6 A10.6 10.6 0 1 0 13.4 14.6 Z" fill="#FFBE2E"/>
    <path d="M24 10.4 L24 18.8" fill="none" stroke="#c1922f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hand">
    <path class="gap" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    <path d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="gap" d="M13.4 14.6 A10.6 10.6 0 1 0 34.6 14.6 A10.6 10.6 0 1 0 13.4 14.6 Z"/>
    <path d="M13.4 14.6 A10.6 10.6 0 1 0 34.6 14.6 A10.6 10.6 0 1 0 13.4 14.6 Z"/>
    <path class="ko" d="M23.86 10.4 Q22.16 10.4 22.16 12.1 L22.16 17.1 Q22.16 18.8 23.86 18.8 L24.14 18.8 Q25.84 18.8 25.84 17.1 L25.84 12.1 Q25.84 10.4 24.14 10.4 Z"/>
    </g>`,
  line: `
    <g data-part="hand">
    <path class="s ac" d="M4 31.4 H12.6 C15.4 28.8 19.4 28 23 29.4 L28 31.4 A3.2 3.2 0 0 1 28.4 36 L37 31.4 A3.7 3.7 0 0 1 41.6 37.2 C36 41.6 29.6 44.6 22.6 44.6 C18.4 44.6 16 43 12.6 42.6 H4 Z"/>
    </g>
    <g data-part="gift">
    <path class="s" d="M13.4 14.6 A10.6 10.6 0 1 0 34.6 14.6 A10.6 10.6 0 1 0 13.4 14.6 Z"/>
    <path d="M24 10.4 L24 18.8"/>
    </g>`,
  pen: { 0: [32, 7.1], 1: [36.2, 6.2] },
  parts: { hand: null, gift: null },
  motion: [
    { verb: "slide", part: "gift", by: [0, -5], hold: 50, sfx: "coin" },
    { verb: "slide", part: "hand", by: [0, 1.6], hold: 50, sfx: "none", delay: 90 },
  ],
};
