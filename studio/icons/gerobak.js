// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gerobak", label: "Gerobak", group: "Indonesia", story: "Tek tek tek, is that satay", color: "#FF8A3D", accent: "#A9683A",
  body: "wood", size: 3,
  glass: { front: ["roof", "posts", "cart", "leg"], back: [], top: ["wheel"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="roof">
    <path class="sh" d="M4 5 H44 L46 15 H2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M4 5 H44 L46 15 H2 Z" fill="#FF8A3D"/>
    <path d="M14 7 L13 14 M24 7 L24 14 M34 7 L35 14" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="posts">
    <path class="sh" d="M6.2 15 A1.8 1.8 0 0 1 9.8 15 L9.8 27 A1.8 1.8 0 0 1 6.2 27 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M6.2 15 A1.8 1.8 0 0 1 9.8 15 L9.8 27 A1.8 1.8 0 0 1 6.2 27 Z" fill="#A9683A"/>
    <path class="sh" d="M36.2 15 A1.8 1.8 0 0 1 39.8 15 L39.8 27 A1.8 1.8 0 0 1 36.2 27 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M36.2 15 A1.8 1.8 0 0 1 39.8 15 L39.8 27 A1.8 1.8 0 0 1 36.2 27 Z" fill="#A9683A"/>
    </g>
    <g data-part="cart">
    <path class="sh" d="M7 25 H39 A3 3 0 0 1 42 28 V34 A3 3 0 0 1 39 37 H7 A3 3 0 0 1 4 34 V28 A3 3 0 0 1 7 25 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M7 25 H39 A3 3 0 0 1 42 28 V34 A3 3 0 0 1 39 37 H7 A3 3 0 0 1 4 34 V28 A3 3 0 0 1 7 25 Z" fill="#A9683A"/>
    </g>
    <g data-part="wheel">
    <path class="sh" d="M7.6 39 A6.4 6.4 0 1 0 20.4 39 A6.4 6.4 0 1 0 7.6 39 Z M14 36.4 A2.6 2.6 0 1 1 14 41.6 A2.6 2.6 0 1 1 14 36.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.6 39 A6.4 6.4 0 1 0 20.4 39 A6.4 6.4 0 1 0 7.6 39 Z M14 36.4 A2.6 2.6 0 1 1 14 41.6 A2.6 2.6 0 1 1 14 36.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="leg">
    <path class="sh" d="M35 37 A2 2 0 0 1 39 37 L39 44 A2 2 0 0 1 35 44 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M35 37 A2 2 0 0 1 39 37 L39 44 A2 2 0 0 1 35 44 Z" fill="#A9683A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="roof">
    <path class="gap" d="M4 5 H44 L46 15 H2 Z"/>
    <path d="M4 5 H44 L46 15 H2 Z"/>
    <path class="ko" d="M13.87 6.98 Q12.18 6.74 11.94 8.42 L11.42 12.06 Q11.18 13.74 12.87 13.98 L13.13 14.02 Q14.82 14.26 15.06 12.58 L15.58 8.94 Q15.82 7.26 14.13 7.02 Z"/>
    <path class="ko" d="M23.86 7 Q22.16 7 22.16 8.7 L22.16 12.3 Q22.16 14 23.86 14 L24.14 14 Q25.84 14 25.84 12.3 L25.84 8.7 Q25.84 7 24.14 7 Z"/>
    <path class="ko" d="M33.87 7.02 Q32.18 7.26 32.42 8.94 L32.94 12.58 Q33.18 14.26 34.87 14.02 L35.13 13.98 Q36.82 13.74 36.58 12.06 L36.06 8.42 Q35.82 6.74 34.13 6.98 Z"/>
    </g>
    <g data-part="posts">
    <path class="gap" d="M6.2 15 A1.8 1.8 0 0 1 9.8 15 L9.8 27 A1.8 1.8 0 0 1 6.2 27 Z"/>
    <path d="M6.2 15 A1.8 1.8 0 0 1 9.8 15 L9.8 27 A1.8 1.8 0 0 1 6.2 27 Z"/>
    <path class="gap" d="M36.2 15 A1.8 1.8 0 0 1 39.8 15 L39.8 27 A1.8 1.8 0 0 1 36.2 27 Z"/>
    <path d="M36.2 15 A1.8 1.8 0 0 1 39.8 15 L39.8 27 A1.8 1.8 0 0 1 36.2 27 Z"/>
    </g>
    <g data-part="cart">
    <path class="gap" d="M7 25 H39 A3 3 0 0 1 42 28 V34 A3 3 0 0 1 39 37 H7 A3 3 0 0 1 4 34 V28 A3 3 0 0 1 7 25 Z"/>
    <path d="M7 25 H39 A3 3 0 0 1 42 28 V34 A3 3 0 0 1 39 37 H7 A3 3 0 0 1 4 34 V28 A3 3 0 0 1 7 25 Z"/>
    </g>
    <g data-part="wheel">
    <path class="gap" d="M7.6 39 A6.4 6.4 0 1 0 20.4 39 A6.4 6.4 0 1 0 7.6 39 Z M14 36.4 A2.6 2.6 0 1 1 14 41.6 A2.6 2.6 0 1 1 14 36.4 Z"/>
    <path d="M7.6 39 A6.4 6.4 0 1 0 20.4 39 A6.4 6.4 0 1 0 7.6 39 Z M14 36.4 A2.6 2.6 0 1 1 14 41.6 A2.6 2.6 0 1 1 14 36.4 Z"/>
    </g>
    <g data-part="leg">
    <path class="gap" d="M35 37 A2 2 0 0 1 39 37 L39 44 A2 2 0 0 1 35 44 Z"/>
    <path d="M35 37 A2 2 0 0 1 39 37 L39 44 A2 2 0 0 1 35 44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="roof">
    <path class="s" d="M4 5 H44 L46 15 H2 Z"/>
    <path d="M14 7 L13 14 M24 7 L24 14 M34 7 L35 14"/>
    </g>
    <g data-part="posts">
    <path class="s ac" d="M6.2 15 A1.8 1.8 0 0 1 9.8 15 L9.8 27 A1.8 1.8 0 0 1 6.2 27 Z"/>
    <path class="s ac" d="M36.2 15 A1.8 1.8 0 0 1 39.8 15 L39.8 27 A1.8 1.8 0 0 1 36.2 27 Z"/>
    </g>
    <g data-part="cart">
    <path class="s ac" d="M7 25 H39 A3 3 0 0 1 42 28 V34 A3 3 0 0 1 39 37 H7 A3 3 0 0 1 4 34 V28 A3 3 0 0 1 7 25 Z"/>
    </g>
    <g data-part="wheel">
    <path class="s" d="M7.6 39 A6.4 6.4 0 1 0 20.4 39 A6.4 6.4 0 1 0 7.6 39 Z M14 36.4 A2.6 2.6 0 1 1 14 41.6 A2.6 2.6 0 1 1 14 36.4 Z"/>
    </g>
    <g data-part="leg">
    <path class="s ac" d="M35 37 A2 2 0 0 1 39 37 L39 44 A2 2 0 0 1 35 44 Z"/>
    </g>
    </g>`,
  pen: { 2: "M8 14.7 L8 27.3", 3: "M38 14.7 L38 27.3", 4: [16.4, 6.7], 5: "M14.86 34.64 L15.5 34.82 Q15.99 34.96 16.42 35.24 L16.48 35.28 Q16.85 35.52 17.17 35.83 Q17.48 36.15 17.69 36.53 L18.01 37.1 Q18.26 37.55 18.37 38.06 L18.39 38.13 Q18.48 38.56 18.48 39 Q18.48 39.44 18.36 39.86 L18.18 40.5 Q18.04 40.99 17.76 41.42 L17.72 41.48 Q17.48 41.85 17.17 42.17 Q16.85 42.48 16.47 42.69 L15.9 43.01 Q15.45 43.26 14.94 43.37 L14.87 43.39 Q14.44 43.48 14 43.48 Q13.56 43.48 13.14 43.36 L12.5 43.18 Q12.01 43.04 11.58 42.76 L11.52 42.72 Q11.15 42.48 10.83 42.17 Q10.52 41.85 10.31 41.47 L9.99 40.9 Q9.74 40.45 9.63 39.94 L9.61 39.87 Q9.52 39.44 9.52 39 Q9.52 38.56 9.64 38.14 L9.82 37.5 Q9.96 37.01 10.24 36.58 L10.28 36.52 Q10.52 36.15 10.83 35.83 Q11.15 35.52 11.53 35.31 L12.1 34.99 Q12.55 34.74 13.06 34.63 L13.13 34.61 Q13.56 34.52 14 34.52 Q14.44 34.52 14.86 34.64 Z", 6: "M37 36.5 L37 44.5" },
  parts: { all: null, roof: "all", posts: "all", cart: "all", wheel: "all", leg: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3, 0], hold: 50, sfx: "knock" },
  ],
};
