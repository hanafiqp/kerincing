// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kebab-wrap", label: "Kebab wrap", group: "More food", story: "Extra sauce", color: "#EDB75A", accent: "#2FC274",
  body: "food", size: 0.4,
  glass: { front: ["wrap"], back: ["fill"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="fill">
    <path class="sh" d="M11.6 11 A5.4 5.4 0 1 0 22.4 11 A5.4 5.4 0 1 0 11.6 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11.6 11 A5.4 5.4 0 1 0 22.4 11 A5.4 5.4 0 1 0 11.6 11 Z" fill="#2FC274"/>
    <path class="sh" d="M20.6 8.4 A5.4 5.4 0 1 0 31.4 8.4 A5.4 5.4 0 1 0 20.6 8.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M20.6 8.4 A5.4 5.4 0 1 0 31.4 8.4 A5.4 5.4 0 1 0 20.6 8.4 Z" fill="#2FC274"/>
    <path class="sh" d="M28.6 13 A5 5 0 1 0 38.6 13 A5 5 0 1 0 28.6 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M28.6 13 A5 5 0 1 0 38.6 13 A5 5 0 1 0 28.6 13 Z" fill="#2FC274"/>
    </g>
    <g data-part="wrap">
    <path class="sh" d="M10 14 H38 L31 41 A4.4 4.4 0 0 1 27 44.4 H21 A4.4 4.4 0 0 1 17 41 Z" fill="#b48d4f" transform="translate(0 1.6)"/>
    <path d="M10 14 H38 L31 41 A4.4 4.4 0 0 1 27 44.4 H21 A4.4 4.4 0 0 1 17 41 Z" fill="#EDB75A"/>
    <path d="M12.6 25 L35 31" fill="none" stroke="#FF8A3D" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="fill">
    <path class="gap" d="M11.6 11 A5.4 5.4 0 1 0 22.4 11 A5.4 5.4 0 1 0 11.6 11 Z"/>
    <path d="M11.6 11 A5.4 5.4 0 1 0 22.4 11 A5.4 5.4 0 1 0 11.6 11 Z"/>
    <path class="gap" d="M20.6 8.4 A5.4 5.4 0 1 0 31.4 8.4 A5.4 5.4 0 1 0 20.6 8.4 Z"/>
    <path d="M20.6 8.4 A5.4 5.4 0 1 0 31.4 8.4 A5.4 5.4 0 1 0 20.6 8.4 Z"/>
    <path class="gap" d="M28.6 13 A5 5 0 1 0 38.6 13 A5 5 0 1 0 28.6 13 Z"/>
    <path d="M28.6 13 A5 5 0 1 0 38.6 13 A5 5 0 1 0 28.6 13 Z"/>
    </g>
    <g data-part="wrap">
    <path class="gap" d="M10 14 H38 L31 41 A4.4 4.4 0 0 1 27 44.4 H21 A4.4 4.4 0 0 1 17 41 Z"/>
    <path d="M10 14 H38 L31 41 A4.4 4.4 0 0 1 27 44.4 H21 A4.4 4.4 0 0 1 17 41 Z"/>
    <path class="ko" d="M12.56 25.13 Q12.12 26.77 13.77 27.21 L32.88 32.33 Q34.52 32.77 34.96 31.13 L35.04 30.87 Q35.48 29.23 33.83 28.79 L14.72 23.67 Q13.08 23.23 12.64 24.87 Z"/>
    </g>`,
  line: `
    <g data-part="fill">
    <path class="s ac" d="M11.6 11 A5.4 5.4 0 1 0 22.4 11 A5.4 5.4 0 1 0 11.6 11 Z"/>
    <path class="s ac" d="M20.6 8.4 A5.4 5.4 0 1 0 31.4 8.4 A5.4 5.4 0 1 0 20.6 8.4 Z"/>
    <path class="s ac" d="M28.6 13 A5 5 0 1 0 38.6 13 A5 5 0 1 0 28.6 13 Z"/>
    </g>
    <g data-part="wrap">
    <path class="s" d="M10 14 H38 L31 41 A4.4 4.4 0 0 1 27 44.4 H21 A4.4 4.4 0 0 1 17 41 Z"/>
    <path d="M12.6 25 L35 31"/>
    </g>`,
  pen: { 3: [52.4, 7.1] },
  parts: { fill: null, wrap: null },
  motion: [
    { verb: "slide", part: "fill", by: [0, -2.4], hold: 50, sfx: "crunch" },
  ],
};
