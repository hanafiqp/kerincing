// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dim-sum-plate", label: "Dim sum plate", group: "Snacks & sweets", story: "Three on a plate", color: "#FFE3B0", accent: "#FF5263",
  body: "food", size: 0.3,
  glass: { front: ["buns"], back: ["plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="buns">
    <path class="sh" d="M4 30 C4 19 13 17 13 13 C16 17 24 19 24 30 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M4 30 C4 19 13 17 13 13 C16 17 24 19 24 30 Z" fill="#FFE3B0"/>
    <path class="sh" d="M24 30 C24 19 33 17 34 13 C36 17 44 19 44 30 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M24 30 C24 19 33 17 34 13 C36 17 44 19 44 30 Z" fill="#FFE3B0"/>
    <path d="M13 20 L10 26 M14 20 L18 26 M34 20 L30 26 M35 20 L38 26" fill="none" stroke="#A9683A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="plate">
    <path class="sh" d="M3 31.4 H45 C44 38 39 41 34 41 H14 C9 41 4 38 3 31.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3 31.4 H45 C44 38 39 41 34 41 H14 C9 41 4 38 3 31.4 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="buns">
    <path class="gap" d="M4 30 C4 19 13 17 13 13 C16 17 24 19 24 30 Z"/>
    <path d="M4 30 C4 19 13 17 13 13 C16 17 24 19 24 30 Z"/>
    <path class="gap" d="M24 30 C24 19 33 17 34 13 C36 17 44 19 44 30 Z"/>
    <path d="M24 30 C24 19 33 17 34 13 C36 17 44 19 44 30 Z"/>
    <path class="ko" d="M12.91 19.96 Q11.84 19.42 11.3 20.49 L9.38 24.35 Q8.84 25.42 9.91 25.96 L10.09 26.04 Q11.16 26.58 11.7 25.51 L13.62 21.65 Q14.16 20.58 13.09 20.04 Z"/>
    <path class="ko" d="M13.92 20.05 Q12.92 20.72 13.59 21.72 L16.26 25.72 Q16.92 26.72 17.92 26.05 L18.08 25.95 Q19.08 25.28 18.41 24.28 L15.74 20.28 Q15.08 19.28 14.08 19.95 Z"/>
    <path class="ko" d="M33.92 19.95 Q32.92 19.28 32.26 20.28 L29.59 24.28 Q28.92 25.28 29.92 25.95 L30.08 26.05 Q31.08 26.72 31.74 25.72 L34.41 21.72 Q35.08 20.72 34.08 20.05 Z"/>
    <path class="ko" d="M34.91 20.04 Q33.84 20.58 34.38 21.65 L36.3 25.51 Q36.84 26.58 37.91 26.04 L38.09 25.96 Q39.16 25.42 38.62 24.35 L36.7 20.49 Q36.16 19.42 35.09 19.96 Z"/>
    </g>
    <g data-part="plate">
    <path class="gap" d="M3 31.4 H45 C44 38 39 41 34 41 H14 C9 41 4 38 3 31.4 Z"/>
    <path d="M3 31.4 H45 C44 38 39 41 34 41 H14 C9 41 4 38 3 31.4 Z"/>
    </g>`,
  line: `
    <g data-part="buns">
    <path class="s" d="M4 30 C4 19 13 17 13 13 C16 17 24 19 24 30 Z"/>
    <path class="s" d="M24 30 C24 19 33 17 34 13 C36 17 44 19 44 30 Z"/>
    <path d="M13 20 L10 26 M14 20 L18 26 M34 20 L30 26 M35 20 L38 26"/>
    </g>
    <g data-part="plate">
    <path class="s ac" d="M3 31.4 H45 C44 38 39 41 34 41 H14 C9 41 4 38 3 31.4 Z"/>
    </g>`,
  pen: { 0: [24.8, 6.2], 3: [48.2, 6.7] },
  parts: { buns: null, plate: null },
  motion: [
    { verb: "slide", part: "buns", by: [0, -3], hold: 50, sfx: "steam" },
  ],
};
