// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ssl-certificate", label: "Ssl certificate", group: "API & keys", story: "The name is checked", color: "#4A90FF", accent: "#2FC274",
  body: "ui", size: 0.5,
  glass: { front: ["lock"], back: ["paper"], top: ["bow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="paper">
    <path class="sh" d="M7.4 5 H40.6 A4.4 4.4 0 0 1 45 9.4 V29.6 A4.4 4.4 0 0 1 40.6 34 H7.4 A4.4 4.4 0 0 1 3 29.6 V9.4 A4.4 4.4 0 0 1 7.4 5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7.4 5 H40.6 A4.4 4.4 0 0 1 45 9.4 V29.6 A4.4 4.4 0 0 1 40.6 34 H7.4 A4.4 4.4 0 0 1 3 29.6 V9.4 A4.4 4.4 0 0 1 7.4 5 Z" fill="#4A90FF"/>
    <path d="M11 13.6 L33 13.6 M11 21 L21 21" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="bow">
    <path class="sh" d="M27 33 V28 A7 7 0 0 1 41 28 V33 H37.4 V28 A3.4 3.4 0 0 0 30.6 28 V33 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M27 33 V28 A7 7 0 0 1 41 28 V33 H37.4 V28 A3.4 3.4 0 0 0 30.6 28 V33 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="lock">
    <path class="sh" d="M28.4 30 H39.6 A3.4 3.4 0 0 1 43 33.4 V41.2 A3.4 3.4 0 0 1 39.6 44.6 H28.4 A3.4 3.4 0 0 1 25 41.2 V33.4 A3.4 3.4 0 0 1 28.4 30 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M28.4 30 H39.6 A3.4 3.4 0 0 1 43 33.4 V41.2 A3.4 3.4 0 0 1 39.6 44.6 H28.4 A3.4 3.4 0 0 1 25 41.2 V33.4 A3.4 3.4 0 0 1 28.4 30 Z" fill="#2FC274"/>
    <circle cx="34" cy="37" r="2.3" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="paper">
    <path class="gap" d="M7.4 5 H40.6 A4.4 4.4 0 0 1 45 9.4 V29.6 A4.4 4.4 0 0 1 40.6 34 H7.4 A4.4 4.4 0 0 1 3 29.6 V9.4 A4.4 4.4 0 0 1 7.4 5 Z"/>
    <path d="M7.4 5 H40.6 A4.4 4.4 0 0 1 45 9.4 V29.6 A4.4 4.4 0 0 1 40.6 34 H7.4 A4.4 4.4 0 0 1 3 29.6 V9.4 A4.4 4.4 0 0 1 7.4 5 Z"/>
    <path class="ko" d="M11 13.74 Q11 15.44 12.7 15.44 L31.3 15.44 Q33 15.44 33 13.74 L33 13.46 Q33 11.76 31.3 11.76 L12.7 11.76 Q11 11.76 11 13.46 Z"/>
    <path class="ko" d="M11 21.14 Q11 22.84 12.7 22.84 L19.3 22.84 Q21 22.84 21 21.14 L21 20.86 Q21 19.16 19.3 19.16 L12.7 19.16 Q11 19.16 11 20.86 Z"/>
    </g>
    <g data-part="bow">
    <path class="gap" d="M27 33 V28 A7 7 0 0 1 41 28 V33 H37.4 V28 A3.4 3.4 0 0 0 30.6 28 V33 Z"/>
    <path d="M27 33 V28 A7 7 0 0 1 41 28 V33 H37.4 V28 A3.4 3.4 0 0 0 30.6 28 V33 Z"/>
    </g>
    <g data-part="lock">
    <path class="gap" d="M28.4 30 H39.6 A3.4 3.4 0 0 1 43 33.4 V41.2 A3.4 3.4 0 0 1 39.6 44.6 H28.4 A3.4 3.4 0 0 1 25 41.2 V33.4 A3.4 3.4 0 0 1 28.4 30 Z"/>
    <path d="M28.4 30 H39.6 A3.4 3.4 0 0 1 43 33.4 V41.2 A3.4 3.4 0 0 1 39.6 44.6 H28.4 A3.4 3.4 0 0 1 25 41.2 V33.4 A3.4 3.4 0 0 1 28.4 30 Z"/>
    <circle class="ko" cx="34" cy="37" r="2.3"/>
    </g>`,
  line: `
    <g data-part="paper">
    <path class="s" d="M7.4 5 H40.6 A4.4 4.4 0 0 1 45 9.4 V29.6 A4.4 4.4 0 0 1 40.6 34 H7.4 A4.4 4.4 0 0 1 3 29.6 V9.4 A4.4 4.4 0 0 1 7.4 5 Z"/>
    <path d="M11 13.6 L33 13.6 M11 21 L21 21"/>
    </g>
    <g data-part="bow">
    <path class="s ac" d="M27 33 V28 A7 7 0 0 1 41 28 V33 H37.4 V28 A3.4 3.4 0 0 0 30.6 28 V33 Z"/>
    </g>
    <g data-part="lock">
    <path class="s ac" d="M28.4 30 H39.6 A3.4 3.4 0 0 1 43 33.4 V41.2 A3.4 3.4 0 0 1 39.6 44.6 H28.4 A3.4 3.4 0 0 1 25 41.2 V33.4 A3.4 3.4 0 0 1 28.4 30 Z"/>
    <circle class="dot" cx="34" cy="37" r="1.95"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 2: "M28.8 31.72 L28.83 28.43 Q28.84 27.34 29.21 26.31 Q29.57 25.27 30.36 24.52 L30.52 24.37 Q31.46 23.46 32.73 23.13 Q34 22.8 35.27 23.13 Q36.54 23.46 37.48 24.37 L37.64 24.52 Q38.43 25.27 38.79 26.31 Q39.16 27.34 39.17 28.43 L39.2 31.72" },
  parts: { paper: null, bow: null, lock: null },
  motion: [
    { verb: "slide", part: "bow", by: [0, -3], hold: 50, sfx: "latch" },
  ],
};
