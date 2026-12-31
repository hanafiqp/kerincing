// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jewelry-dish", label: "Jewelry dish", group: "Everyday things", story: "Rings for the night", color: "#FF5C93", accent: "#FFBE2E",
  body: "ceramic", size: 0.3,
  glass: { front: ["dish"], back: ["ring"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ring">
    <path class="sh" d="M14 19 A10 10 0 1 0 34 19 A10 10 0 1 0 14 19 Z M24 13 A6 6 0 1 1 24 25 A6 6 0 1 1 24 13 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 19 A10 10 0 1 0 34 19 A10 10 0 1 0 14 19 Z M24 13 A6 6 0 1 1 24 25 A6 6 0 1 1 24 13 Z" fill="#FFBE2E"/>
    <path class="sh" d="M24 1.6 L29.6 6 L24 11.6 L18.4 6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 1.6 L29.6 6 L24 11.6 L18.4 6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="dish">
    <path class="sh" d="M4 27 H44 C43 37 36 41 30 41 H18 C12 41 5 37 4 27 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M4 27 H44 C43 37 36 41 30 41 H18 C12 41 5 37 4 27 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ring">
    <path class="gap" d="M14 19 A10 10 0 1 0 34 19 A10 10 0 1 0 14 19 Z M24 13 A6 6 0 1 1 24 25 A6 6 0 1 1 24 13 Z"/>
    <path d="M14 19 A10 10 0 1 0 34 19 A10 10 0 1 0 14 19 Z M24 13 A6 6 0 1 1 24 25 A6 6 0 1 1 24 13 Z"/>
    <path class="gap" d="M24 1.6 L29.6 6 L24 11.6 L18.4 6 Z"/>
    <path d="M24 1.6 L29.6 6 L24 11.6 L18.4 6 Z"/>
    </g>
    <g data-part="dish">
    <path class="gap" d="M4 27 H44 C43 37 36 41 30 41 H18 C12 41 5 37 4 27 Z"/>
    <path d="M4 27 H44 C43 37 36 41 30 41 H18 C12 41 5 37 4 27 Z"/>
    </g>`,
  line: `
    <g data-part="ring">
    <path class="s ac" d="M14 19 A10 10 0 1 0 34 19 A10 10 0 1 0 14 19 Z M24 13 A6 6 0 1 1 24 25 A6 6 0 1 1 24 13 Z"/>
    <path class="s ac" d="M24 1.6 L29.6 6 L24 11.6 L18.4 6 Z"/>
    </g>
    <g data-part="dish">
    <path class="s" d="M4 27 H44 C43 37 36 41 30 41 H18 C12 41 5 37 4 27 Z"/>
    </g>`,
  pen: { 0: "M25.11 11.12 L25.19 11.13 Q26 11.25 26.77 11.54 L26.84 11.57 Q27.54 11.83 28.17 12.22 Q28.81 12.61 29.36 13.12 L29.47 13.22 Q30.01 13.73 30.45 14.33 Q30.89 14.94 31.2 15.61 L31.33 15.89 Q31.58 16.43 31.72 17.01 Q31.87 17.59 31.92 18.18 L31.94 18.41 Q32 19.22 31.89 20.04 L31.88 20.11 Q31.78 20.85 31.54 21.56 Q31.3 22.27 30.93 22.91 L30.89 22.98 Q30.48 23.69 29.93 24.3 L29.88 24.36 Q29.39 24.91 28.79 25.36 Q28.19 25.81 27.52 26.14 L27.39 26.2 Q26.71 26.53 25.99 26.71 Q25.27 26.9 24.52 26.94 L24.45 26.95 Q23.63 26.99 22.81 26.87 Q22 26.75 21.23 26.46 L21.16 26.43 Q20.46 26.17 19.83 25.78 Q19.19 25.39 18.64 24.88 L18.59 24.83 Q17.99 24.27 17.51 23.6 L17.47 23.54 Q17.03 22.93 16.73 22.25 Q16.42 21.57 16.26 20.84 L16.19 20.55 Q16.06 19.97 16.03 19.37 Q16 18.78 16.08 18.18 L16.12 17.89 Q16.22 17.15 16.46 16.44 Q16.7 15.73 17.07 15.09 L17.11 15.02 Q17.52 14.31 18.07 13.7 L18.12 13.64 Q18.61 13.09 19.21 12.64 Q19.81 12.19 20.48 11.86 L20.55 11.83 Q21.29 11.47 22.08 11.28 L22.16 11.26 Q22.88 11.08 23.63 11.04 Q24.37 11.01 25.11 11.12 Z", 2: [31.4, 6.8] },
  parts: { ring: null, dish: null },
  motion: [
    { verb: "slide", part: "ring", by: [0, -3], hold: 50, sfx: "clink" },
  ],
};
