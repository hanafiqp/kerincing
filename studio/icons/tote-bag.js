// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tote-bag", label: "Tote bag", group: "Play & wonders", story: "Carries the market home", color: "#16B8C4", accent: "#FF8A3D",
  body: "cloth", size: 0.4,
  glass: { front: ["bag"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M15.4 20 Q17.2 20 17.2 18.2 L17.2 13.2 Q17.2 7.2 23.2 7.2 L24.8 7.2 Q30.8 7.2 30.8 13.2 L30.8 18.2 Q30.8 20 32.6 20 L33.4 20 Q35.2 20 35.2 18.2 L35.2 8.8 Q35.2 2.8 29.2 2.8 L18.8 2.8 Q12.8 2.8 12.8 8.8 L12.8 18.2 Q12.8 20 14.6 20 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15.4 20 Q17.2 20 17.2 18.2 L17.2 13.2 Q17.2 7.2 23.2 7.2 L24.8 7.2 Q30.8 7.2 30.8 13.2 L30.8 18.2 Q30.8 20 32.6 20 L33.4 20 Q35.2 20 35.2 18.2 L35.2 8.8 Q35.2 2.8 29.2 2.8 L18.8 2.8 Q12.8 2.8 12.8 8.8 L12.8 18.2 Q12.8 20 14.6 20 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bag">
    <path class="sh" d="M6 17 H42 L39.6 40 A4.6 4.6 0 0 1 35 44.4 H13 A4.6 4.6 0 0 1 8.4 40 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6 17 H42 L39.6 40 A4.6 4.6 0 0 1 35 44.4 H13 A4.6 4.6 0 0 1 8.4 40 Z" fill="#16B8C4"/>
    <path d="M24 37 C20.6 34.6 17 31.8 17 28.6 C17 24.4 22.2 23.6 24 27.4 C25.8 23.6 31 24.4 31 28.6 C31 31.8 27.4 34.6 24 37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M15.4 20 Q17.2 20 17.2 18.2 L17.2 13.2 Q17.2 7.2 23.2 7.2 L24.8 7.2 Q30.8 7.2 30.8 13.2 L30.8 18.2 Q30.8 20 32.6 20 L33.4 20 Q35.2 20 35.2 18.2 L35.2 8.8 Q35.2 2.8 29.2 2.8 L18.8 2.8 Q12.8 2.8 12.8 8.8 L12.8 18.2 Q12.8 20 14.6 20 Z"/>
    <path d="M15.4 20 Q17.2 20 17.2 18.2 L17.2 13.2 Q17.2 7.2 23.2 7.2 L24.8 7.2 Q30.8 7.2 30.8 13.2 L30.8 18.2 Q30.8 20 32.6 20 L33.4 20 Q35.2 20 35.2 18.2 L35.2 8.8 Q35.2 2.8 29.2 2.8 L18.8 2.8 Q12.8 2.8 12.8 8.8 L12.8 18.2 Q12.8 20 14.6 20 Z"/>
    </g>
    <g data-part="bag">
    <path class="gap" d="M6 17 H42 L39.6 40 A4.6 4.6 0 0 1 35 44.4 H13 A4.6 4.6 0 0 1 8.4 40 Z"/>
    <path d="M6 17 H42 L39.6 40 A4.6 4.6 0 0 1 35 44.4 H13 A4.6 4.6 0 0 1 8.4 40 Z"/>
    <path class="ko" d="M24 37 C20.6 34.6 17 31.8 17 28.6 C17 24.4 22.2 23.6 24 27.4 C25.8 23.6 31 24.4 31 28.6 C31 31.8 27.4 34.6 24 37 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M15.4 20 Q17.2 20 17.2 18.2 L17.2 13.2 Q17.2 7.2 23.2 7.2 L24.8 7.2 Q30.8 7.2 30.8 13.2 L30.8 18.2 Q30.8 20 32.6 20 L33.4 20 Q35.2 20 35.2 18.2 L35.2 8.8 Q35.2 2.8 29.2 2.8 L18.8 2.8 Q12.8 2.8 12.8 8.8 L12.8 18.2 Q12.8 20 14.6 20 Z"/>
    </g>
    <g data-part="bag">
    <path class="s" d="M6 17 H42 L39.6 40 A4.6 4.6 0 0 1 35 44.4 H13 A4.6 4.6 0 0 1 8.4 40 Z"/>
    <path class="s lt" d="M24 37 C20.6 34.6 17 31.8 17 28.6 C17 24.4 22.2 23.6 24 27.4 C25.8 23.6 31 24.4 31 28.6 C31 31.8 27.4 34.6 24 37 Z"/>
    </g>
    </g>`,
  pen: { 0: "M15 20 L15 12 Q15 5 22 5 L26 5 Q33 5 33 12 L33 20", 1: [38, 7.4] },
  parts: { all: null, handle: "all", bag: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 5], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
