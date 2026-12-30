// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baseball-bat", label: "Baseball bat", group: "Sports", story: "Cracks it out of the park", color: "#C98A3A", accent: "#FF5263",
  body: "wood", size: 0.9,
  glass: { front: ["bat"], back: ["ball"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ball">
    <path class="sh" d="M4.4 14 A6.6 6.6 0 1 0 17.6 14 A6.6 6.6 0 1 0 4.4 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M4.4 14 A6.6 6.6 0 1 0 17.6 14 A6.6 6.6 0 1 0 4.4 14 Z" fill="#FF5263"/>
    </g>
    <g data-part="bat">
    <path class="sh" d="M38.4 6.84 A5.6 5.6 40 0 1 39.22 14.58 C30.86 24.54 23.73 28.99 15.55 37.8 L16.78 38.83 A2.4 2.4 40 0 1 13.57 42.66 L7.44 37.52 A2.4 2.4 40 0 1 10.65 33.69 L11.88 34.71 C19.13 25.14 22.28 17.34 30.64 7.38 A5.6 5.6 40 0 1 38.4 6.84 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M38.4 6.84 A5.6 5.6 40 0 1 39.22 14.58 C30.86 24.54 23.73 28.99 15.55 37.8 L16.78 38.83 A2.4 2.4 40 0 1 13.57 42.66 L7.44 37.52 A2.4 2.4 40 0 1 10.65 33.69 L11.88 34.71 C19.13 25.14 22.28 17.34 30.64 7.38 A5.6 5.6 40 0 1 38.4 6.84 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ball">
    <path class="gap" d="M4.4 14 A6.6 6.6 0 1 0 17.6 14 A6.6 6.6 0 1 0 4.4 14 Z"/>
    <path d="M4.4 14 A6.6 6.6 0 1 0 17.6 14 A6.6 6.6 0 1 0 4.4 14 Z"/>
    </g>
    <g data-part="bat">
    <path class="gap" d="M38.4 6.84 A5.6 5.6 40 0 1 39.22 14.58 C30.86 24.54 23.73 28.99 15.55 37.8 L16.78 38.83 A2.4 2.4 40 0 1 13.57 42.66 L7.44 37.52 A2.4 2.4 40 0 1 10.65 33.69 L11.88 34.71 C19.13 25.14 22.28 17.34 30.64 7.38 A5.6 5.6 40 0 1 38.4 6.84 Z"/>
    <path d="M38.4 6.84 A5.6 5.6 40 0 1 39.22 14.58 C30.86 24.54 23.73 28.99 15.55 37.8 L16.78 38.83 A2.4 2.4 40 0 1 13.57 42.66 L7.44 37.52 A2.4 2.4 40 0 1 10.65 33.69 L11.88 34.71 C19.13 25.14 22.28 17.34 30.64 7.38 A5.6 5.6 40 0 1 38.4 6.84 Z"/>
    </g>`,
  line: `
    <g data-part="ball">
    <path class="s ac" d="M4.4 14 A6.6 6.6 0 1 0 17.6 14 A6.6 6.6 0 1 0 4.4 14 Z"/>
    </g>
    <g data-part="bat">
    <path class="s" d="M38.4 6.84 A5.6 5.6 40 0 1 39.22 14.58 C30.86 24.54 23.73 28.99 15.55 37.8 L16.78 38.83 A2.4 2.4 40 0 1 13.57 42.66 L7.44 37.52 A2.4 2.4 40 0 1 10.65 33.69 L11.88 34.71 C19.13 25.14 22.28 17.34 30.64 7.38 A5.6 5.6 40 0 1 38.4 6.84 Z"/>
    </g>`,
  pen: { 1: [10.4, 7.4] },
  parts: { ball: null, bat: null },
  motion: [
    { verb: "ring", part: "bat", pivot: [10, 42], amp: 14, cycles: 1, tone: "none", sfx: "chop" },
    { verb: "slide", part: "ball", by: [-3, -3], hold: 50, sfx: "none", delay: 80 },
  ],
};
