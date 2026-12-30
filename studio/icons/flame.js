// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flame", label: "Flame", group: "Tales & fantasy", story: "Flickers", color: "#FF8A3D", accent: "#FFBE2E",
  body: "food", size: 0.2,
  glass: { front: ["out"], back: ["in"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="out">
    <path class="sh" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="in">
    <path class="sh" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="out">
    <path class="gap" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    <path d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    </g>
    <g data-part="in">
    <path class="gap" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    <path d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    </g>`,
  line: `
    <g data-part="out">
    <path class="s" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    </g>
    <g data-part="in">
    <path class="s ac" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    </g>`,
  pen: { 0: [11, 7.4] },
  parts: { out: null, in: null },
  motion: [
    { verb: "pop", part: "out", scale: 1.08, sfx: "fire", beats: 2 },
    { verb: "pop", part: "in", scale: 1.2, sfx: "none", delay: 90 },
  ],
};
