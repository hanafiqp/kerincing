// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-area", label: "Map pin area", group: "Trips", story: "Everything near here", color: "#FF5263", accent: "#9FD8F5",
  body: "metal", size: 0.4,
  glass: { front: ["pin"], back: ["area"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="area">
    <path class="sh" d="M3.6 37 C3.6 31.6 12 29 24 29 C36 29 44.4 31.6 44.4 37 C44.4 42 36 44.8 24 44.8 C12 44.8 3.6 42 3.6 37 Z" fill="#7aa5c2" transform="translate(0 1.6)"/>
    <path d="M3.6 37 C3.6 31.6 12 29 24 29 C36 29 44.4 31.6 44.4 37 C44.4 42 36 44.8 24 44.8 C12 44.8 3.6 42 3.6 37 Z" fill="#9FD8F5"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M24 5.4 A12.6 12.6 0 0 1 36.6 18 C36.6 27.24 29.88 32.28 24 39 C18.12 32.28 11.4 27.24 11.4 18 A12.6 12.6 0 0 1 24 5.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 5.4 A12.6 12.6 0 0 1 36.6 18 C36.6 27.24 29.88 32.28 24 39 C18.12 32.28 11.4 27.24 11.4 18 A12.6 12.6 0 0 1 24 5.4 Z" fill="#FF5263"/>
    <circle cx="24" cy="18" r="4.6" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="area">
    <path class="gap" d="M3.6 37 C3.6 31.6 12 29 24 29 C36 29 44.4 31.6 44.4 37 C44.4 42 36 44.8 24 44.8 C12 44.8 3.6 42 3.6 37 Z"/>
    <path d="M3.6 37 C3.6 31.6 12 29 24 29 C36 29 44.4 31.6 44.4 37 C44.4 42 36 44.8 24 44.8 C12 44.8 3.6 42 3.6 37 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M24 5.4 A12.6 12.6 0 0 1 36.6 18 C36.6 27.24 29.88 32.28 24 39 C18.12 32.28 11.4 27.24 11.4 18 A12.6 12.6 0 0 1 24 5.4 Z"/>
    <path d="M24 5.4 A12.6 12.6 0 0 1 36.6 18 C36.6 27.24 29.88 32.28 24 39 C18.12 32.28 11.4 27.24 11.4 18 A12.6 12.6 0 0 1 24 5.4 Z"/>
    <circle class="ko" cx="24" cy="18" r="4.6"/>
    </g>`,
  line: `
    <g data-part="area">
    <path class="s ac" d="M3.6 37 C3.6 31.6 12 29 24 29 C36 29 44.4 31.6 44.4 37 C44.4 42 36 44.8 24 44.8 C12 44.8 3.6 42 3.6 37 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M24 5.4 A12.6 12.6 0 0 1 36.6 18 C36.6 27.24 29.88 32.28 24 39 C18.12 32.28 11.4 27.24 11.4 18 A12.6 12.6 0 0 1 24 5.4 Z"/>
    <circle class="dot" cx="24" cy="18" r="3.91"/>
    </g>`,
  pen: { 0: [38.6, 6.7], 1: [10.4, 6.5] },
  parts: { area: null, pin: null },
  motion: [
    { verb: "slide", part: "pin", by: [0, -4], hold: 30, sfx: "drop" },
    { verb: "pop", part: "area", scale: 1.06, sfx: "none", delay: 170 },
  ],
};
