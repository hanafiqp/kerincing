// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-robot", label: "Face robot", group: "Faces", story: "Boots up and beeps", color: "#8FA3BF", accent: "#2FA8F0",
  body: "creature", size: 1,
  glass: { front: ["head"], back: ["visor"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#6e7e9a" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#8FA3BF"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path d="M15.6 33 L32.4 33" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="visor">
    <path class="sh" d="M14 13.6 H34 A6 6 0 0 1 40 19.6 V19.6 A6 6 0 0 1 34 25.6 H14 A6 6 0 0 1 8 19.6 V19.6 A6 6 0 0 1 14 13.6 Z" fill="#2782be" transform="translate(0 1.6)"/>
    <path d="M14 13.6 H34 A6 6 0 0 1 40 19.6 V19.6 A6 6 0 0 1 34 25.6 H14 A6 6 0 0 1 8 19.6 V19.6 A6 6 0 0 1 14 13.6 Z" fill="#2FA8F0"/>
    <circle cx="16.4" cy="19.6" r="2.6" fill="#fff"/>
    <circle cx="31.6" cy="19.6" r="2.6" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path class="ko" d="M15.6 33.14 Q15.6 34.84 17.3 34.84 L30.7 34.84 Q32.4 34.84 32.4 33.14 L32.4 32.86 Q32.4 31.16 30.7 31.16 L17.3 31.16 Q15.6 31.16 15.6 32.86 Z"/>
    </g>
    <g data-part="visor">
    <path class="gap" d="M14 13.6 H34 A6 6 0 0 1 40 19.6 V19.6 A6 6 0 0 1 34 25.6 H14 A6 6 0 0 1 8 19.6 V19.6 A6 6 0 0 1 14 13.6 Z"/>
    <path d="M14 13.6 H34 A6 6 0 0 1 40 19.6 V19.6 A6 6 0 0 1 34 25.6 H14 A6 6 0 0 1 8 19.6 V19.6 A6 6 0 0 1 14 13.6 Z"/>
    <circle class="ko" cx="16.4" cy="19.6" r="2.6"/>
    <circle class="ko" cx="31.6" cy="19.6" r="2.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path d="M15.6 33 L32.4 33"/>
    </g>
    <g data-part="visor">
    <path class="s ac" d="M14 13.6 H34 A6 6 0 0 1 40 19.6 V19.6 A6 6 0 0 1 34 25.6 H14 A6 6 0 0 1 8 19.6 V19.6 A6 6 0 0 1 14 13.6 Z"/>
    <circle class="dot" cx="16.4" cy="19.6" r="2.21"/>
    <circle class="dot" cx="31.6" cy="19.6" r="2.21"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all", visor: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "boot" },
    { verb: "pop", part: "visor", scale: 1.12, sfx: "beep", delay: 160 },
  ],
};
