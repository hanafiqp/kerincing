// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "modem", label: "Modem", group: "Gadgets", story: "Lights settle down", color: "#5B6BD6", accent: "#A3B1CC",
  body: "plastic", size: 0.6,
  glass: { front: ["box"], back: ["horns"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="horns">
    <path class="sh" d="M8.8 5 A2.2 2.2 0 0 1 13.2 5 L13.2 24 A2.2 2.2 0 0 1 8.8 24 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8.8 5 A2.2 2.2 0 0 1 13.2 5 L13.2 24 A2.2 2.2 0 0 1 8.8 24 Z" fill="#A3B1CC"/>
    <path class="sh" d="M34.8 5 A2.2 2.2 0 0 1 39.2 5 L39.2 24 A2.2 2.2 0 0 1 34.8 24 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M34.8 5 A2.2 2.2 0 0 1 39.2 5 L39.2 24 A2.2 2.2 0 0 1 34.8 24 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M8.6 23 H39.4 A5 5 0 0 1 44.4 28 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V28 A5 5 0 0 1 8.6 23 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M8.6 23 H39.4 A5 5 0 0 1 44.4 28 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V28 A5 5 0 0 1 8.6 23 Z" fill="#5B6BD6"/>
    <path d="M32 32.6 L38 32.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="11" cy="32.6" r="2.2" fill="#fff"/>
    <circle cx="18" cy="32.6" r="2.2" fill="#fff"/>
    <circle cx="25" cy="32.6" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="horns">
    <path class="gap" d="M8.8 5 A2.2 2.2 0 0 1 13.2 5 L13.2 24 A2.2 2.2 0 0 1 8.8 24 Z"/>
    <path d="M8.8 5 A2.2 2.2 0 0 1 13.2 5 L13.2 24 A2.2 2.2 0 0 1 8.8 24 Z"/>
    <path class="gap" d="M34.8 5 A2.2 2.2 0 0 1 39.2 5 L39.2 24 A2.2 2.2 0 0 1 34.8 24 Z"/>
    <path d="M34.8 5 A2.2 2.2 0 0 1 39.2 5 L39.2 24 A2.2 2.2 0 0 1 34.8 24 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M8.6 23 H39.4 A5 5 0 0 1 44.4 28 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V28 A5 5 0 0 1 8.6 23 Z"/>
    <path d="M8.6 23 H39.4 A5 5 0 0 1 44.4 28 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V28 A5 5 0 0 1 8.6 23 Z"/>
    <path class="ko" d="M32 32.72 Q32 34.22 33.5 34.22 L36.5 34.22 Q38 34.22 38 32.72 L38 32.48 Q38 30.98 36.5 30.98 L33.5 30.98 Q32 30.98 32 32.48 Z"/>
    <circle class="ko" cx="11" cy="32.6" r="2.2"/>
    <circle class="ko" cx="18" cy="32.6" r="2.2"/>
    <circle class="ko" cx="25" cy="32.6" r="2.2"/>
    </g>`,
  line: `
    <g data-part="horns">
    <path class="s ac" d="M8.8 5 A2.2 2.2 0 0 1 13.2 5 L13.2 24 A2.2 2.2 0 0 1 8.8 24 Z"/>
    <path class="s ac" d="M34.8 5 A2.2 2.2 0 0 1 39.2 5 L39.2 24 A2.2 2.2 0 0 1 34.8 24 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M8.6 23 H39.4 A5 5 0 0 1 44.4 28 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V28 A5 5 0 0 1 8.6 23 Z"/>
    <path d="M32 32.6 L38 32.6"/>
    <circle class="dot" cx="11" cy="32.6" r="1.87"/>
    <circle class="dot" cx="18" cy="32.6" r="1.87"/>
    <circle class="dot" cx="25" cy="32.6" r="1.87"/>
    </g>`,
  pen: { 0: "M11 4.3 L11 24.7", 1: "M37 4.3 L37 24.7", 2: [36.2, 7.4] },
  parts: { horns: null, box: null },
  motion: [
    { verb: "press", part: "box", depth: 1.8, sfx: "beep" },
  ],
};
