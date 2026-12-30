// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crescent-star", label: "Crescent star", group: "Faith", story: "Glows at night", color: "#2FC274", accent: "#FFBE2E",
  body: "metal", size: 0.6,
  glass: { front: ["moon"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="moon">
    <path class="sh" d="M29 5 A20 20 0 1 0 42 34 A16.4 16.4 0 1 1 29 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M29 5 A20 20 0 1 0 42 34 A16.4 16.4 0 1 1 29 5 Z" fill="#2FC274"/>
    </g>
    <g data-part="star">
    <path class="sh" d="M33.6 12.2 L36.07 17.2 L41.59 18 L37.59 21.9 L38.54 27.4 L33.6 24.8 L28.66 27.4 L29.61 21.9 L25.61 18 L31.13 17.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M33.6 12.2 L36.07 17.2 L41.59 18 L37.59 21.9 L38.54 27.4 L33.6 24.8 L28.66 27.4 L29.61 21.9 L25.61 18 L31.13 17.2 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="moon">
    <path class="gap" d="M29 5 A20 20 0 1 0 42 34 A16.4 16.4 0 1 1 29 5 Z"/>
    <path d="M29 5 A20 20 0 1 0 42 34 A16.4 16.4 0 1 1 29 5 Z"/>
    </g>
    <g data-part="star">
    <path class="gap" d="M33.6 12.2 L36.07 17.2 L41.59 18 L37.59 21.9 L38.54 27.4 L33.6 24.8 L28.66 27.4 L29.61 21.9 L25.61 18 L31.13 17.2 Z"/>
    <path d="M33.6 12.2 L36.07 17.2 L41.59 18 L37.59 21.9 L38.54 27.4 L33.6 24.8 L28.66 27.4 L29.61 21.9 L25.61 18 L31.13 17.2 Z"/>
    </g>`,
  line: `
    <g data-part="moon">
    <path class="s" d="M29 5 A20 20 0 1 0 42 34 A16.4 16.4 0 1 1 29 5 Z"/>
    </g>
    <g data-part="star">
    <path class="s ac" d="M33.6 12.2 L36.07 17.2 L41.59 18 L37.59 21.9 L38.54 27.4 L33.6 24.8 L28.66 27.4 L29.61 21.9 L25.61 18 L31.13 17.2 Z"/>
    </g>`,
  pen: { 0: [2, 7.4] },
  parts: { moon: null, star: null },
  motion: [
    { verb: "pop", part: "star", scale: 1.24, sfx: "sparkle" },
    { verb: "ring", part: "moon", pivot: [24, 24], amp: 6, cycles: 2, tone: "none", sfx: "none" },
  ],
};
