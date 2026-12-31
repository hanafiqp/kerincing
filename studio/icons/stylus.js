// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stylus", label: "Stylus", group: "Gear & gadgets", story: "Glides over the glass", color: "#A3B1CC", accent: "#FF5C93",
  body: "plastic", size: 0.1,
  glass: { front: ["pen"], back: ["tip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tip">
    <path class="sh" d="M13.39 27.54 L20.46 34.61 L9.15 38.85 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M13.39 27.54 L20.46 34.61 L9.15 38.85 Z" fill="#FF5C93"/>
    </g>
    <g data-part="pen">
    <path class="sh" d="M38.85 7.74 L40.26 9.15 A4 4 45 0 1 40.26 14.81 L24 31.07 A4 4 45 0 1 18.34 31.07 L16.93 29.66 A4 4 45 0 1 16.93 24 L33.19 7.74 A4 4 45 0 1 38.85 7.74 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M38.85 7.74 L40.26 9.15 A4 4 45 0 1 40.26 14.81 L24 31.07 A4 4 45 0 1 18.34 31.07 L16.93 29.66 A4 4 45 0 1 16.93 24 L33.19 7.74 A4 4 45 0 1 38.85 7.74 Z" fill="#A3B1CC"/>
    <path d="M33.9 14.1 L28.24 19.76" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tip">
    <path class="gap" d="M13.39 27.54 L20.46 34.61 L9.15 38.85 Z"/>
    <path d="M13.39 27.54 L20.46 34.61 L9.15 38.85 Z"/>
    </g>
    <g data-part="pen">
    <path class="gap" d="M38.85 7.74 L40.26 9.15 A4 4 45 0 1 40.26 14.81 L24 31.07 A4 4 45 0 1 18.34 31.07 L16.93 29.66 A4 4 45 0 1 16.93 24 L33.19 7.74 A4 4 45 0 1 38.85 7.74 Z"/>
    <path d="M38.85 7.74 L40.26 9.15 A4 4 45 0 1 40.26 14.81 L24 31.07 A4 4 45 0 1 18.34 31.07 L16.93 29.66 A4 4 45 0 1 16.93 24 L33.19 7.74 A4 4 45 0 1 38.85 7.74 Z"/>
    <path class="ko" d="M33.81 14.02 Q32.75 12.95 31.69 14.02 L28.16 17.55 Q27.1 18.61 28.16 19.67 L28.33 19.84 Q29.39 20.9 30.45 19.84 L33.98 16.31 Q35.05 15.25 33.98 14.19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tip">
    <path class="s ac" d="M13.39 27.54 L20.46 34.61 L9.15 38.85 Z"/>
    </g>
    <g data-part="pen">
    <path class="s" d="M38.85 7.74 L40.26 9.15 A4 4 45 0 1 40.26 14.81 L24 31.07 A4 4 45 0 1 18.34 31.07 L16.93 29.66 A4 4 45 0 1 16.93 24 L33.19 7.74 A4 4 45 0 1 38.85 7.74 Z"/>
    <path d="M33.9 14.1 L28.24 19.76"/>
    </g>
    </g>`,
  pen: { 1: [9.8, 6.2] },
  parts: { all: null, tip: "all", pen: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-3, 3], hold: 50, sfx: "write" },
  ],
};
