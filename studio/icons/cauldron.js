// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cauldron", label: "Cauldron", group: "Tales & fantasy", story: "Bubble, bubble", color: "#6C7BA8", accent: "#2FC274",
  body: "metal", size: 4,
  glass: { front: ["pot"], back: ["brew"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="brew">
    <path class="sh" d="M12 11 A4 4 0 1 0 20 11 A4 4 0 1 0 12 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12 11 A4 4 0 1 0 20 11 A4 4 0 1 0 12 11 Z" fill="#2FC274"/>
    <path class="sh" d="M21.6 7 A4.4 4.4 0 1 0 30.4 7 A4.4 4.4 0 1 0 21.6 7 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M21.6 7 A4.4 4.4 0 1 0 30.4 7 A4.4 4.4 0 1 0 21.6 7 Z" fill="#2FC274"/>
    <path class="sh" d="M29.6 13 A3.4 3.4 0 1 0 36.4 13 A3.4 3.4 0 1 0 29.6 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M29.6 13 A3.4 3.4 0 1 0 36.4 13 A3.4 3.4 0 1 0 29.6 13 Z" fill="#2FC274"/>
    </g>
    <g data-part="pot">
    <path class="sh" d="M9 20 H39 C44 26 44 41 24 41 C4 41 4 26 9 20 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M9 20 H39 C44 26 44 41 24 41 C4 41 4 26 9 20 Z" fill="#6C7BA8"/>
    <path class="sh" d="M8 15 H40 A3 3 0 0 1 43 18 V18.6 A3 3 0 0 1 40 21.6 H8 A3 3 0 0 1 5 18.6 V18 A3 3 0 0 1 8 15 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M8 15 H40 A3 3 0 0 1 43 18 V18.6 A3 3 0 0 1 40 21.6 H8 A3 3 0 0 1 5 18.6 V18 A3 3 0 0 1 8 15 Z" fill="#6C7BA8"/>
    <path class="sh" d="M11.99 37.88 A2.3 2.3 0 0 1 16.01 40.12 L13.01 45.52 A2.3 2.3 0 0 1 8.99 43.28 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M11.99 37.88 A2.3 2.3 0 0 1 16.01 40.12 L13.01 45.52 A2.3 2.3 0 0 1 8.99 43.28 Z" fill="#6C7BA8"/>
    <path class="sh" d="M31.99 40.12 A2.3 2.3 0 0 1 36.01 37.88 L39.01 43.28 A2.3 2.3 0 0 1 34.99 45.52 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M31.99 40.12 A2.3 2.3 0 0 1 36.01 37.88 L39.01 43.28 A2.3 2.3 0 0 1 34.99 45.52 Z" fill="#6C7BA8"/>
    <path d="M15.34 33 L14.6 31.42 L14.15 29.74 L14 28 L14.15 26.26 L14.6 24.58" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="brew">
    <path class="gap" d="M12 11 A4 4 0 1 0 20 11 A4 4 0 1 0 12 11 Z"/>
    <path d="M12 11 A4 4 0 1 0 20 11 A4 4 0 1 0 12 11 Z"/>
    <path class="gap" d="M21.6 7 A4.4 4.4 0 1 0 30.4 7 A4.4 4.4 0 1 0 21.6 7 Z"/>
    <path d="M21.6 7 A4.4 4.4 0 1 0 30.4 7 A4.4 4.4 0 1 0 21.6 7 Z"/>
    <path class="gap" d="M29.6 13 A3.4 3.4 0 1 0 36.4 13 A3.4 3.4 0 1 0 29.6 13 Z"/>
    <path d="M29.6 13 A3.4 3.4 0 1 0 36.4 13 A3.4 3.4 0 1 0 29.6 13 Z"/>
    </g>
    <g data-part="pot">
    <path class="gap" d="M9 20 H39 C44 26 44 41 24 41 C4 41 4 26 9 20 Z"/>
    <path d="M9 20 H39 C44 26 44 41 24 41 C4 41 4 26 9 20 Z"/>
    <path class="gap" d="M8 15 H40 A3 3 0 0 1 43 18 V18.6 A3 3 0 0 1 40 21.6 H8 A3 3 0 0 1 5 18.6 V18 A3 3 0 0 1 8 15 Z"/>
    <path d="M8 15 H40 A3 3 0 0 1 43 18 V18.6 A3 3 0 0 1 40 21.6 H8 A3 3 0 0 1 5 18.6 V18 A3 3 0 0 1 8 15 Z"/>
    <path class="gap" d="M11.99 37.88 A2.3 2.3 0 0 1 16.01 40.12 L13.01 45.52 A2.3 2.3 0 0 1 8.99 43.28 Z"/>
    <path d="M11.99 37.88 A2.3 2.3 0 0 1 16.01 40.12 L13.01 45.52 A2.3 2.3 0 0 1 8.99 43.28 Z"/>
    <path class="gap" d="M31.99 40.12 A2.3 2.3 0 0 1 36.01 37.88 L39.01 43.28 A2.3 2.3 0 0 1 34.99 45.52 Z"/>
    <path d="M31.99 40.12 A2.3 2.3 0 0 1 36.01 37.88 L39.01 43.28 A2.3 2.3 0 0 1 34.99 45.52 Z"/>
    <path class="ko" d="M16.18 32.61 Q16.91 32.27 16.57 31.55 L16.54 31.48 Q16.23 30.83 16.05 30.13 L16.05 30.13 Q15.86 29.44 15.8 28.72 L15.8 28.72 Q15.73 28 15.8 27.28 L15.8 27.28 Q15.86 26.56 16.05 25.87 L16.07 25.8 Q16.27 25.03 15.5 24.82 L13.85 24.38 Q12.93 24.13 12.69 25.05 L12.65 25.19 Q12.44 25.96 12.37 26.76 L12.34 27.2 Q12.27 28 12.34 28.8 L12.37 29.24 Q12.44 30.04 12.65 30.81 L12.77 31.24 Q12.97 32.01 13.31 32.74 L13.37 32.87 Q13.77 33.73 14.63 33.33 Z"/>
    </g>`,
  line: `
    <g data-part="brew">
    <path class="s ac" d="M12 11 A4 4 0 1 0 20 11 A4 4 0 1 0 12 11 Z"/>
    <path class="s ac" d="M21.6 7 A4.4 4.4 0 1 0 30.4 7 A4.4 4.4 0 1 0 21.6 7 Z"/>
    <path class="s ac" d="M29.6 13 A3.4 3.4 0 1 0 36.4 13 A3.4 3.4 0 1 0 29.6 13 Z"/>
    </g>
    <g data-part="pot">
    <path class="s" d="M9 20 H39 C44 26 44 41 24 41 C4 41 4 26 9 20 Z"/>
    <path class="s" d="M8 15 H40 A3 3 0 0 1 43 18 V18.6 A3 3 0 0 1 40 21.6 H8 A3 3 0 0 1 5 18.6 V18 A3 3 0 0 1 8 15 Z"/>
    <path class="s" d="M11.99 37.88 A2.3 2.3 0 0 1 16.01 40.12 L13.01 45.52 A2.3 2.3 0 0 1 8.99 43.28 Z"/>
    <path class="s" d="M31.99 40.12 A2.3 2.3 0 0 1 36.01 37.88 L39.01 43.28 A2.3 2.3 0 0 1 34.99 45.52 Z"/>
    <path d="M15.34 33 L14.6 31.42 L14.15 29.74 L14 28 L14.15 26.26 L14.6 24.58"/>
    </g>`,
  pen: { 3: [36.2, 6.8], 4: "M41.7 18.3 L6.3 18.3", 5: "M14.39 38.3 L10.61 45.1", 6: "M33.61 38.3 L37.39 45.1" },
  parts: { brew: null, pot: null },
  motion: [
    { verb: "pop", part: "brew", scale: 1.2, sfx: "bubble", beats: 3, gap: 120 },
  ],
};
