// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dns", label: "DNS", group: "Infrastructure", story: "Turns a name into a number", color: "#2FC274", accent: "#5B6BD6",
  body: "ui", size: 0.6,
  glass: { front: ["globe"], back: ["plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="globe">
    <path class="sh" d="M10.4 17 A13.6 13.6 0 1 0 37.6 17 A13.6 13.6 0 1 0 10.4 17 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10.4 17 A13.6 13.6 0 1 0 37.6 17 A13.6 13.6 0 1 0 10.4 17 Z" fill="#2FC274"/>
    <path d="M11 17 L37 17 M24 4.4 L24 29.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="plate">
    <path class="sh" d="M8 30 H40 A4 4 0 0 1 44 34 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V34 A4 4 0 0 1 8 30 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M8 30 H40 A4 4 0 0 1 44 34 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V34 A4 4 0 0 1 8 30 Z" fill="#5B6BD6"/>
    <circle cx="12" cy="37" r="2.2" fill="#fff"/>
    <circle cx="20" cy="37" r="2.2" fill="#fff"/>
    <circle cx="28" cy="37" r="2.2" fill="#fff"/>
    <circle cx="36" cy="37" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="globe">
    <path class="gap" d="M10.4 17 A13.6 13.6 0 1 0 37.6 17 A13.6 13.6 0 1 0 10.4 17 Z"/>
    <path d="M10.4 17 A13.6 13.6 0 1 0 37.6 17 A13.6 13.6 0 1 0 10.4 17 Z"/>
    <path class="ko" d="M11 17.1 Q11 18.4 12.3 18.4 L35.7 18.4 Q37 18.4 37 17.1 L37 16.9 Q37 15.6 35.7 15.6 L12.3 15.6 Q11 15.6 11 16.9 Z"/>
    <path class="ko" d="M23.9 4.4 Q22.6 4.4 22.6 5.7 L22.6 28.3 Q22.6 29.6 23.9 29.6 L24.1 29.6 Q25.4 29.6 25.4 28.3 L25.4 5.7 Q25.4 4.4 24.1 4.4 Z"/>
    </g>
    <g data-part="plate">
    <path class="gap" d="M8 30 H40 A4 4 0 0 1 44 34 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V34 A4 4 0 0 1 8 30 Z"/>
    <path d="M8 30 H40 A4 4 0 0 1 44 34 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V34 A4 4 0 0 1 8 30 Z"/>
    <circle class="ko" cx="12" cy="37" r="2.2"/>
    <circle class="ko" cx="20" cy="37" r="2.2"/>
    <circle class="ko" cx="28" cy="37" r="2.2"/>
    <circle class="ko" cx="36" cy="37" r="2.2"/>
    </g>`,
  line: `
    <g data-part="globe">
    <path class="s" d="M10.4 17 A13.6 13.6 0 1 0 37.6 17 A13.6 13.6 0 1 0 10.4 17 Z"/>
    <path d="M11 17 L37 17 M24 4.4 L24 29.6"/>
    </g>
    <g data-part="plate">
    <path class="s ac" d="M8 30 H40 A4 4 0 0 1 44 34 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V34 A4 4 0 0 1 8 30 Z"/>
    <circle class="dot" cx="12" cy="37" r="1.87"/>
    <circle class="dot" cx="20" cy="37" r="1.87"/>
    <circle class="dot" cx="28" cy="37" r="1.87"/>
    <circle class="dot" cx="36" cy="37" r="1.87"/>
    </g>`,
  pen: { 0: [50, 6.3], 2: [35, 7.1] },
  parts: { globe: null, plate: null },
  motion: [
    { verb: "press", part: "plate", depth: 1.6, sfx: "query" },
    { verb: "pop", part: "globe", scale: 1.06, sfx: "none" },
  ],
};
