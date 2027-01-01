// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "escrow", label: "Escrow", group: "Money matters", story: "Safe until both are happy", color: "#4A90FF", accent: "#FFBE2E",
  body: "ui", size: 0.6,
  glass: { front: ["coin"], back: ["people"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="people">
    <path class="sh" d="M4.4 9.4 A5.6 5.6 0 1 0 15.6 9.4 A5.6 5.6 0 1 0 4.4 9.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4.4 9.4 A5.6 5.6 0 1 0 15.6 9.4 A5.6 5.6 0 1 0 4.4 9.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M32.4 9.4 A5.6 5.6 0 1 0 43.6 9.4 A5.6 5.6 0 1 0 32.4 9.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M32.4 9.4 A5.6 5.6 0 1 0 43.6 9.4 A5.6 5.6 0 1 0 32.4 9.4 Z" fill="#4A90FF"/>
    <path class="sh" d="M2.6 27 C2.6 20 5 17.6 10 17.6 C15 17.6 17.4 20 17.4 27 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M2.6 27 C2.6 20 5 17.6 10 17.6 C15 17.6 17.4 20 17.4 27 Z" fill="#4A90FF"/>
    <path class="sh" d="M30.6 27 C30.6 20 33 17.6 38 17.6 C43 17.6 45.4 20 45.4 27 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M30.6 27 C30.6 20 33 17.6 38 17.6 C43 17.6 45.4 20 45.4 27 Z" fill="#4A90FF"/>
    </g>
    <g data-part="coin">
    <path class="sh" d="M12 33 A12 12 0 1 0 36 33 A12 12 0 1 0 12 33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12 33 A12 12 0 1 0 36 33 A12 12 0 1 0 12 33 Z" fill="#FFBE2E"/>
    <path d="M24 33 L24 38" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="30.4" r="3.1" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="people">
    <path class="gap" d="M4.4 9.4 A5.6 5.6 0 1 0 15.6 9.4 A5.6 5.6 0 1 0 4.4 9.4 Z"/>
    <path d="M4.4 9.4 A5.6 5.6 0 1 0 15.6 9.4 A5.6 5.6 0 1 0 4.4 9.4 Z"/>
    <path class="gap" d="M32.4 9.4 A5.6 5.6 0 1 0 43.6 9.4 A5.6 5.6 0 1 0 32.4 9.4 Z"/>
    <path d="M32.4 9.4 A5.6 5.6 0 1 0 43.6 9.4 A5.6 5.6 0 1 0 32.4 9.4 Z"/>
    <path class="gap" d="M2.6 27 C2.6 20 5 17.6 10 17.6 C15 17.6 17.4 20 17.4 27 Z"/>
    <path d="M2.6 27 C2.6 20 5 17.6 10 17.6 C15 17.6 17.4 20 17.4 27 Z"/>
    <path class="gap" d="M30.6 27 C30.6 20 33 17.6 38 17.6 C43 17.6 45.4 20 45.4 27 Z"/>
    <path d="M30.6 27 C30.6 20 33 17.6 38 17.6 C43 17.6 45.4 20 45.4 27 Z"/>
    </g>
    <g data-part="coin">
    <path class="gap" d="M12 33 A12 12 0 1 0 36 33 A12 12 0 1 0 12 33 Z"/>
    <path d="M12 33 A12 12 0 1 0 36 33 A12 12 0 1 0 12 33 Z"/>
    <path class="ko" d="M23.86 33 Q22.16 33 22.16 34.7 L22.16 36.3 Q22.16 38 23.86 38 L24.14 38 Q25.84 38 25.84 36.3 L25.84 34.7 Q25.84 33 24.14 33 Z"/>
    <circle class="ko" cx="24" cy="30.4" r="3.1"/>
    </g>`,
  line: `
    <g data-part="people">
    <path class="s" d="M4.4 9.4 A5.6 5.6 0 1 0 15.6 9.4 A5.6 5.6 0 1 0 4.4 9.4 Z"/>
    <path class="s" d="M32.4 9.4 A5.6 5.6 0 1 0 43.6 9.4 A5.6 5.6 0 1 0 32.4 9.4 Z"/>
    <path class="s" d="M2.6 27 C2.6 20 5 17.6 10 17.6 C15 17.6 17.4 20 17.4 27 Z"/>
    <path class="s" d="M30.6 27 C30.6 20 33 17.6 38 17.6 C43 17.6 45.4 20 45.4 27 Z"/>
    </g>
    <g data-part="coin">
    <path class="s ac" d="M12 33 A12 12 0 1 0 36 33 A12 12 0 1 0 12 33 Z"/>
    <path d="M24 33 L24 38"/>
    <circle class="dot" cx="24" cy="30.4" r="2.63"/>
    </g>`,
  pen: { 4: [30.2, 6.2] },
  parts: { people: null, coin: null },
  motion: [
    { verb: "pop", part: "coin", scale: 1.12, sfx: "latch" },
    { verb: "slide", part: "people", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
