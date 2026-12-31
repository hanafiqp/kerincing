// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "water-glass", label: "Water glass", group: "Snacks & sweets", story: "Full to the line", color: "#4A90FF", accent: "#16B8C4",
  body: "glass", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="glass">
    <path class="sh" d="M8 4 H40 L36.4 40 A5 5 0 0 1 31.4 44.4 H16.6 A5 5 0 0 1 11.6 40 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 4 H40 L36.4 40 A5 5 0 0 1 31.4 44.4 H16.6 A5 5 0 0 1 11.6 40 Z" fill="#4A90FF"/>
    <path d="M13.6 8.6 H34.4 L33.6 17 H14.4 Z" fill="#d7e7ff"/>
    <path d="M17 26 L21 24 L25 26 L29 24 L31 25" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="glass">
    <path class="gap" d="M8 4 H40 L36.4 40 A5 5 0 0 1 31.4 44.4 H16.6 A5 5 0 0 1 11.6 40 Z"/>
    <path d="M8 4 H40 L36.4 40 A5 5 0 0 1 31.4 44.4 H16.6 A5 5 0 0 1 11.6 40 Z"/>
    <path class="ko" d="M13.6 8.6 H34.4 L33.6 17 H14.4 Z"/>
    <path class="ko" d="M17.05 26.11 Q17.72 27.45 19.07 26.78 L20.28 26.17 Q21 25.81 21.72 26.17 L24.28 27.45 Q25 27.81 25.72 27.45 L28.36 26.13 Q29 25.81 29.64 26.13 L29.64 26.13 Q30.28 26.45 30.59 25.81 L31.05 24.89 Q31.72 23.55 30.38 22.88 L29.72 22.55 Q29 22.19 28.28 22.55 L25.72 23.83 Q25 24.19 24.28 23.83 L21.72 22.55 Q21 22.19 20.28 22.55 L17.62 23.88 Q16.28 24.55 16.95 25.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="glass">
    <path class="s" d="M8 4 H40 L36.4 40 A5 5 0 0 1 31.4 44.4 H16.6 A5 5 0 0 1 11.6 40 Z"/>
    <path class="s lt" d="M13.6 8.6 H34.4 L33.6 17 H14.4 Z"/>
    <path d="M17 26 L21 24 L25 26 L29 24 L31 25"/>
    </g>
    </g>`,
  pen: { 0: [35, 7.4] },
  parts: { all: null, glass: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 5, cycles: 2, tone: "none", sfx: "water" },
  ],
};
