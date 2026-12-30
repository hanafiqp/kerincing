// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baguette", label: "Baguette", group: "Food", story: "Crust crackles", color: "#E8A04A",
  body: "food", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="loaf">
    <path class="sh" d="M38.99 7.35 L38.99 7.35 A8.6 8.6 42 0 1 39.63 19.5 L21.16 40.01 A8.6 8.6 42 0 1 9.01 40.65 L9.01 40.65 A8.6 8.6 42 0 1 8.37 28.5 L26.84 7.99 A8.6 8.6 42 0 1 38.99 7.35 Z" fill="#b07c43" transform="translate(0 1.6)"/>
    <path d="M38.99 7.35 L38.99 7.35 A8.6 8.6 42 0 1 39.63 19.5 L21.16 40.01 A8.6 8.6 42 0 1 9.01 40.65 L9.01 40.65 A8.6 8.6 42 0 1 8.37 28.5 L26.84 7.99 A8.6 8.6 42 0 1 38.99 7.35 Z" fill="#E8A04A"/>
    <path d="M28.39 13.15 L36.34 16.27 M21.7 20.58 L29.65 23.7 M15.01 28.01 L22.96 31.14" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="loaf">
    <path class="gap" d="M38.99 7.35 L38.99 7.35 A8.6 8.6 42 0 1 39.63 19.5 L21.16 40.01 A8.6 8.6 42 0 1 9.01 40.65 L9.01 40.65 A8.6 8.6 42 0 1 8.37 28.5 L26.84 7.99 A8.6 8.6 42 0 1 38.99 7.35 Z"/>
    <path d="M38.99 7.35 L38.99 7.35 A8.6 8.6 42 0 1 39.63 19.5 L21.16 40.01 A8.6 8.6 42 0 1 9.01 40.65 L9.01 40.65 A8.6 8.6 42 0 1 8.37 28.5 L26.84 7.99 A8.6 8.6 42 0 1 38.99 7.35 Z"/>
    <path class="ko" d="M28.34 13.28 Q27.72 14.86 29.3 15.48 L34.09 17.36 Q35.67 17.98 36.29 16.4 L36.39 16.15 Q37.01 14.56 35.43 13.94 L30.64 12.06 Q29.06 11.44 28.44 13.02 Z"/>
    <path class="ko" d="M21.65 20.71 Q21.03 22.29 22.61 22.91 L27.4 24.79 Q28.98 25.41 29.6 23.83 L29.7 23.58 Q30.32 22 28.74 21.37 L23.95 19.49 Q22.37 18.87 21.75 20.45 Z"/>
    <path class="ko" d="M14.96 28.14 Q14.33 29.72 15.92 30.34 L20.7 32.22 Q22.29 32.84 22.91 31.26 L23.01 31.01 Q23.63 29.43 22.05 28.8 L17.26 26.92 Q15.68 26.3 15.05 27.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="loaf">
    <path class="s" d="M38.99 7.35 L38.99 7.35 A8.6 8.6 42 0 1 39.63 19.5 L21.16 40.01 A8.6 8.6 42 0 1 9.01 40.65 L9.01 40.65 A8.6 8.6 42 0 1 8.37 28.5 L26.84 7.99 A8.6 8.6 42 0 1 38.99 7.35 Z"/>
    <path d="M28.39 13.15 L36.34 16.27 M21.7 20.58 L29.65 23.7 M15.01 28.01 L22.96 31.14"/>
    </g>
    </g>`,
  pen: { 0: [0.2, 7.4] },
  parts: { all: null, loaf: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "crunch" },
  ],
};
