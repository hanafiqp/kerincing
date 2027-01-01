// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "group-booking", label: "Group booking", group: "Hotel desk", story: "Forty guests, one bus", color: "#FF8A3D", accent: "#4A90FF",
  body: "ui", size: 0.6,
  glass: { front: ["page"], back: ["people", "lead"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="people">
    <path class="sh" d="M6 9.4 A5 5 0 1 0 16 9.4 A5 5 0 1 0 6 9.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 9.4 A5 5 0 1 0 16 9.4 A5 5 0 1 0 6 9.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M18.4 7.6 A5.6 5.6 0 1 0 29.6 7.6 A5.6 5.6 0 1 0 18.4 7.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18.4 7.6 A5.6 5.6 0 1 0 29.6 7.6 A5.6 5.6 0 1 0 18.4 7.6 Z" fill="#4A90FF"/>
    <path class="sh" d="M32 9.4 A5 5 0 1 0 42 9.4 A5 5 0 1 0 32 9.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M32 9.4 A5 5 0 1 0 42 9.4 A5 5 0 1 0 32 9.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M3 24 C3 18.4 6.4 16 11 16 C15 16 17 17 18 19 V24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3 24 C3 18.4 6.4 16 11 16 C15 16 17 17 18 19 V24 Z" fill="#4A90FF"/>
    <path class="sh" d="M45 24 C45 18.4 41.6 16 37 16 C33 16 31 17 30 19 V24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M45 24 C45 18.4 41.6 16 37 16 C33 16 31 17 30 19 V24 Z" fill="#4A90FF"/>
    </g>
    <g data-part="lead">
    <path class="sh" d="M15.6 24 C15.6 17.4 19 14.8 24 14.8 C29 14.8 32.4 17.4 32.4 24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M15.6 24 C15.6 17.4 19 14.8 24 14.8 C29 14.8 32.4 17.4 32.4 24 Z" fill="#4A90FF"/>
    </g>
    <g data-part="page">
    <path class="sh" d="M7.4 25.4 H40.6 A4.4 4.4 0 0 1 45 29.8 V40.6 A4.4 4.4 0 0 1 40.6 45 H7.4 A4.4 4.4 0 0 1 3 40.6 V29.8 A4.4 4.4 0 0 1 7.4 25.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.4 25.4 H40.6 A4.4 4.4 0 0 1 45 29.8 V40.6 A4.4 4.4 0 0 1 40.6 45 H7.4 A4.4 4.4 0 0 1 3 40.6 V29.8 A4.4 4.4 0 0 1 7.4 25.4 Z" fill="#FF8A3D"/>
    <path d="M10 35 L14 35 M21 35 L27 35 M34 35 L38 35" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="people">
    <path class="gap" d="M6 9.4 A5 5 0 1 0 16 9.4 A5 5 0 1 0 6 9.4 Z"/>
    <path d="M6 9.4 A5 5 0 1 0 16 9.4 A5 5 0 1 0 6 9.4 Z"/>
    <path class="gap" d="M18.4 7.6 A5.6 5.6 0 1 0 29.6 7.6 A5.6 5.6 0 1 0 18.4 7.6 Z"/>
    <path d="M18.4 7.6 A5.6 5.6 0 1 0 29.6 7.6 A5.6 5.6 0 1 0 18.4 7.6 Z"/>
    <path class="gap" d="M32 9.4 A5 5 0 1 0 42 9.4 A5 5 0 1 0 32 9.4 Z"/>
    <path d="M32 9.4 A5 5 0 1 0 42 9.4 A5 5 0 1 0 32 9.4 Z"/>
    <path class="gap" d="M3 24 C3 18.4 6.4 16 11 16 C15 16 17 17 18 19 V24 Z"/>
    <path d="M3 24 C3 18.4 6.4 16 11 16 C15 16 17 17 18 19 V24 Z"/>
    <path class="gap" d="M45 24 C45 18.4 41.6 16 37 16 C33 16 31 17 30 19 V24 Z"/>
    <path d="M45 24 C45 18.4 41.6 16 37 16 C33 16 31 17 30 19 V24 Z"/>
    </g>
    <g data-part="lead">
    <path class="gap" d="M15.6 24 C15.6 17.4 19 14.8 24 14.8 C29 14.8 32.4 17.4 32.4 24 Z"/>
    <path d="M15.6 24 C15.6 17.4 19 14.8 24 14.8 C29 14.8 32.4 17.4 32.4 24 Z"/>
    </g>
    <g data-part="page">
    <path class="gap" d="M7.4 25.4 H40.6 A4.4 4.4 0 0 1 45 29.8 V40.6 A4.4 4.4 0 0 1 40.6 45 H7.4 A4.4 4.4 0 0 1 3 40.6 V29.8 A4.4 4.4 0 0 1 7.4 25.4 Z"/>
    <path d="M7.4 25.4 H40.6 A4.4 4.4 0 0 1 45 29.8 V40.6 A4.4 4.4 0 0 1 40.6 45 H7.4 A4.4 4.4 0 0 1 3 40.6 V29.8 A4.4 4.4 0 0 1 7.4 25.4 Z"/>
    <path class="ko" d="M10 35.38 Q10 37.38 12 37.38 L12 37.38 Q14 37.38 14 35.38 L14 34.62 Q14 32.62 12 32.62 L12 32.62 Q10 32.62 10 34.62 Z"/>
    <path class="ko" d="M21 35.18 Q21 37.38 23.2 37.38 L24.8 37.38 Q27 37.38 27 35.18 L27 34.82 Q27 32.62 24.8 32.62 L23.2 32.62 Q21 32.62 21 34.82 Z"/>
    <path class="ko" d="M34 35.38 Q34 37.38 36 37.38 L36 37.38 Q38 37.38 38 35.38 L38 34.62 Q38 32.62 36 32.62 L36 32.62 Q34 32.62 34 34.62 Z"/>
    </g>`,
  line: `
    <g data-part="people">
    <path class="s ac" d="M6 9.4 A5 5 0 1 0 16 9.4 A5 5 0 1 0 6 9.4 Z"/>
    <path class="s ac" d="M18.4 7.6 A5.6 5.6 0 1 0 29.6 7.6 A5.6 5.6 0 1 0 18.4 7.6 Z"/>
    <path class="s ac" d="M32 9.4 A5 5 0 1 0 42 9.4 A5 5 0 1 0 32 9.4 Z"/>
    <path class="s ac" d="M3 24 C3 18.4 6.4 16 11 16 C15 16 17 17 18 19 V24 Z"/>
    <path class="s ac" d="M45 24 C45 18.4 41.6 16 37 16 C33 16 31 17 30 19 V24 Z"/>
    </g>
    <g data-part="lead">
    <path class="s ac" d="M15.6 24 C15.6 17.4 19 14.8 24 14.8 C29 14.8 32.4 17.4 32.4 24 Z"/>
    </g>
    <g data-part="page">
    <path class="s" d="M7.4 25.4 H40.6 A4.4 4.4 0 0 1 45 29.8 V40.6 A4.4 4.4 0 0 1 40.6 45 H7.4 A4.4 4.4 0 0 1 3 40.6 V29.8 A4.4 4.4 0 0 1 7.4 25.4 Z"/>
    <path d="M10 35 L14 35 M21 35 L27 35 M34 35 L38 35"/>
    </g>`,
  pen: { 3: "M3.76 21.84 L10.42 20.01 L16.98 20.56", 4: "M44.24 21.84 L37.58 20.01 L31.02 20.56", 5: "M16.33 20.84 L24 19.4 L31.67 20.84", 6: [41.6, 7.4] },
  parts: { people: null, lead: null, page: null },
  motion: [
    { verb: "slide", part: "people", by: [0, -2], hold: 50, sfx: "greet" },
    { verb: "slide", part: "lead", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
