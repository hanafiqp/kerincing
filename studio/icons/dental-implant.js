// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dental-implant", label: "Dental implant", group: "Medicine", story: "Screwed in for life", color: "#A3B1CC", accent: "#4A90FF",
  body: "metal", size: 0.3,
  glass: { front: ["post"], back: ["crown"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="crown">
    <path class="sh" d="M12 21 C7 12 12 4 18 4 C21 4 22 5.4 24 5.4 C26 5.4 27 4 30 4 C36 4 41 12 36 21 C34 23.6 14 23.6 12 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12 21 C7 12 12 4 18 4 C21 4 22 5.4 24 5.4 C26 5.4 27 4 30 4 C36 4 41 12 36 21 C34 23.6 14 23.6 12 21 Z" fill="#4A90FF"/>
    </g>
    <g data-part="post">
    <path class="sh" d="M18 25 H30 L28 41 L24 45.6 L20 41 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M18 25 H30 L28 41 L24 45.6 L20 41 Z" fill="#A3B1CC"/>
    <path d="M19.6 31.6 L28.4 29.6 M20.6 37.6 L27.4 35.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="crown">
    <path class="gap" d="M12 21 C7 12 12 4 18 4 C21 4 22 5.4 24 5.4 C26 5.4 27 4 30 4 C36 4 41 12 36 21 C34 23.6 14 23.6 12 21 Z"/>
    <path d="M12 21 C7 12 12 4 18 4 C21 4 22 5.4 24 5.4 C26 5.4 27 4 30 4 C36 4 41 12 36 21 C34 23.6 14 23.6 12 21 Z"/>
    </g>
    <g data-part="post">
    <path class="gap" d="M18 25 H30 L28 41 L24 45.6 L20 41 Z"/>
    <path d="M18 25 H30 L28 41 L24 45.6 L20 41 Z"/>
    <path class="ko" d="M19.62 31.71 Q19.94 33.07 21.3 32.76 L27.37 31.38 Q28.74 31.07 28.42 29.71 L28.38 29.49 Q28.06 28.13 26.7 28.44 L20.63 29.82 Q19.26 30.13 19.58 31.49 Z"/>
    <path class="ko" d="M20.63 37.71 Q21.03 39.05 22.37 38.66 L26.48 37.45 Q27.83 37.05 27.43 35.71 L27.37 35.49 Q26.97 34.15 25.63 34.54 L21.52 35.75 Q20.17 36.15 20.57 37.49 Z"/>
    </g>`,
  line: `
    <g data-part="crown">
    <path class="s ac" d="M12 21 C7 12 12 4 18 4 C21 4 22 5.4 24 5.4 C26 5.4 27 4 30 4 C36 4 41 12 36 21 C34 23.6 14 23.6 12 21 Z"/>
    </g>
    <g data-part="post">
    <path class="s" d="M18 25 H30 L28 41 L24 45.6 L20 41 Z"/>
    <path d="M19.6 31.6 L28.4 29.6 M20.6 37.6 L27.4 35.6"/>
    </g>`,
  pen: { 0: [39.2, 6.2] },
  parts: { crown: null, post: null },
  motion: [
    { verb: "slide", part: "crown", by: [0, 2.4], hold: 50, sfx: "rasp" },
  ],
};
