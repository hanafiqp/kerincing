// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pisang-goreng", label: "Pisang goreng", group: "Indonesia", story: "Best with rain outside", color: "#E9A23B", accent: "#4A90FF",
  body: "food", size: 0.5,
  glass: { front: ["fritters"], back: ["plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M6.4 36 H41.6 A3.4 3.4 0 0 1 45 39.4 V39.6 A3.4 3.4 0 0 1 41.6 43 H6.4 A3.4 3.4 0 0 1 3 39.6 V39.4 A3.4 3.4 0 0 1 6.4 36 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6.4 36 H41.6 A3.4 3.4 0 0 1 45 39.4 V39.6 A3.4 3.4 0 0 1 41.6 43 H6.4 A3.4 3.4 0 0 1 3 39.6 V39.4 A3.4 3.4 0 0 1 6.4 36 Z" fill="#4A90FF"/>
    </g>
    <g data-part="fritters">
    <path class="sh" d="M5 30 C3 18 9 8 16 5 C20 4.6 20 9 18 12 C15 18 16 26 17 33 H8 C6 33 5.4 32 5 30 Z" fill="#b17d38" transform="translate(0 1.6)"/>
    <path d="M5 30 C3 18 9 8 16 5 C20 4.6 20 9 18 12 C15 18 16 26 17 33 H8 C6 33 5.4 32 5 30 Z" fill="#E9A23B"/>
    <path class="sh" d="M19 33 C17 22 21 11 28 7 C32 6 33 10 31 13 C28 19 29 26 31 33 Z" fill="#b17d38" transform="translate(0 1.6)"/>
    <path d="M19 33 C17 22 21 11 28 7 C32 6 33 10 31 13 C28 19 29 26 31 33 Z" fill="#E9A23B"/>
    <path class="sh" d="M33 33 C31 25 34 16 40 13 C44 12 45 15 43.6 18 C41 23 42 28 43 33 Z" fill="#b17d38" transform="translate(0 1.6)"/>
    <path d="M33 33 C31 25 34 16 40 13 C44 12 45 15 43.6 18 C41 23 42 28 43 33 Z" fill="#E9A23B"/>
    <path d="M11 17 L10.4 25 M24 18 L23.4 26 M38 21 L37.4 27" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M6.4 36 H41.6 A3.4 3.4 0 0 1 45 39.4 V39.6 A3.4 3.4 0 0 1 41.6 43 H6.4 A3.4 3.4 0 0 1 3 39.6 V39.4 A3.4 3.4 0 0 1 6.4 36 Z"/>
    <path d="M6.4 36 H41.6 A3.4 3.4 0 0 1 45 39.4 V39.6 A3.4 3.4 0 0 1 41.6 43 H6.4 A3.4 3.4 0 0 1 3 39.6 V39.4 A3.4 3.4 0 0 1 6.4 36 Z"/>
    </g>
    <g data-part="fritters">
    <path class="gap" d="M5 30 C3 18 9 8 16 5 C20 4.6 20 9 18 12 C15 18 16 26 17 33 H8 C6 33 5.4 32 5 30 Z"/>
    <path d="M5 30 C3 18 9 8 16 5 C20 4.6 20 9 18 12 C15 18 16 26 17 33 H8 C6 33 5.4 32 5 30 Z"/>
    <path class="gap" d="M19 33 C17 22 21 11 28 7 C32 6 33 10 31 13 C28 19 29 26 31 33 Z"/>
    <path d="M19 33 C17 22 21 11 28 7 C32 6 33 10 31 13 C28 19 29 26 31 33 Z"/>
    <path class="gap" d="M33 33 C31 25 34 16 40 13 C44 12 45 15 43.6 18 C41 23 42 28 43 33 Z"/>
    <path d="M33 33 C31 25 34 16 40 13 C44 12 45 15 43.6 18 C41 23 42 28 43 33 Z"/>
    <path class="ko" d="M10.89 16.99 Q9.49 16.89 9.39 18.28 L9 23.49 Q8.89 24.89 10.29 24.99 L10.51 25.01 Q11.91 25.11 12.01 23.72 L12.4 18.51 Q12.51 17.11 11.11 17.01 Z"/>
    <path class="ko" d="M23.89 17.99 Q22.49 17.89 22.39 19.28 L22 24.49 Q21.89 25.89 23.29 25.99 L23.51 26.01 Q24.91 26.11 25.01 24.72 L25.4 19.51 Q25.51 18.11 24.11 18.01 Z"/>
    <path class="ko" d="M37.89 20.99 Q36.5 20.85 36.36 22.24 L36.03 25.46 Q35.9 26.85 37.29 26.99 L37.51 27.01 Q38.9 27.15 39.04 25.76 L39.37 22.54 Q39.5 21.15 38.11 21.01 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M6.4 36 H41.6 A3.4 3.4 0 0 1 45 39.4 V39.6 A3.4 3.4 0 0 1 41.6 43 H6.4 A3.4 3.4 0 0 1 3 39.6 V39.4 A3.4 3.4 0 0 1 6.4 36 Z"/>
    </g>
    <g data-part="fritters">
    <path class="s" d="M5 30 C3 18 9 8 16 5 C20 4.6 20 9 18 12 C15 18 16 26 17 33 H8 C6 33 5.4 32 5 30 Z"/>
    <path class="s" d="M19 33 C17 22 21 11 28 7 C32 6 33 10 31 13 C28 19 29 26 31 33 Z"/>
    <path class="s" d="M33 33 C31 25 34 16 40 13 C44 12 45 15 43.6 18 C41 23 42 28 43 33 Z"/>
    <path d="M11 17 L10.4 25 M24 18 L23.4 26 M38 21 L37.4 27"/>
    </g>`,
  pen: { 0: "M43.7 39.5 L4.3 39.5", 1: [36.8, 6.2], 3: [30.8, 6.2] },
  parts: { plate: null, fritters: null },
  motion: [
    { verb: "slide", part: "fritters", by: [0, -3], hold: 50, sfx: "sizzle" },
  ],
};
