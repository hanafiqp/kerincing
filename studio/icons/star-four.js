// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-four", label: "Star four", group: "Basic shapes", story: "Twinkles", color: "#FFB020",
  body: "glass", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M24 2.8 C26.4 15 33 21.6 45.2 24 C33 26.4 26.4 33 24 45.2 C21.6 33 15 26.4 2.8 24 C15 21.6 21.6 15 24 2.8 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M24 2.8 C26.4 15 33 21.6 45.2 24 C33 26.4 26.4 33 24 45.2 C21.6 33 15 26.4 2.8 24 C15 21.6 21.6 15 24 2.8 Z" fill="#FFB020"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M24 2.8 C26.4 15 33 21.6 45.2 24 C33 26.4 26.4 33 24 45.2 C21.6 33 15 26.4 2.8 24 C15 21.6 21.6 15 24 2.8 Z"/>
    <path d="M24 2.8 C26.4 15 33 21.6 45.2 24 C33 26.4 26.4 33 24 45.2 C21.6 33 15 26.4 2.8 24 C15 21.6 21.6 15 24 2.8 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M24 2.8 C26.4 15 33 21.6 45.2 24 C33 26.4 26.4 33 24 45.2 C21.6 33 15 26.4 2.8 24 C15 21.6 21.6 15 24 2.8 Z"/>
    </g>`,
  pen: { 0: [14, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "pop", part: "shape", scale: 1.2, sfx: "sparkle" },
  ],
};
