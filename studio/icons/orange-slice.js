// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "orange-slice", label: "Orange slice", group: "Fruits & vegetables", story: "Squeezes out juice", color: "#FF8A3D",
  body: "food", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="rind">
    <path class="sh" d="M3.6 15 H44.4 A20.4 20.4 0 0 1 3.6 15 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.6 15 H44.4 A20.4 20.4 0 0 1 3.6 15 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="flesh">
    <path d="M24 16 L24 30 M24 16 L13 26 M24 16 L35 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="rind">
    <path class="gap" d="M3.6 15 H44.4 A20.4 20.4 0 0 1 3.6 15 Z"/>
    <path d="M3.6 15 H44.4 A20.4 20.4 0 0 1 3.6 15 Z"/>
    </g>
    <g data-part="flesh">
    <path class="ko" d="M23.88 16 Q22.38 16 22.38 17.5 L22.38 28.5 Q22.38 30 23.88 30 L24.12 30 Q25.62 30 25.62 28.5 L25.62 17.5 Q25.62 16 24.12 16 Z"/>
    <path class="ko" d="M23.92 15.91 Q22.91 14.8 21.8 15.81 L13.02 23.79 Q11.91 24.8 12.92 25.91 L13.08 26.09 Q14.09 27.2 15.2 26.19 L23.98 18.21 Q25.09 17.2 24.08 16.09 Z"/>
    <path class="ko" d="M23.92 16.09 Q22.91 17.2 24.02 18.21 L32.8 26.19 Q33.91 27.2 34.92 26.09 L35.08 25.91 Q36.09 24.8 34.98 23.79 L26.2 15.81 Q25.09 14.8 24.08 15.91 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="rind">
    <path class="s" d="M3.6 15 H44.4 A20.4 20.4 0 0 1 3.6 15 Z"/>
    </g>
    <g data-part="flesh">
    <path d="M24 16 L24 30 M24 16 L13 26 M24 16 L35 26"/>
    </g>
    </g>`,
  pen: { 0: [31.4, 7.2] },
  parts: { all: null, rind: "all", flesh: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
