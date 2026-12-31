// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fruit-tart", label: "Fruit tart", group: "Snacks & sweets", story: "Crisp edge, soft heart", color: "#E0A04C", accent: "#FF5263",
  body: "food", size: 0.3,
  glass: { front: ["shell"], back: ["fruit"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shell">
    <path class="sh" d="M3 24 H45 L40 37 A4 4 0 0 1 36 40 H12 A4 4 0 0 1 8 37 Z" fill="#aa7c45" transform="translate(0 1.6)"/>
    <path d="M3 24 H45 L40 37 A4 4 0 0 1 36 40 H12 A4 4 0 0 1 8 37 Z" fill="#E0A04C"/>
    <path d="M15 30 L16 35 M24 30 L24 35 M33 30 L32 35" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M5.6 19 A6.4 6.4 0 1 0 18.4 19 A6.4 6.4 0 1 0 5.6 19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M5.6 19 A6.4 6.4 0 1 0 18.4 19 A6.4 6.4 0 1 0 5.6 19 Z" fill="#FF5263"/>
    <path class="sh" d="M29.6 19 A6.4 6.4 0 1 0 42.4 19 A6.4 6.4 0 1 0 29.6 19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M29.6 19 A6.4 6.4 0 1 0 42.4 19 A6.4 6.4 0 1 0 29.6 19 Z" fill="#FF5263"/>
    <path class="sh" d="M16 15 A8 8 0 1 0 32 15 A8 8 0 1 0 16 15 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M16 15 A8 8 0 1 0 32 15 A8 8 0 1 0 16 15 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shell">
    <path class="gap" d="M3 24 H45 L40 37 A4 4 0 0 1 36 40 H12 A4 4 0 0 1 8 37 Z"/>
    <path d="M3 24 H45 L40 37 A4 4 0 0 1 36 40 H12 A4 4 0 0 1 8 37 Z"/>
    <path class="ko" d="M14.88 30.02 Q13.41 30.32 13.71 31.79 L14.12 33.85 Q14.41 35.32 15.88 35.02 L16.12 34.98 Q17.59 34.68 17.29 33.21 L16.88 31.15 Q16.59 29.68 15.12 29.98 Z"/>
    <path class="ko" d="M23.88 30 Q22.38 30 22.38 31.5 L22.38 33.5 Q22.38 35 23.88 35 L24.12 35 Q25.62 35 25.62 33.5 L25.62 31.5 Q25.62 30 24.12 30 Z"/>
    <path class="ko" d="M32.88 29.98 Q31.41 29.68 31.12 31.15 L30.71 33.21 Q30.41 34.68 31.88 34.98 L32.12 35.02 Q33.59 35.32 33.88 33.85 L34.29 31.79 Q34.59 30.32 33.12 30.02 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M5.6 19 A6.4 6.4 0 1 0 18.4 19 A6.4 6.4 0 1 0 5.6 19 Z"/>
    <path d="M5.6 19 A6.4 6.4 0 1 0 18.4 19 A6.4 6.4 0 1 0 5.6 19 Z"/>
    <path class="gap" d="M29.6 19 A6.4 6.4 0 1 0 42.4 19 A6.4 6.4 0 1 0 29.6 19 Z"/>
    <path d="M29.6 19 A6.4 6.4 0 1 0 42.4 19 A6.4 6.4 0 1 0 29.6 19 Z"/>
    <path class="gap" d="M16 15 A8 8 0 1 0 32 15 A8 8 0 1 0 16 15 Z"/>
    <path d="M16 15 A8 8 0 1 0 32 15 A8 8 0 1 0 16 15 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shell">
    <path class="s" d="M3 24 H45 L40 37 A4 4 0 0 1 36 40 H12 A4 4 0 0 1 8 37 Z"/>
    <path d="M15 30 L16 35 M24 30 L24 35 M33 30 L32 35"/>
    </g>
    <g data-part="fruit">
    <path class="s ac" d="M5.6 19 A6.4 6.4 0 1 0 18.4 19 A6.4 6.4 0 1 0 5.6 19 Z"/>
    <path class="s ac" d="M29.6 19 A6.4 6.4 0 1 0 42.4 19 A6.4 6.4 0 1 0 29.6 19 Z"/>
    <path class="s ac" d="M16 15 A8 8 0 1 0 32 15 A8 8 0 1 0 16 15 Z"/>
    </g>
    </g>`,
  pen: { 0: [44, 7.2] },
  parts: { all: null, shell: "all", fruit: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crunch" },
  ],
};
