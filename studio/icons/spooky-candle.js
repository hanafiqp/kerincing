// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spooky-candle", label: "Spooky candle", group: "Holidays", story: "Wax runs down", color: "#8B5CF6", accent: "#FF8A3D",
  body: "food", size: 0.4,
  glass: { front: ["wax"], back: ["flame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flame">
    <path class="sh" d="M24 2.6 C29 7 31 11 29 15 C27 18.4 21 18.4 19 15 C17 11 20 7 24 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 2.6 C29 7 31 11 29 15 C27 18.4 21 18.4 19 15 C17 11 20 7 24 2.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="wax">
    <path class="sh" d="M13 23 A3 3 0 0 1 16 20 H32 A3 3 0 0 1 35 23 V44.4 H13 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M13 23 A3 3 0 0 1 16 20 H32 A3 3 0 0 1 35 23 V44.4 H13 Z" fill="#8B5CF6"/>
    <path d="M19 21.4 L19 29 M26 21.4 L26 34" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flame">
    <path class="gap" d="M24 2.6 C29 7 31 11 29 15 C27 18.4 21 18.4 19 15 C17 11 20 7 24 2.6 Z"/>
    <path d="M24 2.6 C29 7 31 11 29 15 C27 18.4 21 18.4 19 15 C17 11 20 7 24 2.6 Z"/>
    </g>
    <g data-part="wax">
    <path class="gap" d="M13 23 A3 3 0 0 1 16 20 H32 A3 3 0 0 1 35 23 V44.4 H13 Z"/>
    <path d="M13 23 A3 3 0 0 1 16 20 H32 A3 3 0 0 1 35 23 V44.4 H13 Z"/>
    <path class="ko" d="M18.87 21.4 Q17.27 21.4 17.27 23 L17.27 27.4 Q17.27 29 18.87 29 L19.13 29 Q20.73 29 20.73 27.4 L20.73 23 Q20.73 21.4 19.13 21.4 Z"/>
    <path class="ko" d="M25.87 21.4 Q24.27 21.4 24.27 23 L24.27 32.4 Q24.27 34 25.87 34 L26.13 34 Q27.73 34 27.73 32.4 L27.73 23 Q27.73 21.4 26.13 21.4 Z"/>
    </g>`,
  line: `
    <g data-part="flame">
    <path class="s ac" d="M24 2.6 C29 7 31 11 29 15 C27 18.4 21 18.4 19 15 C17 11 20 7 24 2.6 Z"/>
    </g>
    <g data-part="wax">
    <path class="s" d="M13 23 A3 3 0 0 1 16 20 H32 A3 3 0 0 1 35 23 V44.4 H13 Z"/>
    <path d="M19 21.4 L19 29 M26 21.4 L26 34"/>
    </g>`,
  pen: { 1: [27.2, 6.5] },
  parts: { flame: null, wax: null },
  motion: [
    { verb: "pop", part: "flame", scale: 1.2, sfx: "fire", beats: 2 },
  ],
};
