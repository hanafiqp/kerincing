// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hippo", label: "Hippo", group: "Wild animals", story: "Opens wide", color: "#A08BC9", accent: "#7A63AB",
  body: "creature", size: 5,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M8.2 8.4 A4.8 4.8 0 1 0 17.8 8.4 A4.8 4.8 0 1 0 8.2 8.4 Z" fill="#5e4e8b" transform="translate(0 1.6)"/>
    <path d="M8.2 8.4 A4.8 4.8 0 1 0 17.8 8.4 A4.8 4.8 0 1 0 8.2 8.4 Z" fill="#7A63AB"/>
    <path class="sh" d="M30.2 8.4 A4.8 4.8 0 1 0 39.8 8.4 A4.8 4.8 0 1 0 30.2 8.4 Z" fill="#5e4e8b" transform="translate(0 1.6)"/>
    <path d="M30.2 8.4 A4.8 4.8 0 1 0 39.8 8.4 A4.8 4.8 0 1 0 30.2 8.4 Z" fill="#7A63AB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 7 C31 7 35 11.6 35.6 18 C41 20.4 44.4 25.6 44.4 31 C44.4 39 36 44 24 44 C12 44 3.6 39 3.6 31 C3.6 25.6 7 20.4 12.4 18 C13 11.6 17 7 24 7 Z" fill="#7b6ca1" transform="translate(0 1.6)"/>
    <path d="M24 7 C31 7 35 11.6 35.6 18 C41 20.4 44.4 25.6 44.4 31 C44.4 39 36 44 24 44 C12 44 3.6 39 3.6 31 C3.6 25.6 7 20.4 12.4 18 C13 11.6 17 7 24 7 Z" fill="#A08BC9"/>
    <path d="M11.6 34 L18 37.4 L24 38 L30 37.4 L36.4 34" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18" cy="16.6" r="2" fill="#26315C"/>
    <circle cx="30" cy="16.6" r="2" fill="#26315C"/>
    <circle cx="15.4" cy="27" r="2.3" fill="#26315C"/>
    <circle cx="32.6" cy="27" r="2.3" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M8.2 8.4 A4.8 4.8 0 1 0 17.8 8.4 A4.8 4.8 0 1 0 8.2 8.4 Z"/>
    <path d="M8.2 8.4 A4.8 4.8 0 1 0 17.8 8.4 A4.8 4.8 0 1 0 8.2 8.4 Z"/>
    <path class="gap" d="M30.2 8.4 A4.8 4.8 0 1 0 39.8 8.4 A4.8 4.8 0 1 0 30.2 8.4 Z"/>
    <path d="M30.2 8.4 A4.8 4.8 0 1 0 39.8 8.4 A4.8 4.8 0 1 0 30.2 8.4 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 7 C31 7 35 11.6 35.6 18 C41 20.4 44.4 25.6 44.4 31 C44.4 39 36 44 24 44 C12 44 3.6 39 3.6 31 C3.6 25.6 7 20.4 12.4 18 C13 11.6 17 7 24 7 Z"/>
    <path d="M24 7 C31 7 35 11.6 35.6 18 C41 20.4 44.4 25.6 44.4 31 C44.4 39 36 44 24 44 C12 44 3.6 39 3.6 31 C3.6 25.6 7 20.4 12.4 18 C13 11.6 17 7 24 7 Z"/>
    <path class="ko" d="M11.55 34.09 Q10.94 35.24 12.09 35.85 L16.88 38.39 Q17.59 38.77 18.38 38.85 L23.2 39.33 Q24 39.41 24.8 39.33 L29.62 38.85 Q30.41 38.77 31.12 38.39 L35.91 35.85 Q37.06 35.24 36.45 34.09 L36.35 33.91 Q35.74 32.76 34.59 33.37 L30.29 35.66 Q29.59 36.03 28.79 36.11 L24.8 36.51 Q24 36.59 23.2 36.51 L19.21 36.11 Q18.41 36.03 17.71 35.66 L13.41 33.37 Q12.26 32.76 11.65 33.91 Z"/>
    <circle class="ko" cx="18" cy="16.6" r="2"/>
    <circle class="ko" cx="30" cy="16.6" r="2"/>
    <circle class="ko" cx="15.4" cy="27" r="2.3"/>
    <circle class="ko" cx="32.6" cy="27" r="2.3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M8.2 8.4 A4.8 4.8 0 1 0 17.8 8.4 A4.8 4.8 0 1 0 8.2 8.4 Z"/>
    <path class="s ac" d="M30.2 8.4 A4.8 4.8 0 1 0 39.8 8.4 A4.8 4.8 0 1 0 30.2 8.4 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 7 C31 7 35 11.6 35.6 18 C41 20.4 44.4 25.6 44.4 31 C44.4 39 36 44 24 44 C12 44 3.6 39 3.6 31 C3.6 25.6 7 20.4 12.4 18 C13 11.6 17 7 24 7 Z"/>
    <path d="M11.6 34 L18 37.4 L24 38 L30 37.4 L36.4 34"/>
    <circle class="dot" cx="18" cy="16.6" r="1.7"/>
    <circle class="dot" cx="30" cy="16.6" r="1.7"/>
    <circle class="dot" cx="15.4" cy="27" r="1.95"/>
    <circle class="dot" cx="32.6" cy="27" r="1.95"/>
    </g>
    </g>`,
  pen: { 2: [21.2, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "bubble" },
  ],
};
