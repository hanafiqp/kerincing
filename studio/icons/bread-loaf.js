// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bread-loaf", label: "Bread loaf", group: "Food", story: "Slices fall away", color: "#E8A04A",
  body: "food", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="loaf">
    <path class="sh" d="M12 9 H36 C41 9 44.4 12.4 44.4 16.6 C44.4 20 42.6 22 41 23 V36 A3.6 3.6 0 0 1 37.4 39.6 H10.6 A3.6 3.6 0 0 1 7 36 V23 C5.4 22 3.6 20 3.6 16.6 C3.6 12.4 7 9 12 9 Z" fill="#b07c43" transform="translate(0 1.6)"/>
    <path d="M12 9 H36 C41 9 44.4 12.4 44.4 16.6 C44.4 20 42.6 22 41 23 V36 A3.6 3.6 0 0 1 37.4 39.6 H10.6 A3.6 3.6 0 0 1 7 36 V23 C5.4 22 3.6 20 3.6 16.6 C3.6 12.4 7 9 12 9 Z" fill="#E8A04A"/>
    <path d="M16 16 L16 32 M24 16 L24 32 M32 16 L32 32" fill="none" stroke="#b07c43" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="loaf">
    <path class="gap" d="M12 9 H36 C41 9 44.4 12.4 44.4 16.6 C44.4 20 42.6 22 41 23 V36 A3.6 3.6 0 0 1 37.4 39.6 H10.6 A3.6 3.6 0 0 1 7 36 V23 C5.4 22 3.6 20 3.6 16.6 C3.6 12.4 7 9 12 9 Z"/>
    <path d="M12 9 H36 C41 9 44.4 12.4 44.4 16.6 C44.4 20 42.6 22 41 23 V36 A3.6 3.6 0 0 1 37.4 39.6 H10.6 A3.6 3.6 0 0 1 7 36 V23 C5.4 22 3.6 20 3.6 16.6 C3.6 12.4 7 9 12 9 Z"/>
    <path class="ko" d="M15.87 16 Q14.27 16 14.27 17.6 L14.27 30.4 Q14.27 32 15.87 32 L16.13 32 Q17.73 32 17.73 30.4 L17.73 17.6 Q17.73 16 16.13 16 Z"/>
    <path class="ko" d="M23.87 16 Q22.27 16 22.27 17.6 L22.27 30.4 Q22.27 32 23.87 32 L24.13 32 Q25.73 32 25.73 30.4 L25.73 17.6 Q25.73 16 24.13 16 Z"/>
    <path class="ko" d="M31.87 16 Q30.27 16 30.27 17.6 L30.27 30.4 Q30.27 32 31.87 32 L32.13 32 Q33.73 32 33.73 30.4 L33.73 17.6 Q33.73 16 32.13 16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="loaf">
    <path class="s" d="M12 9 H36 C41 9 44.4 12.4 44.4 16.6 C44.4 20 42.6 22 41 23 V36 A3.6 3.6 0 0 1 37.4 39.6 H10.6 A3.6 3.6 0 0 1 7 36 V23 C5.4 22 3.6 20 3.6 16.6 C3.6 12.4 7 9 12 9 Z"/>
    <path d="M16 16 L16 32 M24 16 L24 32 M32 16 L32 32"/>
    </g>
    </g>`,
  pen: { 0: [15.2, 7.4] },
  parts: { all: null, loaf: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
