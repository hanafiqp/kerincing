// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "accessibility", label: "Accessibility", group: "UI parts", story: "For everybody", color: "#4A90FF", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="disc">
    <path class="sh" d="M3 24 A21 21 0 1 0 45 24 A21 21 0 1 0 3 24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3 24 A21 21 0 1 0 45 24 A21 21 0 1 0 3 24 Z" fill="#4A90FF"/>
    <path d="M13.6 19 L24 21.4 L34.4 19 M24 21.4 L24 28 L18 37 M24 28 L30 37" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="12.8" r="3.7" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="disc">
    <path class="gap" d="M3 24 A21 21 0 1 0 45 24 A21 21 0 1 0 3 24 Z"/>
    <path d="M3 24 A21 21 0 1 0 45 24 A21 21 0 1 0 3 24 Z"/>
    <path class="ko" d="M13.56 19.16 Q13.11 21.1 15.06 21.55 L23.22 23.44 Q24 23.62 24.78 23.44 L32.94 21.55 Q34.89 21.1 34.44 19.16 L34.36 18.84 Q33.91 16.9 31.97 17.35 L24.78 19 Q24 19.18 23.22 19 L16.03 17.35 Q14.09 16.9 13.64 18.84 Z"/>
    <path class="ko" d="M23.84 21.4 Q21.84 21.4 21.84 23.4 L21.84 26.55 Q21.84 27.35 21.4 28.01 L17.31 34.14 Q16.2 35.8 17.87 36.91 L18.13 37.09 Q19.8 38.2 20.91 36.53 L25.72 29.32 Q26.16 28.65 26.16 27.85 L26.16 23.4 Q26.16 21.4 24.16 21.4 Z"/>
    <path class="ko" d="M23.87 28.09 Q22.2 29.2 23.31 30.86 L27.09 36.53 Q28.2 38.2 29.87 37.09 L30.13 36.91 Q31.8 35.8 30.69 34.14 L26.91 28.47 Q25.8 26.8 24.13 27.91 Z"/>
    <circle class="ko" cx="24" cy="12.8" r="3.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="disc">
    <path class="s" d="M3 24 A21 21 0 1 0 45 24 A21 21 0 1 0 3 24 Z"/>
    <path d="M13.6 19 L24 21.4 L34.4 19 M24 21.4 L24 28 L18 37 M24 28 L30 37"/>
    <circle class="dot" cx="24" cy="12.8" r="3.15"/>
    </g>
    </g>`,
  pen: { 0: [74.6, 7.4] },
  parts: { all: null, disc: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.06, sfx: "greet" },
  ],
};
