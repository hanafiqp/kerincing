// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-dot-plot", label: "Chart dot plot", group: "Charts", story: "Dots stack in columns", color: "#8B5CF6", accent: "#4B5BD6",
  body: "ui", size: 0.5,
  glass: { front: ["dots"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M5.4 44.8 A2.4 2.4 0 0 1 5.4 40 L42.6 40 A2.4 2.4 0 0 1 42.6 44.8 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.4 44.8 A2.4 2.4 0 0 1 5.4 40 L42.6 40 A2.4 2.4 0 0 1 42.6 44.8 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="dots">
    <path class="sh" d="M5.6 33 A4.4 4.4 0 1 0 14.4 33 A4.4 4.4 0 1 0 5.6 33 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M5.6 33 A4.4 4.4 0 1 0 14.4 33 A4.4 4.4 0 1 0 5.6 33 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19.6 33 A4.4 4.4 0 1 0 28.4 33 A4.4 4.4 0 1 0 19.6 33 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19.6 33 A4.4 4.4 0 1 0 28.4 33 A4.4 4.4 0 1 0 19.6 33 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19.6 22 A4.4 4.4 0 1 0 28.4 22 A4.4 4.4 0 1 0 19.6 22 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19.6 22 A4.4 4.4 0 1 0 28.4 22 A4.4 4.4 0 1 0 19.6 22 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19.6 11 A4.4 4.4 0 1 0 28.4 11 A4.4 4.4 0 1 0 19.6 11 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19.6 11 A4.4 4.4 0 1 0 28.4 11 A4.4 4.4 0 1 0 19.6 11 Z" fill="#8B5CF6"/>
    <path class="sh" d="M33.6 33 A4.4 4.4 0 1 0 42.4 33 A4.4 4.4 0 1 0 33.6 33 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M33.6 33 A4.4 4.4 0 1 0 42.4 33 A4.4 4.4 0 1 0 33.6 33 Z" fill="#8B5CF6"/>
    <path class="sh" d="M33.6 22 A4.4 4.4 0 1 0 42.4 22 A4.4 4.4 0 1 0 33.6 22 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M33.6 22 A4.4 4.4 0 1 0 42.4 22 A4.4 4.4 0 1 0 33.6 22 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M5.4 44.8 A2.4 2.4 0 0 1 5.4 40 L42.6 40 A2.4 2.4 0 0 1 42.6 44.8 Z"/>
    <path d="M5.4 44.8 A2.4 2.4 0 0 1 5.4 40 L42.6 40 A2.4 2.4 0 0 1 42.6 44.8 Z"/>
    </g>
    <g data-part="dots">
    <path class="gap" d="M5.6 33 A4.4 4.4 0 1 0 14.4 33 A4.4 4.4 0 1 0 5.6 33 Z"/>
    <path d="M5.6 33 A4.4 4.4 0 1 0 14.4 33 A4.4 4.4 0 1 0 5.6 33 Z"/>
    <path class="gap" d="M19.6 33 A4.4 4.4 0 1 0 28.4 33 A4.4 4.4 0 1 0 19.6 33 Z"/>
    <path d="M19.6 33 A4.4 4.4 0 1 0 28.4 33 A4.4 4.4 0 1 0 19.6 33 Z"/>
    <path class="gap" d="M19.6 22 A4.4 4.4 0 1 0 28.4 22 A4.4 4.4 0 1 0 19.6 22 Z"/>
    <path d="M19.6 22 A4.4 4.4 0 1 0 28.4 22 A4.4 4.4 0 1 0 19.6 22 Z"/>
    <path class="gap" d="M19.6 11 A4.4 4.4 0 1 0 28.4 11 A4.4 4.4 0 1 0 19.6 11 Z"/>
    <path d="M19.6 11 A4.4 4.4 0 1 0 28.4 11 A4.4 4.4 0 1 0 19.6 11 Z"/>
    <path class="gap" d="M33.6 33 A4.4 4.4 0 1 0 42.4 33 A4.4 4.4 0 1 0 33.6 33 Z"/>
    <path d="M33.6 33 A4.4 4.4 0 1 0 42.4 33 A4.4 4.4 0 1 0 33.6 33 Z"/>
    <path class="gap" d="M33.6 22 A4.4 4.4 0 1 0 42.4 22 A4.4 4.4 0 1 0 33.6 22 Z"/>
    <path d="M33.6 22 A4.4 4.4 0 1 0 42.4 22 A4.4 4.4 0 1 0 33.6 22 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M5.4 44.8 A2.4 2.4 0 0 1 5.4 40 L42.6 40 A2.4 2.4 0 0 1 42.6 44.8 Z"/>
    </g>
    <g data-part="dots">
    <path class="s" d="M5.6 33 A4.4 4.4 0 1 0 14.4 33 A4.4 4.4 0 1 0 5.6 33 Z"/>
    <path class="s" d="M19.6 33 A4.4 4.4 0 1 0 28.4 33 A4.4 4.4 0 1 0 19.6 33 Z"/>
    <path class="s" d="M19.6 22 A4.4 4.4 0 1 0 28.4 22 A4.4 4.4 0 1 0 19.6 22 Z"/>
    <path class="s" d="M19.6 11 A4.4 4.4 0 1 0 28.4 11 A4.4 4.4 0 1 0 19.6 11 Z"/>
    <path class="s" d="M33.6 33 A4.4 4.4 0 1 0 42.4 33 A4.4 4.4 0 1 0 33.6 33 Z"/>
    <path class="s" d="M33.6 22 A4.4 4.4 0 1 0 42.4 22 A4.4 4.4 0 1 0 33.6 22 Z"/>
    </g>`,
  pen: { 0: "M4.5 42.4 L43.5 42.4" },
  parts: { base: null, dots: null },
  motion: [
    { verb: "pop", part: "dots", scale: 1.12, sfx: "rattle", beats: 2, gap: 130 },
  ],
};
