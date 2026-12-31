// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bagel", label: "Bagel", group: "Snacks & sweets", story: "Still warm in the middle", color: "#D98E3F", accent: "#FFE3B0",
  body: "food", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bagel">
    <path class="sh" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#a56e3b" transform="translate(0 1.6)"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#D98E3F"/>
    <path d="M17.6 24 A6.4 6.4 0 1 0 30.4 24 A6.4 6.4 0 1 0 17.6 24 Z" fill="#f7e6d5"/>
    <path d="M13 15 L15 13 M31 11 L33.4 13 M36 24 L36 27.4 M31 35 L28 37 M13 32 L15 34.6 M10 23 L11 26" fill="none" stroke="#FFE3B0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bagel">
    <path class="gap" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path class="ko" d="M17.6 24 A6.4 6.4 0 1 0 30.4 24 A6.4 6.4 0 1 0 17.6 24 Z"/>
    <path class="ko" d="M13.15 15.15 Q14.15 16.15 15.15 15.15 L15.15 15.15 Q16.15 14.15 15.15 13.15 L14.85 12.85 Q13.85 11.85 12.85 12.85 L12.85 12.85 Q11.85 13.85 12.85 14.85 Z"/>
    <path class="ko" d="M30.92 11.09 Q29.96 12.24 31.12 13.2 L31.21 13.28 Q32.36 14.24 33.32 13.09 L33.48 12.91 Q34.44 11.76 33.28 10.8 L33.19 10.72 Q32.04 9.76 31.08 10.91 Z"/>
    <path class="ko" d="M35.88 24 Q34.38 24 34.38 25.5 L34.38 25.9 Q34.38 27.4 35.88 27.4 L36.12 27.4 Q37.62 27.4 37.62 25.9 L37.62 25.5 Q37.62 24 36.12 24 Z"/>
    <path class="ko" d="M30.93 34.9 Q30.1 33.65 28.85 34.48 L28.35 34.82 Q27.1 35.65 27.93 36.9 L28.07 37.1 Q28.9 38.35 30.15 37.52 L30.65 37.18 Q31.9 36.35 31.07 35.1 Z"/>
    <path class="ko" d="M12.9 32.07 Q11.72 32.99 12.63 34.18 L12.8 34.4 Q13.72 35.59 14.9 34.67 L15.1 34.53 Q16.28 33.61 15.37 32.42 L15.2 32.2 Q14.28 31.01 13.1 31.93 Z"/>
    <path class="ko" d="M9.89 23.04 Q8.46 23.51 8.94 24.94 L8.99 25.09 Q9.46 26.51 10.89 26.04 L11.11 25.96 Q12.54 25.49 12.06 24.06 L12.01 23.91 Q11.54 22.49 10.11 22.96 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bagel">
    <path class="s" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path class="s lt" d="M17.6 24 A6.4 6.4 0 1 0 30.4 24 A6.4 6.4 0 1 0 17.6 24 Z"/>
    <path d="M13 15 L15 13 M31 11 L33.4 13 M36 24 L36 27.4 M31 35 L28 37 M13 32 L15 34.6 M10 23 L11 26"/>
    </g>
    </g>`,
  pen: { 0: [71, 7.4] },
  parts: { all: null, bagel: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 0.2, duration: 800, sfx: "rustle" },
  ],
};
