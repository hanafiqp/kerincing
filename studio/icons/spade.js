// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spade", label: "Spade", group: "Basic shapes", story: "Flips like a card", color: "#5865F2",
  body: "paper", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M24 3.4 C27 9.6 42.6 17.2 42.6 27.4 A9 9 0 0 1 27.4 33.6 C27.6 38 29.2 40.6 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.6 20.4 38 20.6 33.6 A9 9 0 0 1 5.4 27.4 C5.4 17.2 21 9.6 24 3.4 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M24 3.4 C27 9.6 42.6 17.2 42.6 27.4 A9 9 0 0 1 27.4 33.6 C27.6 38 29.2 40.6 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.6 20.4 38 20.6 33.6 A9 9 0 0 1 5.4 27.4 C5.4 17.2 21 9.6 24 3.4 Z" fill="#5865F2"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M24 3.4 C27 9.6 42.6 17.2 42.6 27.4 A9 9 0 0 1 27.4 33.6 C27.6 38 29.2 40.6 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.6 20.4 38 20.6 33.6 A9 9 0 0 1 5.4 27.4 C5.4 17.2 21 9.6 24 3.4 Z"/>
    <path d="M24 3.4 C27 9.6 42.6 17.2 42.6 27.4 A9 9 0 0 1 27.4 33.6 C27.6 38 29.2 40.6 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.6 20.4 38 20.6 33.6 A9 9 0 0 1 5.4 27.4 C5.4 17.2 21 9.6 24 3.4 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M24 3.4 C27 9.6 42.6 17.2 42.6 27.4 A9 9 0 0 1 27.4 33.6 C27.6 38 29.2 40.6 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.6 20.4 38 20.6 33.6 A9 9 0 0 1 5.4 27.4 C5.4 17.2 21 9.6 24 3.4 Z"/>
    </g>`,
  pen: { 0: [12.8, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 24], amp: 12, cycles: 1, tone: "none", sfx: "card" },
  ],
};
