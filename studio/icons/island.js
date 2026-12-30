// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "island", label: "Island", group: "Parks & fairs", story: "Waves lap the shore", color: "#2FC274", accent: "#FFBE2E",
  body: "plant", size: 3,
  glass: { front: ["palm"], back: ["sea", "sand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sea">
    <path class="sh" d="M3 36 C10 33.6 17 38 24 36 C31 34 38 38 45 36 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3 36 C10 33.6 17 38 24 36 C31 34 38 38 45 36 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#4A90FF"/>
    </g>
    <g data-part="sand">
    <path class="sh" d="M9 35 C12 28.6 18 26.4 25 26.4 C32 26.4 37 28.6 40 35 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 35 C12 28.6 18 26.4 25 26.4 C32 26.4 37 28.6 40 35 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="palm">
    <path class="sh" d="M24 27 C25.6 22 25.6 18 24 13 H28 C29.6 18 29.6 22 28.4 27 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 27 C25.6 22 25.6 18 24 13 H28 C29.6 18 29.6 22 28.4 27 Z" fill="#2FC274"/>
    <path class="sh" d="M26 14 C21 13 16 15 13.4 20 C11 13 15 7 21 8 C22 4 30 3 32 7.4 C38 6 42 11 40.4 18 C37 14 32 12.6 26 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M26 14 C21 13 16 15 13.4 20 C11 13 15 7 21 8 C22 4 30 3 32 7.4 C38 6 42 11 40.4 18 C37 14 32 12.6 26 14 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sea">
    <path class="gap" d="M3 36 C10 33.6 17 38 24 36 C31 34 38 38 45 36 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path d="M3 36 C10 33.6 17 38 24 36 C31 34 38 38 45 36 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    </g>
    <g data-part="sand">
    <path class="gap" d="M9 35 C12 28.6 18 26.4 25 26.4 C32 26.4 37 28.6 40 35 Z"/>
    <path d="M9 35 C12 28.6 18 26.4 25 26.4 C32 26.4 37 28.6 40 35 Z"/>
    </g>
    <g data-part="palm">
    <path class="gap" d="M24 27 C25.6 22 25.6 18 24 13 H28 C29.6 18 29.6 22 28.4 27 Z"/>
    <path d="M24 27 C25.6 22 25.6 18 24 13 H28 C29.6 18 29.6 22 28.4 27 Z"/>
    <path class="gap" d="M26 14 C21 13 16 15 13.4 20 C11 13 15 7 21 8 C22 4 30 3 32 7.4 C38 6 42 11 40.4 18 C37 14 32 12.6 26 14 Z"/>
    <path d="M26 14 C21 13 16 15 13.4 20 C11 13 15 7 21 8 C22 4 30 3 32 7.4 C38 6 42 11 40.4 18 C37 14 32 12.6 26 14 Z"/>
    </g>`,
  line: `
    <g data-part="sea">
    <path class="s ac" d="M3 36 C10 33.6 17 38 24 36 C31 34 38 38 45 36 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    </g>
    <g data-part="sand">
    <path class="s ac" d="M9 35 C12 28.6 18 26.4 25 26.4 C32 26.4 37 28.6 40 35 Z"/>
    </g>
    <g data-part="palm">
    <path class="s" d="M24 27 C25.6 22 25.6 18 24 13 H28 C29.6 18 29.6 22 28.4 27 Z"/>
    <path class="s" d="M26 14 C21 13 16 15 13.4 20 C11 13 15 7 21 8 C22 4 30 3 32 7.4 C38 6 42 11 40.4 18 C37 14 32 12.6 26 14 Z"/>
    </g>`,
  pen: { 0: "M4.2 39.74 L15.8 40.06 Q20.24 40.18 24.67 39.95 Q29.1 39.72 33.53 39.92 L43.73 40.38", 1: "M10.04 32.09 L18.78 31.31 Q25.55 30.7 32.28 31.55 L39.02 32.4", 2: "M26.43 13.99 L26.84 17.09 Q27.22 20.05 26.91 23.01 L26.59 25.97", 3: [48.2, 5.9] },
  parts: { sea: null, sand: null, palm: null },
  motion: [
    { verb: "ring", part: "palm", pivot: [26, 27], amp: 6, cycles: 2, tone: "none", sfx: "water" },
  ],
};
