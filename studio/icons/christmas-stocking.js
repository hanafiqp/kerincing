// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "christmas-stocking", label: "Christmas stocking", group: "Holidays", story: "Something at the toe", color: "#FF5263", accent: "#2FC274",
  body: "cloth", size: 0.5,
  glass: { front: ["sock"], back: ["cuff"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sock">
    <path class="sh" d="M13 13 H33 V27 C33 32 30 34 26 36.4 L17 42.4 C11 46 4 42 4 36 C4 32 6 30 9 28 C12 26 13 24 13 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 13 H33 V27 C33 32 30 34 26 36.4 L17 42.4 C11 46 4 42 4 36 C4 32 6 30 9 28 C12 26 13 24 13 21 Z" fill="#FF5263"/>
    <path d="M14 22 L32 22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="cuff">
    <path class="sh" d="M13.6 4 H32.4 A3.6 3.6 0 0 1 36 7.6 V10.8 A3.6 3.6 0 0 1 32.4 14.4 H13.6 A3.6 3.6 0 0 1 10 10.8 V7.6 A3.6 3.6 0 0 1 13.6 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M13.6 4 H32.4 A3.6 3.6 0 0 1 36 7.6 V10.8 A3.6 3.6 0 0 1 32.4 14.4 H13.6 A3.6 3.6 0 0 1 10 10.8 V7.6 A3.6 3.6 0 0 1 13.6 4 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sock">
    <path class="gap" d="M13 13 H33 V27 C33 32 30 34 26 36.4 L17 42.4 C11 46 4 42 4 36 C4 32 6 30 9 28 C12 26 13 24 13 21 Z"/>
    <path d="M13 13 H33 V27 C33 32 30 34 26 36.4 L17 42.4 C11 46 4 42 4 36 C4 32 6 30 9 28 C12 26 13 24 13 21 Z"/>
    <path class="ko" d="M14 22.12 Q14 23.62 15.5 23.62 L30.5 23.62 Q32 23.62 32 22.12 L32 21.88 Q32 20.38 30.5 20.38 L15.5 20.38 Q14 20.38 14 21.88 Z"/>
    </g>
    <g data-part="cuff">
    <path class="gap" d="M13.6 4 H32.4 A3.6 3.6 0 0 1 36 7.6 V10.8 A3.6 3.6 0 0 1 32.4 14.4 H13.6 A3.6 3.6 0 0 1 10 10.8 V7.6 A3.6 3.6 0 0 1 13.6 4 Z"/>
    <path d="M13.6 4 H32.4 A3.6 3.6 0 0 1 36 7.6 V10.8 A3.6 3.6 0 0 1 32.4 14.4 H13.6 A3.6 3.6 0 0 1 10 10.8 V7.6 A3.6 3.6 0 0 1 13.6 4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sock">
    <path class="s" d="M13 13 H33 V27 C33 32 30 34 26 36.4 L17 42.4 C11 46 4 42 4 36 C4 32 6 30 9 28 C12 26 13 24 13 21 Z"/>
    <path d="M14 22 L32 22"/>
    </g>
    <g data-part="cuff">
    <path class="s ac" d="M13.6 4 H32.4 A3.6 3.6 0 0 1 36 7.6 V10.8 A3.6 3.6 0 0 1 32.4 14.4 H13.6 A3.6 3.6 0 0 1 10 10.8 V7.6 A3.6 3.6 0 0 1 13.6 4 Z"/>
    </g>
    </g>`,
  pen: { 0: [36.8, 7.1] },
  parts: { all: null, sock: "all", cuff: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 5], amp: 10, cycles: 2, tone: "none", sfx: "jingle" },
  ],
};
