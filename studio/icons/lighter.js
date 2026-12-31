// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lighter", label: "Lighter", group: "Everyday things", story: "Flick", color: "#4A90FF", accent: "#FF8A3D",
  body: "metal", size: 0.2,
  glass: { front: ["body"], back: ["flame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flame">
    <path class="sh" d="M19 2 C25 7 25 11 22 14 H16 C13 10 18 7 19 2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19 2 C25 7 25 11 22 14 H16 C13 10 18 7 19 2 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9 24 H37 V40 A4.4 4.4 0 0 1 32.6 44.4 H13.4 A4.4 4.4 0 0 1 9 40 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 24 H37 V40 A4.4 4.4 0 0 1 32.6 44.4 H13.4 A4.4 4.4 0 0 1 9 40 Z" fill="#4A90FF"/>
    <path class="sh" d="M12.6 16 H23.4 A1.6 1.6 0 0 1 25 17.6 V23.4 A1.6 1.6 0 0 1 23.4 25 H12.6 A1.6 1.6 0 0 1 11 23.4 V17.6 A1.6 1.6 0 0 1 12.6 16 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12.6 16 H23.4 A1.6 1.6 0 0 1 25 17.6 V23.4 A1.6 1.6 0 0 1 23.4 25 H12.6 A1.6 1.6 0 0 1 11 23.4 V17.6 A1.6 1.6 0 0 1 12.6 16 Z" fill="#4A90FF"/>
    <path class="sh" d="M33.11 9.66 L37.96 10.87 A3 3 14 0 1 40.15 14.51 L38.7 20.33 A3 3 14 0 1 35.06 22.52 L30.21 21.31 A3 3 14 0 1 28.02 17.67 L29.47 11.85 A3 3 14 0 1 33.11 9.66 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M33.11 9.66 L37.96 10.87 A3 3 14 0 1 40.15 14.51 L38.7 20.33 A3 3 14 0 1 35.06 22.52 L30.21 21.31 A3 3 14 0 1 28.02 17.67 L29.47 11.85 A3 3 14 0 1 33.11 9.66 Z" fill="#4A90FF"/>
    <path d="M17 32 L29 32" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flame">
    <path class="gap" d="M19 2 C25 7 25 11 22 14 H16 C13 10 18 7 19 2 Z"/>
    <path d="M19 2 C25 7 25 11 22 14 H16 C13 10 18 7 19 2 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9 24 H37 V40 A4.4 4.4 0 0 1 32.6 44.4 H13.4 A4.4 4.4 0 0 1 9 40 Z"/>
    <path d="M9 24 H37 V40 A4.4 4.4 0 0 1 32.6 44.4 H13.4 A4.4 4.4 0 0 1 9 40 Z"/>
    <path class="gap" d="M12.6 16 H23.4 A1.6 1.6 0 0 1 25 17.6 V23.4 A1.6 1.6 0 0 1 23.4 25 H12.6 A1.6 1.6 0 0 1 11 23.4 V17.6 A1.6 1.6 0 0 1 12.6 16 Z"/>
    <path d="M12.6 16 H23.4 A1.6 1.6 0 0 1 25 17.6 V23.4 A1.6 1.6 0 0 1 23.4 25 H12.6 A1.6 1.6 0 0 1 11 23.4 V17.6 A1.6 1.6 0 0 1 12.6 16 Z"/>
    <path class="gap" d="M33.11 9.66 L37.96 10.87 A3 3 14 0 1 40.15 14.51 L38.7 20.33 A3 3 14 0 1 35.06 22.52 L30.21 21.31 A3 3 14 0 1 28.02 17.67 L29.47 11.85 A3 3 14 0 1 33.11 9.66 Z"/>
    <path d="M33.11 9.66 L37.96 10.87 A3 3 14 0 1 40.15 14.51 L38.7 20.33 A3 3 14 0 1 35.06 22.52 L30.21 21.31 A3 3 14 0 1 28.02 17.67 L29.47 11.85 A3 3 14 0 1 33.11 9.66 Z"/>
    <path class="ko" d="M17 32.14 Q17 33.94 18.8 33.94 L27.2 33.94 Q29 33.94 29 32.14 L29 31.86 Q29 30.06 27.2 30.06 L18.8 30.06 Q17 30.06 17 31.86 Z"/>
    </g>`,
  line: `
    <g data-part="flame">
    <path class="s ac" d="M19 2 C25 7 25 11 22 14 H16 C13 10 18 7 19 2 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9 24 H37 V40 A4.4 4.4 0 0 1 32.6 44.4 H13.4 A4.4 4.4 0 0 1 9 40 Z"/>
    <path class="s" d="M12.6 16 H23.4 A1.6 1.6 0 0 1 25 17.6 V23.4 A1.6 1.6 0 0 1 23.4 25 H12.6 A1.6 1.6 0 0 1 11 23.4 V17.6 A1.6 1.6 0 0 1 12.6 16 Z"/>
    <path class="s" d="M33.11 9.66 L37.96 10.87 A3 3 14 0 1 40.15 14.51 L38.7 20.33 A3 3 14 0 1 35.06 22.52 L30.21 21.31 A3 3 14 0 1 28.02 17.67 L29.47 11.85 A3 3 14 0 1 33.11 9.66 Z"/>
    <path d="M17 32 L29 32"/>
    </g>`,
  pen: { 0: "M16.8 4.72 L19.72 9.94 L18.49 13.48", 1: [33.8, 6.7] },
  parts: { flame: null, body: null },
  motion: [
    { verb: "pop", part: "flame", scale: 1.16, sfx: "fire" },
  ],
};
