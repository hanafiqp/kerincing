// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "telescope-dish", label: "Telescope dish", group: "Science", story: "Dish listens to the sky", color: "#7C8DB5", accent: "#5B7CFF",
  body: "metal", size: 4,
  glass: { front: ["dish"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M17 44.6 L24 28 L31 44.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M17 44.6 L24 28 L31 44.6 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="dish">
    <path class="sh" d="M6.82 7.39 Q6.6 5.4 8.28 6.49 L38.92 26.31 Q40.6 27.4 39.14 28.77 L37.3 30.5 Q34 33.6 29.5 33.09 L27 32.8 Q20 32 15.41 26.65 L12.13 22.81 Q8 18 7.3 11.7 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6.82 7.39 Q6.6 5.4 8.28 6.49 L38.92 26.31 Q40.6 27.4 39.14 28.77 L37.3 30.5 Q34 33.6 29.5 33.09 L27 32.8 Q20 32 15.41 26.65 L12.13 22.81 Q8 18 7.3 11.7 Z" fill="#7C8DB5"/>
    <path class="sh" d="M25.25 18.15 A1.7 1.7 0 0 1 22.75 15.85 L31.35 6.45 A1.7 1.7 0 0 1 33.85 8.75 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M25.25 18.15 A1.7 1.7 0 0 1 22.75 15.85 L31.35 6.45 A1.7 1.7 0 0 1 33.85 8.75 Z" fill="#7C8DB5"/>
    <path class="sh" d="M30.2 6.4 A3.8 3.8 0 1 0 37.8 6.4 A3.8 3.8 0 1 0 30.2 6.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M30.2 6.4 A3.8 3.8 0 1 0 37.8 6.4 A3.8 3.8 0 1 0 30.2 6.4 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M17 44.6 L24 28 L31 44.6 Z"/>
    <path d="M17 44.6 L24 28 L31 44.6 Z"/>
    </g>
    <g data-part="dish">
    <path class="gap" d="M6.82 7.39 Q6.6 5.4 8.28 6.49 L38.92 26.31 Q40.6 27.4 39.14 28.77 L37.3 30.5 Q34 33.6 29.5 33.09 L27 32.8 Q20 32 15.41 26.65 L12.13 22.81 Q8 18 7.3 11.7 Z"/>
    <path d="M6.82 7.39 Q6.6 5.4 8.28 6.49 L38.92 26.31 Q40.6 27.4 39.14 28.77 L37.3 30.5 Q34 33.6 29.5 33.09 L27 32.8 Q20 32 15.41 26.65 L12.13 22.81 Q8 18 7.3 11.7 Z"/>
    <path class="gap" d="M25.25 18.15 A1.7 1.7 0 0 1 22.75 15.85 L31.35 6.45 A1.7 1.7 0 0 1 33.85 8.75 Z"/>
    <path d="M25.25 18.15 A1.7 1.7 0 0 1 22.75 15.85 L31.35 6.45 A1.7 1.7 0 0 1 33.85 8.75 Z"/>
    <path class="gap" d="M30.2 6.4 A3.8 3.8 0 1 0 37.8 6.4 A3.8 3.8 0 1 0 30.2 6.4 Z"/>
    <path d="M30.2 6.4 A3.8 3.8 0 1 0 37.8 6.4 A3.8 3.8 0 1 0 30.2 6.4 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M17 44.6 L24 28 L31 44.6 Z"/>
    </g>
    <g data-part="dish">
    <path class="s" d="M6.82 7.39 Q6.6 5.4 8.28 6.49 L38.92 26.31 Q40.6 27.4 39.14 28.77 L37.3 30.5 Q34 33.6 29.5 33.09 L27 32.8 Q20 32 15.41 26.65 L12.13 22.81 Q8 18 7.3 11.7 Z"/>
    <path class="s" d="M25.25 18.15 A1.7 1.7 0 0 1 22.75 15.85 L31.35 6.45 A1.7 1.7 0 0 1 33.85 8.75 Z"/>
    <path class="s" d="M30.2 6.4 A3.8 3.8 0 1 0 37.8 6.4 A3.8 3.8 0 1 0 30.2 6.4 Z"/>
    </g>`,
  pen: { 1: [29.6, 6.5], 2: "M23.86 17.15 L32.74 7.45" },
  parts: { base: null, dish: null },
  motion: [
    { verb: "ring", part: "dish", pivot: [22, 28], amp: 9, cycles: 1, tone: "none", sfx: "reed" },
  ],
};
