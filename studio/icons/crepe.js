// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crepe", label: "Crepe", group: "Snacks & sweets", story: "Folded over fruit", color: "#FFBE2E", accent: "#FF5263",
  body: "food", size: 0.3,
  glass: { front: ["wrap"], back: ["fruit"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="fruit">
    <path class="sh" d="M7.6 12 A6.4 6.4 0 1 0 20.4 12 A6.4 6.4 0 1 0 7.6 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7.6 12 A6.4 6.4 0 1 0 20.4 12 A6.4 6.4 0 1 0 7.6 12 Z" fill="#FF5263"/>
    <path class="sh" d="M18.6 9.4 A6.4 6.4 0 1 0 31.4 9.4 A6.4 6.4 0 1 0 18.6 9.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18.6 9.4 A6.4 6.4 0 1 0 31.4 9.4 A6.4 6.4 0 1 0 18.6 9.4 Z" fill="#FF5263"/>
    <path class="sh" d="M29 13 A6 6 0 1 0 41 13 A6 6 0 1 0 29 13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M29 13 A6 6 0 1 0 41 13 A6 6 0 1 0 29 13 Z" fill="#FF5263"/>
    </g>
    <g data-part="wrap">
    <path class="sh" d="M5 16 C15 12 34 12 44 17 L26 44 A3 3 0 0 1 21 44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5 16 C15 12 34 12 44 17 L26 44 A3 3 0 0 1 21 44 Z" fill="#FFBE2E"/>
    <path d="M12 21 L30 22.6 L23 38" fill="none" stroke="#A9683A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="fruit">
    <path class="gap" d="M7.6 12 A6.4 6.4 0 1 0 20.4 12 A6.4 6.4 0 1 0 7.6 12 Z"/>
    <path d="M7.6 12 A6.4 6.4 0 1 0 20.4 12 A6.4 6.4 0 1 0 7.6 12 Z"/>
    <path class="gap" d="M18.6 9.4 A6.4 6.4 0 1 0 31.4 9.4 A6.4 6.4 0 1 0 18.6 9.4 Z"/>
    <path d="M18.6 9.4 A6.4 6.4 0 1 0 31.4 9.4 A6.4 6.4 0 1 0 18.6 9.4 Z"/>
    <path class="gap" d="M29 13 A6 6 0 1 0 41 13 A6 6 0 1 0 29 13 Z"/>
    <path d="M29 13 A6 6 0 1 0 41 13 A6 6 0 1 0 29 13 Z"/>
    </g>
    <g data-part="wrap">
    <path class="gap" d="M5 16 C15 12 34 12 44 17 L26 44 A3 3 0 0 1 21 44 Z"/>
    <path d="M5 16 C15 12 34 12 44 17 L26 44 A3 3 0 0 1 21 44 Z"/>
    <path class="ko" d="M11.99 21.11 Q11.87 22.51 13.26 22.63 L26.94 23.85 Q27.74 23.92 27.41 24.65 L22.2 36.1 Q21.62 37.37 22.9 37.95 L23.1 38.05 Q24.38 38.63 24.96 37.35 L31.93 22.01 Q32.26 21.28 31.46 21.21 L13.53 19.62 Q12.13 19.49 12.01 20.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="fruit">
    <path class="s ac" d="M7.6 12 A6.4 6.4 0 1 0 20.4 12 A6.4 6.4 0 1 0 7.6 12 Z"/>
    <path class="s ac" d="M18.6 9.4 A6.4 6.4 0 1 0 31.4 9.4 A6.4 6.4 0 1 0 18.6 9.4 Z"/>
    <path class="s ac" d="M29 13 A6 6 0 1 0 41 13 A6 6 0 1 0 29 13 Z"/>
    </g>
    <g data-part="wrap">
    <path class="s" d="M5 16 C15 12 34 12 44 17 L26 44 A3 3 0 0 1 21 44 Z"/>
    <path d="M12 21 L30 22.6 L23 38"/>
    </g>
    </g>`,
  pen: { 3: [48.2, 7.4] },
  parts: { all: null, fruit: "all", wrap: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
