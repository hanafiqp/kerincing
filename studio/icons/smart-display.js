// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smart-display", label: "Smart display", group: "Gear & gadgets", story: "Good morning", color: "#4A90FF", accent: "#7C8DB5",
  body: "plastic", size: 0.8,
  glass: { front: ["screen"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M14 33 H34 L39 42 A1.8 1.8 0 0 1 37 44 H11 A1.8 1.8 0 0 1 9 42 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 33 H34 L39 42 A1.8 1.8 0 0 1 37 44 H11 A1.8 1.8 0 0 1 9 42 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="screen">
    <path class="sh" d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V28 A5 5 0 0 1 39.4 33 H8.6 A5 5 0 0 1 3.6 28 V10 A5 5 0 0 1 8.6 5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V28 A5 5 0 0 1 39.4 33 H8.6 A5 5 0 0 1 3.6 28 V10 A5 5 0 0 1 8.6 5 Z" fill="#4A90FF"/>
    <path d="M26 14 L37 14 M26 21 L33 21 M11 27 L20 27" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10 16 A5 5 0 1 0 20 16 A5 5 0 1 0 10 16 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M14 33 H34 L39 42 A1.8 1.8 0 0 1 37 44 H11 A1.8 1.8 0 0 1 9 42 Z"/>
    <path d="M14 33 H34 L39 42 A1.8 1.8 0 0 1 37 44 H11 A1.8 1.8 0 0 1 9 42 Z"/>
    </g>
    <g data-part="screen">
    <path class="gap" d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V28 A5 5 0 0 1 39.4 33 H8.6 A5 5 0 0 1 3.6 28 V10 A5 5 0 0 1 8.6 5 Z"/>
    <path d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V28 A5 5 0 0 1 39.4 33 H8.6 A5 5 0 0 1 3.6 28 V10 A5 5 0 0 1 8.6 5 Z"/>
    <path class="ko" d="M26 14.13 Q26 15.73 27.6 15.73 L35.4 15.73 Q37 15.73 37 14.13 L37 13.87 Q37 12.27 35.4 12.27 L27.6 12.27 Q26 12.27 26 13.87 Z"/>
    <path class="ko" d="M26 21.13 Q26 22.73 27.6 22.73 L31.4 22.73 Q33 22.73 33 21.13 L33 20.87 Q33 19.27 31.4 19.27 L27.6 19.27 Q26 19.27 26 20.87 Z"/>
    <path class="ko" d="M11 27.13 Q11 28.73 12.6 28.73 L18.4 28.73 Q20 28.73 20 27.13 L20 26.87 Q20 25.27 18.4 25.27 L12.6 25.27 Q11 25.27 11 26.87 Z"/>
    <path class="ko" d="M10 16 A5 5 0 1 0 20 16 A5 5 0 1 0 10 16 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M14 33 H34 L39 42 A1.8 1.8 0 0 1 37 44 H11 A1.8 1.8 0 0 1 9 42 Z"/>
    </g>
    <g data-part="screen">
    <path class="s" d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V28 A5 5 0 0 1 39.4 33 H8.6 A5 5 0 0 1 3.6 28 V10 A5 5 0 0 1 8.6 5 Z"/>
    <path d="M26 14 L37 14 M26 21 L33 21 M11 27 L20 27"/>
    <path class="s lt" d="M10 16 A5 5 0 1 0 20 16 A5 5 0 1 0 10 16 Z"/>
    </g>`,
  pen: { 1: [40.4, 7.4] },
  parts: { base: null, screen: null },
  motion: [
    { verb: "slide", part: "screen", by: [0, -2.4], hold: 50, sfx: "greet" },
  ],
};
