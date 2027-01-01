// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "petty-cash", label: "Petty cash", group: "Money matters", story: "For stamps and biscuits", color: "#16B8C4", accent: "#FFBE2E",
  body: "metal", size: 0.6,
  glass: { front: ["lock"], back: ["handle", "box"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handle">
    <path class="sh" d="M16.2 14 Q18.2 14 18.2 12 L18.2 10.8 Q18.2 7.6 21.4 7.6 L26.6 7.6 Q29.8 7.6 29.8 10.8 L29.8 12 Q29.8 14 31.8 14 L32.2 14 Q34.2 14 34.2 12 L34.2 7.2 Q34.2 3.2 30.2 3.2 L17.8 3.2 Q13.8 3.2 13.8 7.2 L13.8 12 Q13.8 14 15.8 14 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.2 14 Q18.2 14 18.2 12 L18.2 10.8 Q18.2 7.6 21.4 7.6 L26.6 7.6 Q29.8 7.6 29.8 10.8 L29.8 12 Q29.8 14 31.8 14 L32.2 14 Q34.2 14 34.2 12 L34.2 7.2 Q34.2 3.2 30.2 3.2 L17.8 3.2 Q13.8 3.2 13.8 7.2 L13.8 12 Q13.8 14 15.8 14 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M8 12 H40 A5 5 0 0 1 45 17 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V17 A5 5 0 0 1 8 12 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 12 H40 A5 5 0 0 1 45 17 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V17 A5 5 0 0 1 8 12 Z" fill="#16B8C4"/>
    <path d="M4.4 23 L43.6 23" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="lock">
    <path class="sh" d="M18.6 26 A5.4 5.4 0 1 0 29.4 26 A5.4 5.4 0 1 0 18.6 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.6 26 A5.4 5.4 0 1 0 29.4 26 A5.4 5.4 0 1 0 18.6 26 Z" fill="#FFBE2E"/>
    <circle cx="24" cy="26" r="1.7" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handle">
    <path class="gap" d="M16.2 14 Q18.2 14 18.2 12 L18.2 10.8 Q18.2 7.6 21.4 7.6 L26.6 7.6 Q29.8 7.6 29.8 10.8 L29.8 12 Q29.8 14 31.8 14 L32.2 14 Q34.2 14 34.2 12 L34.2 7.2 Q34.2 3.2 30.2 3.2 L17.8 3.2 Q13.8 3.2 13.8 7.2 L13.8 12 Q13.8 14 15.8 14 Z"/>
    <path d="M16.2 14 Q18.2 14 18.2 12 L18.2 10.8 Q18.2 7.6 21.4 7.6 L26.6 7.6 Q29.8 7.6 29.8 10.8 L29.8 12 Q29.8 14 31.8 14 L32.2 14 Q34.2 14 34.2 12 L34.2 7.2 Q34.2 3.2 30.2 3.2 L17.8 3.2 Q13.8 3.2 13.8 7.2 L13.8 12 Q13.8 14 15.8 14 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M8 12 H40 A5 5 0 0 1 45 17 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V17 A5 5 0 0 1 8 12 Z"/>
    <path d="M8 12 H40 A5 5 0 0 1 45 17 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V17 A5 5 0 0 1 8 12 Z"/>
    <path class="ko" d="M4.4 23.11 Q4.4 24.51 5.8 24.51 L42.2 24.51 Q43.6 24.51 43.6 23.11 L43.6 22.89 Q43.6 21.49 42.2 21.49 L5.8 21.49 Q4.4 21.49 4.4 22.89 Z"/>
    </g>
    <g data-part="lock">
    <path class="gap" d="M18.6 26 A5.4 5.4 0 1 0 29.4 26 A5.4 5.4 0 1 0 18.6 26 Z"/>
    <path d="M18.6 26 A5.4 5.4 0 1 0 29.4 26 A5.4 5.4 0 1 0 18.6 26 Z"/>
    <circle class="ko" cx="24" cy="26" r="1.7"/>
    </g>`,
  line: `
    <g data-part="handle">
    <path class="s ac" d="M16.2 14 Q18.2 14 18.2 12 L18.2 10.8 Q18.2 7.6 21.4 7.6 L26.6 7.6 Q29.8 7.6 29.8 10.8 L29.8 12 Q29.8 14 31.8 14 L32.2 14 Q34.2 14 34.2 12 L34.2 7.2 Q34.2 3.2 30.2 3.2 L17.8 3.2 Q13.8 3.2 13.8 7.2 L13.8 12 Q13.8 14 15.8 14 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M8 12 H40 A5 5 0 0 1 45 17 V39 A5 5 0 0 1 40 44 H8 A5 5 0 0 1 3 39 V17 A5 5 0 0 1 8 12 Z"/>
    <path d="M4.4 23 L43.6 23"/>
    </g>
    <g data-part="lock">
    <path class="s ac" d="M18.6 26 A5.4 5.4 0 1 0 29.4 26 A5.4 5.4 0 1 0 18.6 26 Z"/>
    <circle class="dot" cx="24" cy="26" r="1.44"/>
    </g>`,
  pen: { 0: "M16 14 L16 9.7 Q16 5.4 20.3 5.4 L27.7 5.4 Q32 5.4 32 9.7 L32 14", 1: [53, 7.4] },
  parts: { handle: null, box: null, lock: null },
  motion: [
    { verb: "press", part: "lock", depth: 2, sfx: "clasp" },
  ],
};
