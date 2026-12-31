// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-pepper", label: "Bell pepper", group: "Fruit basket", story: "Hollow and sweet", color: "#FF5263", accent: "#2FC274",
  body: "plant", size: 0.2,
  glass: { front: ["pepper"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M24.3 14 Q26.5 14 26.5 11.8 L26.5 10.32 Q26.5 8.32 28.15 7.2 L28.59 6.9 Q30.41 5.67 29.17 3.85 L28.83 3.35 Q27.59 1.53 25.77 2.77 L23.15 4.55 Q21.5 5.68 21.5 7.68 L21.5 11.8 Q21.5 14 23.7 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24.3 14 Q26.5 14 26.5 11.8 L26.5 10.32 Q26.5 8.32 28.15 7.2 L28.59 6.9 Q30.41 5.67 29.17 3.85 L28.83 3.35 Q27.59 1.53 25.77 2.77 L23.15 4.55 Q21.5 5.68 21.5 7.68 L21.5 11.8 Q21.5 14 23.7 14 Z" fill="#2FC274"/>
    </g>
    <g data-part="pepper">
    <path class="sh" d="M24 14 C28 10 40 9 42 20 C43 31 38 44 31 44 C28 44 26 42 24 42 C22 42 20 44 17 44 C10 44 5 31 6 20 C8 9 20 10 24 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 14 C28 10 40 9 42 20 C43 31 38 44 31 44 C28 44 26 42 24 42 C22 42 20 44 17 44 C10 44 5 31 6 20 C8 9 20 10 24 14 Z" fill="#FF5263"/>
    <path d="M24 19 L24 34 M13 20 L15 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M24.3 14 Q26.5 14 26.5 11.8 L26.5 10.32 Q26.5 8.32 28.15 7.2 L28.59 6.9 Q30.41 5.67 29.17 3.85 L28.83 3.35 Q27.59 1.53 25.77 2.77 L23.15 4.55 Q21.5 5.68 21.5 7.68 L21.5 11.8 Q21.5 14 23.7 14 Z"/>
    <path d="M24.3 14 Q26.5 14 26.5 11.8 L26.5 10.32 Q26.5 8.32 28.15 7.2 L28.59 6.9 Q30.41 5.67 29.17 3.85 L28.83 3.35 Q27.59 1.53 25.77 2.77 L23.15 4.55 Q21.5 5.68 21.5 7.68 L21.5 11.8 Q21.5 14 23.7 14 Z"/>
    </g>
    <g data-part="pepper">
    <path class="gap" d="M24 14 C28 10 40 9 42 20 C43 31 38 44 31 44 C28 44 26 42 24 42 C22 42 20 44 17 44 C10 44 5 31 6 20 C8 9 20 10 24 14 Z"/>
    <path d="M24 14 C28 10 40 9 42 20 C43 31 38 44 31 44 C28 44 26 42 24 42 C22 42 20 44 17 44 C10 44 5 31 6 20 C8 9 20 10 24 14 Z"/>
    <path class="ko" d="M23.88 19 Q22.38 19 22.38 20.5 L22.38 32.5 Q22.38 34 23.88 34 L24.12 34 Q25.62 34 25.62 32.5 L25.62 20.5 Q25.62 19 24.12 19 Z"/>
    <path class="ko" d="M12.88 20.02 Q11.41 20.32 11.71 21.79 L13.12 28.85 Q13.41 30.32 14.88 30.02 L15.12 29.98 Q16.59 29.68 16.29 28.21 L14.88 21.15 Q14.59 19.68 13.12 19.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M24.3 14 Q26.5 14 26.5 11.8 L26.5 10.32 Q26.5 8.32 28.15 7.2 L28.59 6.9 Q30.41 5.67 29.17 3.85 L28.83 3.35 Q27.59 1.53 25.77 2.77 L23.15 4.55 Q21.5 5.68 21.5 7.68 L21.5 11.8 Q21.5 14 23.7 14 Z"/>
    </g>
    <g data-part="pepper">
    <path class="s" d="M24 14 C28 10 40 9 42 20 C43 31 38 44 31 44 C28 44 26 42 24 42 C22 42 20 44 17 44 C10 44 5 31 6 20 C8 9 20 10 24 14 Z"/>
    <path d="M24 19 L24 34 M13 20 L15 30"/>
    </g>
    </g>`,
  pen: { 0: "M24 14 L24 10 Q24 7 26.48 5.31 L29 3.6", 1: [17, 7.4] },
  parts: { all: null, stem: "all", pepper: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "crunch" },
  ],
};
