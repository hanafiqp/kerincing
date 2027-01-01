// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pull-to-refresh", label: "Pull to refresh", group: "UI parts", story: "Pull, let go", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["sheet"], back: ["ring"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ring">
    <path class="sh" d="M31.97 6.32 A10.4 10.4 0 1 1 17.32 5.03 L19.89 8.1 A6.4 6.4 0 1 0 28.9 8.89 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31.97 6.32 A10.4 10.4 0 1 1 17.32 5.03 L19.89 8.1 A6.4 6.4 0 1 0 28.9 8.89 Z" fill="#FF8A3D"/>
    <path class="sh" d="M27.36 2.76 Q26.2 3.83 27.28 4.99 L27.67 5.41 Q28.35 6.14 27.64 6.84 L27.23 7.25 Q26.1 8.35 27.21 9.48 L27.58 9.85 Q28.77 11.06 29.98 9.87 L32.94 6.96 Q33.65 6.26 32.97 5.53 L30.15 2.49 Q28.99 1.24 27.74 2.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M27.36 2.76 Q26.2 3.83 27.28 4.99 L27.67 5.41 Q28.35 6.14 27.64 6.84 L27.23 7.25 Q26.1 8.35 27.21 9.48 L27.58 9.85 Q28.77 11.06 29.98 9.87 L32.94 6.96 Q33.65 6.26 32.97 5.53 L30.15 2.49 Q28.99 1.24 27.74 2.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="sheet">
    <path class="sh" d="M3 33 A6 6 0 0 1 9 27 H39 A6 6 0 0 1 45 33 V45 H3 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3 33 A6 6 0 0 1 9 27 H39 A6 6 0 0 1 45 33 V45 H3 Z" fill="#16B8C4"/>
    <path d="M19 33 L24 38 L29 33" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ring">
    <path class="gap" d="M31.97 6.32 A10.4 10.4 0 1 1 17.32 5.03 L19.89 8.1 A6.4 6.4 0 1 0 28.9 8.89 Z"/>
    <path d="M31.97 6.32 A10.4 10.4 0 1 1 17.32 5.03 L19.89 8.1 A6.4 6.4 0 1 0 28.9 8.89 Z"/>
    <path class="gap" d="M27.36 2.76 Q26.2 3.83 27.28 4.99 L27.67 5.41 Q28.35 6.14 27.64 6.84 L27.23 7.25 Q26.1 8.35 27.21 9.48 L27.58 9.85 Q28.77 11.06 29.98 9.87 L32.94 6.96 Q33.65 6.26 32.97 5.53 L30.15 2.49 Q28.99 1.24 27.74 2.4 Z"/>
    <path d="M27.36 2.76 Q26.2 3.83 27.28 4.99 L27.67 5.41 Q28.35 6.14 27.64 6.84 L27.23 7.25 Q26.1 8.35 27.21 9.48 L27.58 9.85 Q28.77 11.06 29.98 9.87 L32.94 6.96 Q33.65 6.26 32.97 5.53 L30.15 2.49 Q28.99 1.24 27.74 2.4 Z"/>
    </g>
    <g data-part="sheet">
    <path class="gap" d="M3 33 A6 6 0 0 1 9 27 H39 A6 6 0 0 1 45 33 V45 H3 Z"/>
    <path d="M3 33 A6 6 0 0 1 9 27 H39 A6 6 0 0 1 45 33 V45 H3 Z"/>
    <path class="ko" d="M18.9 33.1 Q17.7 34.3 18.9 35.5 L23.43 40.03 Q24 40.6 24.57 40.03 L29.1 35.5 Q30.3 34.3 29.1 33.1 L28.9 32.9 Q27.7 31.7 26.5 32.9 L24.57 34.84 Q24 35.4 23.43 34.84 L21.5 32.9 Q20.3 31.7 19.1 32.9 Z"/>
    </g>`,
  line: `
    <g data-part="ring">
    <path class="s ac" d="M31.97 6.32 A10.4 10.4 0 1 1 17.32 5.03 L19.89 8.1 A6.4 6.4 0 1 0 28.9 8.89 Z"/>
    <path class="s ac" d="M27.36 2.76 Q26.2 3.83 27.28 4.99 L27.67 5.41 Q28.35 6.14 27.64 6.84 L27.23 7.25 Q26.1 8.35 27.21 9.48 L27.58 9.85 Q28.77 11.06 29.98 9.87 L32.94 6.96 Q33.65 6.26 32.97 5.53 L30.15 2.49 Q28.99 1.24 27.74 2.4 Z"/>
    </g>
    <g data-part="sheet">
    <path class="s" d="M3 33 A6 6 0 0 1 9 27 H39 A6 6 0 0 1 45 33 V45 H3 Z"/>
    <path d="M19 33 L24 38 L29 33"/>
    </g>`,
  pen: { 0: "M30.43 7.6 A8.4 8.4 0 1 1 18.6 6.57", 1: "M27.6 2.54 L31 6.2 L27.44 9.71", 2: [30.2, 7.4] },
  parts: { ring: null, sheet: null },
  motion: [
    { verb: "spin", part: "ring", pivot: [24, 13], turns: 1, duration: 800, sfx: "loop" },
    { verb: "slide", part: "sheet", by: [0, 3], hold: 50, sfx: "none" },
  ],
};
