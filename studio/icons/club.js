// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "club", label: "Club", group: "Basic shapes", story: "Flips like a card", color: "#2FC274",
  body: "paper", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M24 3.6 A9.4 9.4 0 0 1 32.2 17.6 A9.4 9.4 0 1 1 27.4 32.8 C27.6 37.4 29.2 40.4 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.4 20.4 37.4 20.6 32.8 A9.4 9.4 0 1 1 15.8 17.6 A9.4 9.4 0 0 1 24 3.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 3.6 A9.4 9.4 0 0 1 32.2 17.6 A9.4 9.4 0 1 1 27.4 32.8 C27.6 37.4 29.2 40.4 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.4 20.4 37.4 20.6 32.8 A9.4 9.4 0 1 1 15.8 17.6 A9.4 9.4 0 0 1 24 3.6 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M24 3.6 A9.4 9.4 0 0 1 32.2 17.6 A9.4 9.4 0 1 1 27.4 32.8 C27.6 37.4 29.2 40.4 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.4 20.4 37.4 20.6 32.8 A9.4 9.4 0 1 1 15.8 17.6 A9.4 9.4 0 0 1 24 3.6 Z"/>
    <path d="M24 3.6 A9.4 9.4 0 0 1 32.2 17.6 A9.4 9.4 0 1 1 27.4 32.8 C27.6 37.4 29.2 40.4 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.4 20.4 37.4 20.6 32.8 A9.4 9.4 0 1 1 15.8 17.6 A9.4 9.4 0 0 1 24 3.6 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M24 3.6 A9.4 9.4 0 0 1 32.2 17.6 A9.4 9.4 0 1 1 27.4 32.8 C27.6 37.4 29.2 40.4 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.4 20.4 37.4 20.6 32.8 A9.4 9.4 0 1 1 15.8 17.6 A9.4 9.4 0 0 1 24 3.6 Z"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 24], amp: 12, cycles: 1, tone: "none", sfx: "card" },
  ],
};
