// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "robot-vacuum", label: "Robot vacuum", group: "Home & furniture", story: "Bumps and turns", color: "#7C8DB5", accent: "#2FC274",
  body: "plastic", size: 2,
  glass: { front: ["body"], back: ["button"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#7C8DB5"/>
    <path d="M9.9 18.87 L11.8 15.28 L14.58 12.32 L18.06 10.23 L21.97 9.14 L26.03 9.14 L29.94 10.23 L33.42 12.32 L36.2 15.28 L38.1 18.87" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="button">
    <path class="sh" d="M18 26 A6 6 0 1 0 30 26 A6 6 0 1 0 18 26 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M18 26 A6 6 0 1 0 30 26 A6 6 0 1 0 18 26 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path class="ko" d="M10.01 18.93 Q11.34 19.62 12.04 18.3 L12.75 16.94 Q13.13 16.23 13.68 15.65 L15.06 14.18 Q15.61 13.6 16.29 13.18 L18.02 12.14 Q18.71 11.73 19.48 11.51 L21.42 10.97 Q22.19 10.76 22.99 10.76 L25.01 10.76 Q25.81 10.76 26.58 10.97 L28.52 11.51 Q29.29 11.73 29.98 12.14 L31.71 13.18 Q32.39 13.6 32.94 14.18 L34.32 15.65 Q34.87 16.23 35.25 16.94 L35.96 18.3 Q36.66 19.62 37.99 18.93 L38.2 18.81 Q39.53 18.11 38.83 16.79 L37.91 15.03 Q37.53 14.33 36.98 13.74 L34.99 11.63 Q34.44 11.05 33.76 10.64 L31.27 9.14 Q30.59 8.73 29.82 8.51 L27.02 7.73 Q26.25 7.52 25.45 7.52 L22.55 7.52 Q21.75 7.52 20.98 7.73 L18.18 8.51 Q17.41 8.73 16.73 9.14 L14.24 10.64 Q13.56 11.05 13.01 11.63 L11.02 13.74 Q10.47 14.33 10.09 15.03 L9.17 16.79 Q8.47 18.11 9.8 18.81 Z"/>
    </g>
    <g data-part="button">
    <path class="gap" d="M18 26 A6 6 0 1 0 30 26 A6 6 0 1 0 18 26 Z"/>
    <path d="M18 26 A6 6 0 1 0 30 26 A6 6 0 1 0 18 26 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M9.9 18.87 L11.8 15.28 L14.58 12.32 L18.06 10.23 L21.97 9.14 L26.03 9.14 L29.94 10.23 L33.42 12.32 L36.2 15.28 L38.1 18.87"/>
    </g>
    <g data-part="button">
    <path class="s ac" d="M18 26 A6 6 0 1 0 30 26 A6 6 0 1 0 18 26 Z"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { body: null, button: null },
  motion: [
    { verb: "spin", part: "body", pivot: [24, 24], turns: 0.25, duration: 620, sfx: "motor" },
    { verb: "pop", part: "button", scale: 1.2, sfx: "none", delay: 160 },
  ],
};
