// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smart-scale", label: "Smart scale", group: "Gear & gadgets", story: "Be honest", color: "#2FC274",
  body: "glass", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="plate">
    <path class="sh" d="M12 6 H36 A8 8 0 0 1 44 14 V34 A8 8 0 0 1 36 42 H12 A8 8 0 0 1 4 34 V14 A8 8 0 0 1 12 6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12 6 H36 A8 8 0 0 1 44 14 V34 A8 8 0 0 1 36 42 H12 A8 8 0 0 1 4 34 V14 A8 8 0 0 1 12 6 Z" fill="#2FC274"/>
    <path d="M17.4 10 H30.6 A2.4 2.4 0 0 1 33 12.4 V15.6 A2.4 2.4 0 0 1 30.6 18 H17.4 A2.4 2.4 0 0 1 15 15.6 V12.4 A2.4 2.4 0 0 1 17.4 10 Z" fill="#d1f2e0"/>
    <path d="M14 25 L14 33 M34 25 L34 33" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="plate">
    <path class="gap" d="M12 6 H36 A8 8 0 0 1 44 14 V34 A8 8 0 0 1 36 42 H12 A8 8 0 0 1 4 34 V14 A8 8 0 0 1 12 6 Z"/>
    <path d="M12 6 H36 A8 8 0 0 1 44 14 V34 A8 8 0 0 1 36 42 H12 A8 8 0 0 1 4 34 V14 A8 8 0 0 1 12 6 Z"/>
    <path class="ko" d="M17.4 10 H30.6 A2.4 2.4 0 0 1 33 12.4 V15.6 A2.4 2.4 0 0 1 30.6 18 H17.4 A2.4 2.4 0 0 1 15 15.6 V12.4 A2.4 2.4 0 0 1 17.4 10 Z"/>
    <path class="ko" d="M13.84 25 Q11.84 25 11.84 27 L11.84 31 Q11.84 33 13.84 33 L14.16 33 Q16.16 33 16.16 31 L16.16 27 Q16.16 25 14.16 25 Z"/>
    <path class="ko" d="M33.84 25 Q31.84 25 31.84 27 L31.84 31 Q31.84 33 33.84 33 L34.16 33 Q36.16 33 36.16 31 L36.16 27 Q36.16 25 34.16 25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="plate">
    <path class="s" d="M12 6 H36 A8 8 0 0 1 44 14 V34 A8 8 0 0 1 36 42 H12 A8 8 0 0 1 4 34 V14 A8 8 0 0 1 12 6 Z"/>
    <path class="s lt" d="M17.4 10 H30.6 A2.4 2.4 0 0 1 33 12.4 V15.6 A2.4 2.4 0 0 1 30.6 18 H17.4 A2.4 2.4 0 0 1 15 15.6 V12.4 A2.4 2.4 0 0 1 17.4 10 Z"/>
    <path d="M14 25 L14 33 M34 25 L34 33"/>
    </g>
    </g>`,
  pen: { 0: [38, 7.4] },
  parts: { all: null, plate: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "beep" },
  ],
};
