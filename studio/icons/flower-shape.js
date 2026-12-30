// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flower-shape", label: "Flower shape", group: "Basic shapes", story: "Petals spin", color: "#FF6FA5",
  body: "plant", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M33.7 18.4 A8.9 8.9 0 1 1 33.7 29.6 A8.9 8.9 0 1 1 24 35.2 A8.9 8.9 0 1 1 14.3 29.6 A8.9 8.9 0 1 1 14.3 18.4 A8.9 8.9 0 1 1 24 12.8 A8.9 8.9 0 1 1 33.7 18.4 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M33.7 18.4 A8.9 8.9 0 1 1 33.7 29.6 A8.9 8.9 0 1 1 24 35.2 A8.9 8.9 0 1 1 14.3 29.6 A8.9 8.9 0 1 1 14.3 18.4 A8.9 8.9 0 1 1 24 12.8 A8.9 8.9 0 1 1 33.7 18.4 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M33.7 18.4 A8.9 8.9 0 1 1 33.7 29.6 A8.9 8.9 0 1 1 24 35.2 A8.9 8.9 0 1 1 14.3 29.6 A8.9 8.9 0 1 1 14.3 18.4 A8.9 8.9 0 1 1 24 12.8 A8.9 8.9 0 1 1 33.7 18.4 Z"/>
    <path d="M33.7 18.4 A8.9 8.9 0 1 1 33.7 29.6 A8.9 8.9 0 1 1 24 35.2 A8.9 8.9 0 1 1 14.3 29.6 A8.9 8.9 0 1 1 14.3 18.4 A8.9 8.9 0 1 1 24 12.8 A8.9 8.9 0 1 1 33.7 18.4 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M33.7 18.4 A8.9 8.9 0 1 1 33.7 29.6 A8.9 8.9 0 1 1 24 35.2 A8.9 8.9 0 1 1 14.3 29.6 A8.9 8.9 0 1 1 14.3 18.4 A8.9 8.9 0 1 1 24 12.8 A8.9 8.9 0 1 1 33.7 18.4 Z"/>
    </g>`,
  pen: { 0: [245, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "spin", part: "shape", pivot: [24, 24], turns: 1, duration: 1000, sfx: "round" },
  ],
};
