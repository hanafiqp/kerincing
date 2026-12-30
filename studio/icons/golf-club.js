// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "golf-club", label: "Golf club", group: "Sports", story: "Taps it in", color: "#7C8DB5", accent: "#FFBE2E",
  body: "metal", size: 0.6,
  glass: { front: ["club"], back: ["ball"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ball">
    <path class="sh" d="M30 38.6 A5 5 0 1 0 40 38.6 A5 5 0 1 0 30 38.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M30 38.6 A5 5 0 1 0 40 38.6 A5 5 0 1 0 30 38.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="club">
    <path class="sh" d="M31.18 3.17 A2 2 0 0 1 34.82 4.83 L21.22 34.83 A2 2 0 0 1 17.58 33.17 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M31.18 3.17 A2 2 0 0 1 34.82 4.83 L21.22 34.83 A2 2 0 0 1 17.58 33.17 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22 32 L16 44 H8 C3 44 3 37 8 36 L17.4 30.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 32 L16 44 H8 C3 44 3 37 8 36 L17.4 30.4 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ball">
    <path class="gap" d="M30 38.6 A5 5 0 1 0 40 38.6 A5 5 0 1 0 30 38.6 Z"/>
    <path d="M30 38.6 A5 5 0 1 0 40 38.6 A5 5 0 1 0 30 38.6 Z"/>
    </g>
    <g data-part="club">
    <path class="gap" d="M31.18 3.17 A2 2 0 0 1 34.82 4.83 L21.22 34.83 A2 2 0 0 1 17.58 33.17 Z"/>
    <path d="M31.18 3.17 A2 2 0 0 1 34.82 4.83 L21.22 34.83 A2 2 0 0 1 17.58 33.17 Z"/>
    <path class="gap" d="M22 32 L16 44 H8 C3 44 3 37 8 36 L17.4 30.4 Z"/>
    <path d="M22 32 L16 44 H8 C3 44 3 37 8 36 L17.4 30.4 Z"/>
    </g>`,
  line: `
    <g data-part="ball">
    <path class="s ac" d="M30 38.6 A5 5 0 1 0 40 38.6 A5 5 0 1 0 30 38.6 Z"/>
    </g>
    <g data-part="club">
    <path class="s" d="M31.18 3.17 A2 2 0 0 1 34.82 4.83 L21.22 34.83 A2 2 0 0 1 17.58 33.17 Z"/>
    <path class="s" d="M22 32 L16 44 H8 C3 44 3 37 8 36 L17.4 30.4 Z"/>
    </g>`,
  pen: { 1: "M33.21 3.54 L19.19 34.46", 2: [36.2, 6.2] },
  parts: { ball: null, club: null },
  motion: [
    { verb: "ring", part: "club", pivot: [33, 5], amp: 12, cycles: 1, tone: "none", sfx: "click" },
    { verb: "slide", part: "ball", by: [4, 0], hold: 50, sfx: "none", delay: 100 },
  ],
};
