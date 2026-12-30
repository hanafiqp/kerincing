// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "license-plate", label: "License plate", group: "Car parts", story: "Reads you by number", color: "#4A90FF",
  body: "metal", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="plate">
    <path class="sh" d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z" fill="#4A90FF"/>
    <path d="M11 18.6 L11 29.4 M18 18.6 L18 24 L23 24 M23 18.6 L23 29.4 M30 18.6 L37 18.6 L32.6 29.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="plate">
    <path class="gap" d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z"/>
    <path d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z"/>
    <path class="ko" d="M10.88 18.6 Q9.38 18.6 9.38 20.1 L9.38 27.9 Q9.38 29.4 10.88 29.4 L11.12 29.4 Q12.62 29.4 12.62 27.9 L12.62 20.1 Q12.62 18.6 11.12 18.6 Z"/>
    <path class="ko" d="M17.88 18.6 Q16.38 18.6 16.38 20.1 L16.38 24.82 Q16.38 25.62 17.18 25.62 L21.5 25.62 Q23 25.62 23 24.12 L23 23.88 Q23 22.38 21.5 22.38 L20.42 22.38 Q19.62 22.38 19.62 21.58 L19.62 20.1 Q19.62 18.6 18.12 18.6 Z"/>
    <path class="ko" d="M22.88 18.6 Q21.38 18.6 21.38 20.1 L21.38 27.9 Q21.38 29.4 22.88 29.4 L23.12 29.4 Q24.62 29.4 24.62 27.9 L24.62 20.1 Q24.62 18.6 23.12 18.6 Z"/>
    <path class="ko" d="M30 18.72 Q30 20.22 31.5 20.22 L33.79 20.22 Q34.59 20.22 34.29 20.96 L31.67 27.4 Q31.1 28.79 32.49 29.35 L32.71 29.45 Q34.1 30.01 34.67 28.62 L39.11 17.72 Q39.41 16.98 38.61 16.98 L31.5 16.98 Q30 16.98 30 18.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="plate">
    <path class="s" d="M8 12 H40 A5 5 0 0 1 45 17 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V17 A5 5 0 0 1 8 12 Z"/>
    <path d="M11 18.6 L11 29.4 M18 18.6 L18 24 L23 24 M23 18.6 L23 29.4 M30 18.6 L37 18.6 L32.6 29.4"/>
    </g>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { all: null, plate: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "rattle" },
  ],
};
