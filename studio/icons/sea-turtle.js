// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sea-turtle", label: "Sea turtle", group: "More animals", story: "Rides the current", color: "#16B8C4", accent: "#2FC274",
  body: "creature", size: 1,
  glass: { front: ["shell"], back: ["fins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shell">
    <path class="sh" d="M24 10 C34 10 39 18 38 27 C37 35 31 40 24 40 C17 40 11 35 10 27 C9 18 14 10 24 10 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M24 10 C34 10 39 18 38 27 C37 35 31 40 24 40 C17 40 11 35 10 27 C9 18 14 10 24 10 Z" fill="#16B8C4"/>
    <path d="M24 17 L31 22 L31 29 L24 34 L17 29 L17 22 L24 17" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="fins">
    <path class="sh" d="M19 7 A5 5 0 1 0 29 7 A5 5 0 1 0 19 7 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M19 7 A5 5 0 1 0 29 7 A5 5 0 1 0 19 7 Z" fill="#2FC274"/>
    <path class="sh" d="M11 17 C5 17 3 23 3.6 29 C8 29 11 26 12 22 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11 17 C5 17 3 23 3.6 29 C8 29 11 26 12 22 Z" fill="#2FC274"/>
    <path class="sh" d="M37 17 C43 17 45 23 44.4 29 C40 29 37 26 36 22 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M37 17 C43 17 45 23 44.4 29 C40 29 37 26 36 22 Z" fill="#2FC274"/>
    <path class="sh" d="M15 36 C11 38 10 42 11 45 C15 45 18 42 19 39 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15 36 C11 38 10 42 11 45 C15 45 18 42 19 39 Z" fill="#2FC274"/>
    <path class="sh" d="M33 36 C37 38 38 42 37 45 C33 45 30 42 29 39 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M33 36 C37 38 38 42 37 45 C33 45 30 42 29 39 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shell">
    <path class="gap" d="M24 10 C34 10 39 18 38 27 C37 35 31 40 24 40 C17 40 11 35 10 27 C9 18 14 10 24 10 Z"/>
    <path d="M24 10 C34 10 39 18 38 27 C37 35 31 40 24 40 C17 40 11 35 10 27 C9 18 14 10 24 10 Z"/>
    <path class="ko" d="M21.11 20.56 Q24 18.4 26.89 20.56 L27.55 21.04 Q29.79 22.71 29.79 25.5 L29.79 25.5 Q29.79 28.29 27.55 29.96 L26.89 30.44 Q24 32.6 21.11 30.44 L20.45 29.96 Q18.21 28.29 18.21 25.5 L18.21 25.5 Q18.21 22.71 20.45 21.04 Z M19.24 18.89 Q15.79 21.29 15.79 25.5 L15.79 25.5 Q15.79 29.71 19.24 32.11 L19.89 32.56 Q24 35.4 28.11 32.56 L28.76 32.11 Q32.21 29.71 32.21 25.5 L32.21 25.5 Q32.21 21.29 28.76 18.89 L28.11 18.44 Q24 15.6 19.89 18.44 Z"/>
    </g>
    <g data-part="fins">
    <path class="gap" d="M19 7 A5 5 0 1 0 29 7 A5 5 0 1 0 19 7 Z"/>
    <path d="M19 7 A5 5 0 1 0 29 7 A5 5 0 1 0 19 7 Z"/>
    <path class="gap" d="M11 17 C5 17 3 23 3.6 29 C8 29 11 26 12 22 Z"/>
    <path d="M11 17 C5 17 3 23 3.6 29 C8 29 11 26 12 22 Z"/>
    <path class="gap" d="M37 17 C43 17 45 23 44.4 29 C40 29 37 26 36 22 Z"/>
    <path d="M37 17 C43 17 45 23 44.4 29 C40 29 37 26 36 22 Z"/>
    <path class="gap" d="M15 36 C11 38 10 42 11 45 C15 45 18 42 19 39 Z"/>
    <path d="M15 36 C11 38 10 42 11 45 C15 45 18 42 19 39 Z"/>
    <path class="gap" d="M33 36 C37 38 38 42 37 45 C33 45 30 42 29 39 Z"/>
    <path d="M33 36 C37 38 38 42 37 45 C33 45 30 42 29 39 Z"/>
    </g>`,
  line: `
    <g data-part="shell">
    <path class="s" d="M24 10 C34 10 39 18 38 27 C37 35 31 40 24 40 C17 40 11 35 10 27 C9 18 14 10 24 10 Z"/>
    <path d="M24 17 L31 22 L31 29 L24 34 L17 29 L17 22 L24 17"/>
    </g>
    <g data-part="fins">
    <path class="s ac" d="M19 7 A5 5 0 1 0 29 7 A5 5 0 1 0 19 7 Z"/>
    <path class="s ac" d="M11 17 C5 17 3 23 3.6 29 C8 29 11 26 12 22 Z"/>
    <path class="s ac" d="M37 17 C43 17 45 23 44.4 29 C40 29 37 26 36 22 Z"/>
    <path class="s ac" d="M15 36 C11 38 10 42 11 45 C15 45 18 42 19 39 Z"/>
    <path class="s ac" d="M33 36 C37 38 38 42 37 45 C33 45 30 42 29 39 Z"/>
    </g>`,
  pen: { 0: [26.6, 6.6], 3: "M11.15 20.46 L9.84 21.06 Q8.53 21.66 7.91 22.96 L5.32 28.38", 4: "M36.85 20.46 L38.16 21.06 Q39.47 21.66 40.09 22.96 L42.68 28.38", 5: "M16.25 38.41 L15.24 39.63 Q14.24 40.84 13.71 42.33 L13 44.33", 6: "M31.75 38.41 L32.76 39.63 Q33.76 40.84 34.29 42.33 L35 44.33" },
  parts: { shell: null, fins: null },
  motion: [
    { verb: "press", part: "fins", depth: 2, sfx: "water" },
    { verb: "slide", part: "shell", by: [0, -3], hold: 50, sfx: "none" },
  ],
};
