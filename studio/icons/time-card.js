// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "time-card", label: "Time card", group: "Desk & paper", story: "Clocked in", color: "#FF8A3D", accent: "#4A90FF",
  body: "paper", size: 0.2,
  glass: { front: ["machine"], back: ["card"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="machine">
    <path class="sh" d="M9 20 H39 A4 4 0 0 1 43 24 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 V24 A4 4 0 0 1 9 20 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 20 H39 A4 4 0 0 1 43 24 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 V24 A4 4 0 0 1 9 20 Z" fill="#4A90FF"/>
    <path d="M24 30 L36 30 M24 37 L33 37" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="14" cy="33" r="3" fill="#fff"/>
    </g>
    <g data-part="card">
    <path class="sh" d="M15.6 3 H32.4 A2.6 2.6 0 0 1 35 5.6 V21.4 A2.6 2.6 0 0 1 32.4 24 H15.6 A2.6 2.6 0 0 1 13 21.4 V5.6 A2.6 2.6 0 0 1 15.6 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15.6 3 H32.4 A2.6 2.6 0 0 1 35 5.6 V21.4 A2.6 2.6 0 0 1 32.4 24 H15.6 A2.6 2.6 0 0 1 13 21.4 V5.6 A2.6 2.6 0 0 1 15.6 3 Z" fill="#FF8A3D"/>
    <path d="M18 9 L30 9 M18 15 L26 15" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="machine">
    <path class="gap" d="M9 20 H39 A4 4 0 0 1 43 24 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 V24 A4 4 0 0 1 9 20 Z"/>
    <path d="M9 20 H39 A4 4 0 0 1 43 24 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 V24 A4 4 0 0 1 9 20 Z"/>
    <path class="ko" d="M24 30.12 Q24 31.62 25.5 31.62 L34.5 31.62 Q36 31.62 36 30.12 L36 29.88 Q36 28.38 34.5 28.38 L25.5 28.38 Q24 28.38 24 29.88 Z"/>
    <path class="ko" d="M24 37.12 Q24 38.62 25.5 38.62 L31.5 38.62 Q33 38.62 33 37.12 L33 36.88 Q33 35.38 31.5 35.38 L25.5 35.38 Q24 35.38 24 36.88 Z"/>
    <circle class="ko" cx="14" cy="33" r="3"/>
    </g>
    <g data-part="card">
    <path class="gap" d="M15.6 3 H32.4 A2.6 2.6 0 0 1 35 5.6 V21.4 A2.6 2.6 0 0 1 32.4 24 H15.6 A2.6 2.6 0 0 1 13 21.4 V5.6 A2.6 2.6 0 0 1 15.6 3 Z"/>
    <path d="M15.6 3 H32.4 A2.6 2.6 0 0 1 35 5.6 V21.4 A2.6 2.6 0 0 1 32.4 24 H15.6 A2.6 2.6 0 0 1 13 21.4 V5.6 A2.6 2.6 0 0 1 15.6 3 Z"/>
    <path class="ko" d="M18 9.11 Q18 10.51 19.4 10.51 L28.6 10.51 Q30 10.51 30 9.11 L30 8.89 Q30 7.49 28.6 7.49 L19.4 7.49 Q18 7.49 18 8.89 Z"/>
    <path class="ko" d="M18 15.11 Q18 16.51 19.4 16.51 L24.6 16.51 Q26 16.51 26 15.11 L26 14.89 Q26 13.49 24.6 13.49 L19.4 13.49 Q18 13.49 18 14.89 Z"/>
    </g>`,
  line: `
    <g data-part="machine">
    <path class="s ac" d="M9 20 H39 A4 4 0 0 1 43 24 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 V24 A4 4 0 0 1 9 20 Z"/>
    <path d="M24 30 L36 30 M24 37 L33 37"/>
    <circle class="dot" cx="14" cy="33" r="2.55"/>
    </g>
    <g data-part="card">
    <path class="s" d="M15.6 3 H32.4 A2.6 2.6 0 0 1 35 5.6 V21.4 A2.6 2.6 0 0 1 32.4 24 H15.6 A2.6 2.6 0 0 1 13 21.4 V5.6 A2.6 2.6 0 0 1 15.6 3 Z"/>
    <path d="M18 9 L30 9 M18 15 L26 15"/>
    </g>`,
  pen: { 0: [38, 7.4], 3: [22.4, 6.2] },
  parts: { machine: null, card: null },
  motion: [
    { verb: "slide", part: "card", by: [0, 4], hold: 90, sfx: "stamp" },
  ],
};
