// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tax-form", label: "Tax form", group: "Business papers", story: "Once a year, every year", color: "#FF5263", accent: "#26315C",
  body: "paper", size: 0.5,
  glass: { front: ["stamp"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#FF5263"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="stamp">
    <path class="sh" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#26315C"/>
    <path d="M39 30 L31 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="31.4" cy="30.6" r="2" fill="#fff"/>
    <circle cx="38.6" cy="37.4" r="2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    <path class="ko" d="M11 27.74 Q11 29.44 12.7 29.44 L15.3 29.44 Q17 29.44 17 27.74 L17 27.46 Q17 25.76 15.3 25.76 L12.7 25.76 Q11 25.76 11 27.46 Z"/>
    </g>
    <g data-part="stamp">
    <path class="gap" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path class="ko" d="M38.92 29.92 Q37.85 28.85 36.79 29.92 L30.92 35.79 Q29.85 36.85 30.92 37.92 L31.08 38.08 Q32.15 39.15 33.21 38.08 L39.08 32.21 Q40.15 31.15 39.08 30.08 Z"/>
    <circle class="ko" cx="31.4" cy="30.6" r="2"/>
    <circle class="ko" cx="38.6" cy="37.4" r="2"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6"/>
    </g>
    <g data-part="stamp">
    <path class="s ac" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M39 30 L31 38"/>
    <circle class="dot" cx="31.4" cy="30.6" r="1.7"/>
    <circle class="dot" cx="38.6" cy="37.4" r="1.7"/>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { page: null, stamp: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "stamp", scale: 1.14, sfx: "percent", delay: 130 },
  ],
};
