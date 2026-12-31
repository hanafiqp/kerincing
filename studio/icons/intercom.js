// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "intercom", label: "Intercom", group: "Gear & gadgets", story: "Who is it?", color: "#FF8A3D", accent: "#2FC274",
  body: "plastic", size: 0.5,
  glass: { front: ["panel"], back: [], top: ["button"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="panel">
    <path class="sh" d="M15 3.6 H33 A6 6 0 0 1 39 9.6 V38.6 A6 6 0 0 1 33 44.6 H15 A6 6 0 0 1 9 38.6 V9.6 A6 6 0 0 1 15 3.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15 3.6 H33 A6 6 0 0 1 39 9.6 V38.6 A6 6 0 0 1 33 44.6 H15 A6 6 0 0 1 9 38.6 V9.6 A6 6 0 0 1 15 3.6 Z" fill="#FF8A3D"/>
    <path d="M17 12 L31 12 M17 18 L31 18 M17 24 L31 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="button">
    <path class="sh" d="M19.2 35 A4.8 4.8 0 1 0 28.8 35 A4.8 4.8 0 1 0 19.2 35 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M19.2 35 A4.8 4.8 0 1 0 28.8 35 A4.8 4.8 0 1 0 19.2 35 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="panel">
    <path class="gap" d="M15 3.6 H33 A6 6 0 0 1 39 9.6 V38.6 A6 6 0 0 1 33 44.6 H15 A6 6 0 0 1 9 38.6 V9.6 A6 6 0 0 1 15 3.6 Z"/>
    <path d="M15 3.6 H33 A6 6 0 0 1 39 9.6 V38.6 A6 6 0 0 1 33 44.6 H15 A6 6 0 0 1 9 38.6 V9.6 A6 6 0 0 1 15 3.6 Z"/>
    <path class="ko" d="M17 12.12 Q17 13.62 18.5 13.62 L29.5 13.62 Q31 13.62 31 12.12 L31 11.88 Q31 10.38 29.5 10.38 L18.5 10.38 Q17 10.38 17 11.88 Z"/>
    <path class="ko" d="M17 18.12 Q17 19.62 18.5 19.62 L29.5 19.62 Q31 19.62 31 18.12 L31 17.88 Q31 16.38 29.5 16.38 L18.5 16.38 Q17 16.38 17 17.88 Z"/>
    <path class="ko" d="M17 24.12 Q17 25.62 18.5 25.62 L29.5 25.62 Q31 25.62 31 24.12 L31 23.88 Q31 22.38 29.5 22.38 L18.5 22.38 Q17 22.38 17 23.88 Z"/>
    </g>
    <g data-part="button">
    <path class="gap" d="M19.2 35 A4.8 4.8 0 1 0 28.8 35 A4.8 4.8 0 1 0 19.2 35 Z"/>
    <path d="M19.2 35 A4.8 4.8 0 1 0 28.8 35 A4.8 4.8 0 1 0 19.2 35 Z"/>
    </g>`,
  line: `
    <g data-part="panel">
    <path class="s" d="M15 3.6 H33 A6 6 0 0 1 39 9.6 V38.6 A6 6 0 0 1 33 44.6 H15 A6 6 0 0 1 9 38.6 V9.6 A6 6 0 0 1 15 3.6 Z"/>
    <path d="M17 12 L31 12 M17 18 L31 18 M17 24 L31 24"/>
    </g>
    <g data-part="button">
    <path class="s ac" d="M19.2 35 A4.8 4.8 0 1 0 28.8 35 A4.8 4.8 0 1 0 19.2 35 Z"/>
    </g>`,
  pen: { 0: [29, 7.4] },
  parts: { panel: null, button: null },
  motion: [
    { verb: "press", part: "button", depth: 2.4, sfx: "query" },
    { verb: "press", part: "panel", depth: 1, sfx: "none" },
  ],
};
