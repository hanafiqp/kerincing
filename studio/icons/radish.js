// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "radish", label: "Radish", group: "Fruit basket", story: "Pulled from the ground", color: "#FF5C93", accent: "#2FC274",
  body: "plant", size: 0.1,
  glass: { front: ["root"], back: ["leaves"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="leaves">
    <path class="sh" d="M24 19 C19.1 19.09 14.38 13.12 15.54 5.47 C22.93 7.78 26.23 14.64 24 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 19 C19.1 19.09 14.38 13.12 15.54 5.47 C22.93 7.78 26.23 14.64 24 19 Z" fill="#2FC274"/>
    <path class="sh" d="M24 19 C19.5 16.3 18.6 8.2 24 1.9 C29.4 8.2 28.5 16.3 24 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 19 C19.5 16.3 18.6 8.2 24 1.9 C29.4 8.2 28.5 16.3 24 19 Z" fill="#2FC274"/>
    <path class="sh" d="M24 19 C21.77 14.64 25.07 7.78 32.46 5.47 C33.62 13.12 28.9 19.09 24 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 19 C21.77 14.64 25.07 7.78 32.46 5.47 C33.62 13.12 28.9 19.09 24 19 Z" fill="#2FC274"/>
    </g>
    <g data-part="root">
    <path class="sh" d="M24 17 C33 17 38 22 38 28 C38 35 30 38 26 41 L24 46 L22 41 C18 38 10 35 10 28 C10 22 15 17 24 17 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 17 C33 17 38 22 38 28 C38 35 30 38 26 41 L24 46 L22 41 C18 38 10 35 10 28 C10 22 15 17 24 17 Z" fill="#FF5C93"/>
    <path d="M15.6 27.4 L15.78 25.65 L16.33 23.98 L17.2 22.46 L18.38 21.16 L19.8 20.13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="leaves">
    <path class="gap" d="M24 19 C19.1 19.09 14.38 13.12 15.54 5.47 C22.93 7.78 26.23 14.64 24 19 Z"/>
    <path d="M24 19 C19.1 19.09 14.38 13.12 15.54 5.47 C22.93 7.78 26.23 14.64 24 19 Z"/>
    <path class="gap" d="M24 19 C19.5 16.3 18.6 8.2 24 1.9 C29.4 8.2 28.5 16.3 24 19 Z"/>
    <path d="M24 19 C19.5 16.3 18.6 8.2 24 1.9 C29.4 8.2 28.5 16.3 24 19 Z"/>
    <path class="gap" d="M24 19 C21.77 14.64 25.07 7.78 32.46 5.47 C33.62 13.12 28.9 19.09 24 19 Z"/>
    <path d="M24 19 C21.77 14.64 25.07 7.78 32.46 5.47 C33.62 13.12 28.9 19.09 24 19 Z"/>
    </g>
    <g data-part="root">
    <path class="gap" d="M24 17 C33 17 38 22 38 28 C38 35 30 38 26 41 L24 46 L22 41 C18 38 10 35 10 28 C10 22 15 17 24 17 Z"/>
    <path d="M24 17 C33 17 38 22 38 28 C38 35 30 38 26 41 L24 46 L22 41 C18 38 10 35 10 28 C10 22 15 17 24 17 Z"/>
    <path class="ko" d="M16.42 27.49 Q17.21 27.57 17.29 26.78 L17.3 26.7 Q17.38 25.99 17.6 25.32 L17.6 25.32 Q17.81 24.65 18.17 24.03 L18.17 24.03 Q18.52 23.42 19 22.89 L19 22.89 Q19.47 22.37 20.04 21.95 L20.11 21.9 Q20.75 21.44 20.29 20.79 L19.41 19.59 Q18.85 18.81 18.07 19.38 L17.94 19.48 Q17.29 19.95 16.75 20.54 L16.42 20.91 Q15.89 21.51 15.49 22.2 L15.24 22.63 Q14.84 23.32 14.59 24.08 L14.44 24.55 Q14.19 25.31 14.11 26.11 L14.09 26.27 Q13.99 27.23 14.95 27.33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="leaves">
    <path class="s ac" d="M24 19 C19.1 19.09 14.38 13.12 15.54 5.47 C22.93 7.78 26.23 14.64 24 19 Z"/>
    <path class="s ac" d="M24 19 C19.5 16.3 18.6 8.2 24 1.9 C29.4 8.2 28.5 16.3 24 19 Z"/>
    <path class="s ac" d="M24 19 C21.77 14.64 25.07 7.78 32.46 5.47 C33.62 13.12 28.9 19.09 24 19 Z"/>
    </g>
    <g data-part="root">
    <path class="s" d="M24 17 C33 17 38 22 38 28 C38 35 30 38 26 41 L24 46 L22 41 C18 38 10 35 10 28 C10 22 15 17 24 17 Z"/>
    <path d="M15.6 27.4 L15.78 25.65 L16.33 23.98 L17.2 22.46 L18.38 21.16 L19.8 20.13"/>
    </g>
    </g>`,
  pen: { 0: "M24.21 16.33 L22.75 15.36 Q21.29 14.39 20.34 12.91 L16.28 6.54", 1: "M25.77 16.76 L24.96 15 Q24.15 13.25 24.14 11.31 L24.11 3.2", 2: "M26.5 18.02 L26.73 16.28 Q26.96 14.54 27.87 13.05 L31.82 6.6", 3: [11, 6.4] },
  parts: { all: null, leaves: "all", root: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "pop" },
  ],
};
