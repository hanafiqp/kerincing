// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "humidifier", label: "Humidifier", group: "Home things", story: "A cool mist", color: "#4A90FF", accent: "#16B8C4",
  body: "plastic", size: 1,
  glass: { front: ["tank"], back: ["mist"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mist">
    <path class="sh" d="M15.6 9 A4.4 4.4 0 1 0 24.4 9 A4.4 4.4 0 1 0 15.6 9 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M15.6 9 A4.4 4.4 0 1 0 24.4 9 A4.4 4.4 0 1 0 15.6 9 Z" fill="#16B8C4"/>
    <path class="sh" d="M24.4 6.4 A3.6 3.6 0 1 0 31.6 6.4 A3.6 3.6 0 1 0 24.4 6.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M24.4 6.4 A3.6 3.6 0 1 0 31.6 6.4 A3.6 3.6 0 1 0 24.4 6.4 Z" fill="#16B8C4"/>
    <path class="sh" d="M25.6 13 A3 3 0 1 0 31.6 13 A3 3 0 1 0 25.6 13 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M25.6 13 A3 3 0 1 0 31.6 13 A3 3 0 1 0 25.6 13 Z" fill="#16B8C4"/>
    </g>
    <g data-part="tank">
    <path class="sh" d="M24 17 C33 17 38 25 38 33 A10.6 10.6 0 0 1 27.4 43.6 H20.6 A10.6 10.6 0 0 1 10 33 C10 25 15 17 24 17 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 17 C33 17 38 25 38 33 A10.6 10.6 0 0 1 27.4 43.6 H20.6 A10.6 10.6 0 0 1 10 33 C10 25 15 17 24 17 Z" fill="#4A90FF"/>
    <path d="M19 34 L29 34" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mist">
    <path class="gap" d="M15.6 9 A4.4 4.4 0 1 0 24.4 9 A4.4 4.4 0 1 0 15.6 9 Z"/>
    <path d="M15.6 9 A4.4 4.4 0 1 0 24.4 9 A4.4 4.4 0 1 0 15.6 9 Z"/>
    <path class="gap" d="M24.4 6.4 A3.6 3.6 0 1 0 31.6 6.4 A3.6 3.6 0 1 0 24.4 6.4 Z"/>
    <path d="M24.4 6.4 A3.6 3.6 0 1 0 31.6 6.4 A3.6 3.6 0 1 0 24.4 6.4 Z"/>
    <path class="gap" d="M25.6 13 A3 3 0 1 0 31.6 13 A3 3 0 1 0 25.6 13 Z"/>
    <path d="M25.6 13 A3 3 0 1 0 31.6 13 A3 3 0 1 0 25.6 13 Z"/>
    </g>
    <g data-part="tank">
    <path class="gap" d="M24 17 C33 17 38 25 38 33 A10.6 10.6 0 0 1 27.4 43.6 H20.6 A10.6 10.6 0 0 1 10 33 C10 25 15 17 24 17 Z"/>
    <path d="M24 17 C33 17 38 25 38 33 A10.6 10.6 0 0 1 27.4 43.6 H20.6 A10.6 10.6 0 0 1 10 33 C10 25 15 17 24 17 Z"/>
    <path class="ko" d="M19 34.14 Q19 35.84 20.7 35.84 L27.3 35.84 Q29 35.84 29 34.14 L29 33.86 Q29 32.16 27.3 32.16 L20.7 32.16 Q19 32.16 19 33.86 Z"/>
    </g>`,
  line: `
    <g data-part="mist">
    <path class="s ac" d="M15.6 9 A4.4 4.4 0 1 0 24.4 9 A4.4 4.4 0 1 0 15.6 9 Z"/>
    <path class="s ac" d="M24.4 6.4 A3.6 3.6 0 1 0 31.6 6.4 A3.6 3.6 0 1 0 24.4 6.4 Z"/>
    <path class="s ac" d="M25.6 13 A3 3 0 1 0 31.6 13 A3 3 0 1 0 25.6 13 Z"/>
    </g>
    <g data-part="tank">
    <path class="s" d="M24 17 C33 17 38 25 38 33 A10.6 10.6 0 0 1 27.4 43.6 H20.6 A10.6 10.6 0 0 1 10 33 C10 25 15 17 24 17 Z"/>
    <path d="M19 34 L29 34"/>
    </g>`,
  pen: { 3: [11.6, 6.4] },
  parts: { mist: null, tank: null },
  motion: [
    { verb: "slide", part: "mist", by: [0, -3], hold: 160, sfx: "steam" },
  ],
};
