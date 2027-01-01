// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "seagull", label: "Seagull", group: "More animals", story: "That was my sandwich", color: "#A3B1CC", accent: "#26315C",
  body: "creature", size: 1,
  glass: { front: ["post", "beak", "body"], back: ["legs"], top: ["wing"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="post">
    <path class="sh" d="M19 36 H29 A2 2 0 0 1 31 38 V43.4 A2 2 0 0 1 29 45.4 H19 A2 2 0 0 1 17 43.4 V38 A2 2 0 0 1 19 36 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M19 36 H29 A2 2 0 0 1 31 38 V43.4 A2 2 0 0 1 29 45.4 H19 A2 2 0 0 1 17 43.4 V38 A2 2 0 0 1 19 36 Z" fill="#A9683A"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M19.5 30 A1.5 1.5 0 0 1 22.5 30 L22.5 35 A1.5 1.5 0 0 1 19.5 35 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19.5 30 A1.5 1.5 0 0 1 22.5 30 L22.5 35 A1.5 1.5 0 0 1 19.5 35 Z" fill="#FF8A3D"/>
    <path class="sh" d="M25.5 30 A1.5 1.5 0 0 1 28.5 30 L28.5 35 A1.5 1.5 0 0 1 25.5 35 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M25.5 30 A1.5 1.5 0 0 1 28.5 30 L28.5 35 A1.5 1.5 0 0 1 25.5 35 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="beak">
    <path class="sh" d="M9.1 11 Q9 10 8.16 10.55 L2.84 14.05 Q2 14.6 2.98 14.78 L8.62 15.82 Q9.6 16 9.5 15 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9.1 11 Q9 10 8.16 10.55 L2.84 14.05 Q2 14.6 2.98 14.78 L8.62 15.82 Q9.6 16 9.5 15 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M8 12 A6.6 6.6 0 0 1 20.6 9.6 C22 13 23 15 28 17 C35 19.6 41 23 46 29 C38 30 34 32.6 27 32.6 C17 32.6 10 27 10.6 19 C9 17.6 7.6 15 8 12 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8 12 A6.6 6.6 0 0 1 20.6 9.6 C22 13 23 15 28 17 C35 19.6 41 23 46 29 C38 30 34 32.6 27 32.6 C17 32.6 10 27 10.6 19 C9 17.6 7.6 15 8 12 Z" fill="#A3B1CC"/>
    <circle cx="14.4" cy="11" r="1.7" fill="#26315C"/>
    </g>
    <g data-part="wing">
    <path class="sh" d="M19 20 C27 18 35 22 44.6 29 C34 31 21 30 19 20 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M19 20 C27 18 35 22 44.6 29 C34 31 21 30 19 20 Z" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="post">
    <path class="gap" d="M19 36 H29 A2 2 0 0 1 31 38 V43.4 A2 2 0 0 1 29 45.4 H19 A2 2 0 0 1 17 43.4 V38 A2 2 0 0 1 19 36 Z"/>
    <path d="M19 36 H29 A2 2 0 0 1 31 38 V43.4 A2 2 0 0 1 29 45.4 H19 A2 2 0 0 1 17 43.4 V38 A2 2 0 0 1 19 36 Z"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M19.5 30 A1.5 1.5 0 0 1 22.5 30 L22.5 35 A1.5 1.5 0 0 1 19.5 35 Z"/>
    <path d="M19.5 30 A1.5 1.5 0 0 1 22.5 30 L22.5 35 A1.5 1.5 0 0 1 19.5 35 Z"/>
    <path class="gap" d="M25.5 30 A1.5 1.5 0 0 1 28.5 30 L28.5 35 A1.5 1.5 0 0 1 25.5 35 Z"/>
    <path d="M25.5 30 A1.5 1.5 0 0 1 28.5 30 L28.5 35 A1.5 1.5 0 0 1 25.5 35 Z"/>
    </g>
    <g data-part="beak">
    <path class="gap" d="M9.1 11 Q9 10 8.16 10.55 L2.84 14.05 Q2 14.6 2.98 14.78 L8.62 15.82 Q9.6 16 9.5 15 Z"/>
    <path d="M9.1 11 Q9 10 8.16 10.55 L2.84 14.05 Q2 14.6 2.98 14.78 L8.62 15.82 Q9.6 16 9.5 15 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M8 12 A6.6 6.6 0 0 1 20.6 9.6 C22 13 23 15 28 17 C35 19.6 41 23 46 29 C38 30 34 32.6 27 32.6 C17 32.6 10 27 10.6 19 C9 17.6 7.6 15 8 12 Z"/>
    <path d="M8 12 A6.6 6.6 0 0 1 20.6 9.6 C22 13 23 15 28 17 C35 19.6 41 23 46 29 C38 30 34 32.6 27 32.6 C17 32.6 10 27 10.6 19 C9 17.6 7.6 15 8 12 Z"/>
    <circle class="ko" cx="14.4" cy="11" r="1.7"/>
    </g>
    <g data-part="wing">
    <path class="gap" d="M19 20 C27 18 35 22 44.6 29 C34 31 21 30 19 20 Z"/>
    <path d="M19 20 C27 18 35 22 44.6 29 C34 31 21 30 19 20 Z"/>
    </g>`,
  line: `
    <g data-part="post">
    <path class="s ac" d="M19 36 H29 A2 2 0 0 1 31 38 V43.4 A2 2 0 0 1 29 45.4 H19 A2 2 0 0 1 17 43.4 V38 A2 2 0 0 1 19 36 Z"/>
    </g>
    <g data-part="legs">
    <path class="s ac" d="M19.5 30 A1.5 1.5 0 0 1 22.5 30 L22.5 35 A1.5 1.5 0 0 1 19.5 35 Z"/>
    <path class="s ac" d="M25.5 30 A1.5 1.5 0 0 1 28.5 30 L28.5 35 A1.5 1.5 0 0 1 25.5 35 Z"/>
    </g>
    <g data-part="beak">
    <path class="s ac" d="M9.1 11 Q9 10 8.16 10.55 L2.84 14.05 Q2 14.6 2.98 14.78 L8.62 15.82 Q9.6 16 9.5 15 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M8 12 A6.6 6.6 0 0 1 20.6 9.6 C22 13 23 15 28 17 C35 19.6 41 23 46 29 C38 30 34 32.6 27 32.6 C17 32.6 10 27 10.6 19 C9 17.6 7.6 15 8 12 Z"/>
    <circle class="dot" cx="14.4" cy="11" r="1.44"/>
    </g>
    <g data-part="wing">
    <path class="s ac" d="M19 20 C27 18 35 22 44.6 29 C34 31 21 30 19 20 Z"/>
    </g>`,
  pen: { 1: "M21 30 L21 35", 2: "M27 30 L27 35", 4: [26.6, 7.1], 6: "M43.17 29.21 L30.71 25.23 Q27.05 24.06 23.73 22.12 L20.4 20.17" },
  parts: { post: null, legs: null, beak: null, body: null, wing: null },
  motion: [
    { verb: "slide", part: "body", by: [-2, -3], hold: 50, sfx: "squeak" },
    { verb: "slide", part: "beak", by: [-2, -3], hold: 50, sfx: "none" },
    { verb: "slide", part: "wing", by: [-2, -4], hold: 50, sfx: "none" },
  ],
};
