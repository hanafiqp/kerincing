// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "peace-sign", label: "Peace sign", group: "Gender & unity", story: "Rolls along", color: "#2FC274",
  body: "metal", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ring">
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#2FC274"/>
    <path d="M21.8 9.4 V22.4 L12.4 31.8 A14.8 14.8 0 0 1 21.8 9.4 Z" fill="#d1f2e0"/>
    <path d="M26.2 9.4 V22.4 L35.6 31.8 A14.8 14.8 0 0 0 26.2 9.4 Z" fill="#d1f2e0"/>
    <path d="M21.8 28.6 V38.6 A14.8 14.8 0 0 1 15.6 35 Z" fill="#d1f2e0"/>
    <path d="M26.2 28.6 V38.6 A14.8 14.8 0 0 0 32.4 35 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ring">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="ko" d="M21.8 9.4 V22.4 L12.4 31.8 A14.8 14.8 0 0 1 21.8 9.4 Z"/>
    <path class="ko" d="M26.2 9.4 V22.4 L35.6 31.8 A14.8 14.8 0 0 0 26.2 9.4 Z"/>
    <path class="ko" d="M21.8 28.6 V38.6 A14.8 14.8 0 0 1 15.6 35 Z"/>
    <path class="ko" d="M26.2 28.6 V38.6 A14.8 14.8 0 0 0 32.4 35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ring">
    <path class="s" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="s lt" d="M21.8 9.4 V22.4 L12.4 31.8 A14.8 14.8 0 0 1 21.8 9.4 Z"/>
    <path class="s lt" d="M26.2 9.4 V22.4 L35.6 31.8 A14.8 14.8 0 0 0 26.2 9.4 Z"/>
    <path class="s lt" d="M21.8 28.6 V38.6 A14.8 14.8 0 0 1 15.6 35 Z"/>
    <path class="s lt" d="M26.2 28.6 V38.6 A14.8 14.8 0 0 0 32.4 35 Z"/>
    </g>
    </g>`,
  pen: { 0: [73.4, 7.4] },
  parts: { all: null, ring: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 1000, sfx: "strum" },
  ],
};
