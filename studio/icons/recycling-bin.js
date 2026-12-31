// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "recycling-bin", label: "Recycling bin", group: "Street", story: "Sorted", color: "#2FC274", accent: "#1E9E5A",
  body: "plastic", size: 2,
  glass: { front: ["bin"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lid">
    <path class="sh" d="M8.6 9 H39.4 A2.6 2.6 0 0 1 42 11.6 V13 A2.6 2.6 0 0 1 39.4 15.6 H8.6 A2.6 2.6 0 0 1 6 13 V11.6 A2.6 2.6 0 0 1 8.6 9 Z" fill="#1a7a4f" transform="translate(0 1.6)"/>
    <path d="M8.6 9 H39.4 A2.6 2.6 0 0 1 42 11.6 V13 A2.6 2.6 0 0 1 39.4 15.6 H8.6 A2.6 2.6 0 0 1 6 13 V11.6 A2.6 2.6 0 0 1 8.6 9 Z" fill="#1E9E5A"/>
    <path class="sh" d="M20 4 H28 A2 2 0 0 1 30 6 V8 A2 2 0 0 1 28 10 H20 A2 2 0 0 1 18 8 V6 A2 2 0 0 1 20 4 Z" fill="#1a7a4f" transform="translate(0 1.6)"/>
    <path d="M20 4 H28 A2 2 0 0 1 30 6 V8 A2 2 0 0 1 28 10 H20 A2 2 0 0 1 18 8 V6 A2 2 0 0 1 20 4 Z" fill="#1E9E5A"/>
    </g>
    <g data-part="bin">
    <path class="sh" d="M9 16 H39 L36.4 41 A3.6 3.6 0 0 1 32.8 44.4 H15.2 A3.6 3.6 0 0 1 11.6 41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M9 16 H39 L36.4 41 A3.6 3.6 0 0 1 32.8 44.4 H15.2 A3.6 3.6 0 0 1 11.6 41 Z" fill="#2FC274"/>
    <path d="M24 22 L19 30 M24 22 L29 30 M19 36 L29 36" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lid">
    <path class="gap" d="M8.6 9 H39.4 A2.6 2.6 0 0 1 42 11.6 V13 A2.6 2.6 0 0 1 39.4 15.6 H8.6 A2.6 2.6 0 0 1 6 13 V11.6 A2.6 2.6 0 0 1 8.6 9 Z"/>
    <path d="M8.6 9 H39.4 A2.6 2.6 0 0 1 42 11.6 V13 A2.6 2.6 0 0 1 39.4 15.6 H8.6 A2.6 2.6 0 0 1 6 13 V11.6 A2.6 2.6 0 0 1 8.6 9 Z"/>
    <path class="gap" d="M20 4 H28 A2 2 0 0 1 30 6 V8 A2 2 0 0 1 28 10 H20 A2 2 0 0 1 18 8 V6 A2 2 0 0 1 20 4 Z"/>
    <path d="M20 4 H28 A2 2 0 0 1 30 6 V8 A2 2 0 0 1 28 10 H20 A2 2 0 0 1 18 8 V6 A2 2 0 0 1 20 4 Z"/>
    </g>
    <g data-part="bin">
    <path class="gap" d="M9 16 H39 L36.4 41 A3.6 3.6 0 0 1 32.8 44.4 H15.2 A3.6 3.6 0 0 1 11.6 41 Z"/>
    <path d="M9 16 H39 L36.4 41 A3.6 3.6 0 0 1 32.8 44.4 H15.2 A3.6 3.6 0 0 1 11.6 41 Z"/>
    <path class="ko" d="M23.88 21.93 Q22.44 21.03 21.54 22.47 L18.34 27.59 Q17.44 29.03 18.88 29.93 L19.12 30.07 Q20.56 30.97 21.46 29.53 L24.66 24.41 Q25.56 22.97 24.12 22.07 Z"/>
    <path class="ko" d="M23.88 22.07 Q22.44 22.97 23.34 24.41 L26.54 29.53 Q27.44 30.97 28.88 30.07 L29.12 29.93 Q30.56 29.03 29.66 27.59 L26.46 22.47 Q25.56 21.03 24.12 21.93 Z"/>
    <path class="ko" d="M19 36.14 Q19 37.84 20.7 37.84 L27.3 37.84 Q29 37.84 29 36.14 L29 35.86 Q29 34.16 27.3 34.16 L20.7 34.16 Q19 34.16 19 35.86 Z"/>
    </g>`,
  line: `
    <g data-part="lid">
    <path class="s ac" d="M8.6 9 H39.4 A2.6 2.6 0 0 1 42 11.6 V13 A2.6 2.6 0 0 1 39.4 15.6 H8.6 A2.6 2.6 0 0 1 6 13 V11.6 A2.6 2.6 0 0 1 8.6 9 Z"/>
    <path class="s ac" d="M20 4 H28 A2 2 0 0 1 30 6 V8 A2 2 0 0 1 28 10 H20 A2 2 0 0 1 18 8 V6 A2 2 0 0 1 20 4 Z"/>
    </g>
    <g data-part="bin">
    <path class="s" d="M9 16 H39 L36.4 41 A3.6 3.6 0 0 1 32.8 44.4 H15.2 A3.6 3.6 0 0 1 11.6 41 Z"/>
    <path d="M24 22 L19 30 M24 22 L29 30 M19 36 L29 36"/>
    </g>`,
  pen: { 0: "M40.7 12.3 L7.3 12.3", 2: [33.8, 7.4] },
  parts: { lid: null, bin: null },
  motion: [
    { verb: "slide", part: "lid", by: [0, -3], hold: 50, sfx: "clink" },
  ],
};
