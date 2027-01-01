// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cheetah", label: "Cheetah", group: "Wild animals", story: "Was here a second ago", color: "#FFBE2E", accent: "#C98A3A",
  body: "creature", size: 2,
  glass: { front: ["head"], back: ["ears"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M5.4 11 A5.6 5.6 0 1 0 16.6 11 A5.6 5.6 0 1 0 5.4 11 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5.4 11 A5.6 5.6 0 1 0 16.6 11 A5.6 5.6 0 1 0 5.4 11 Z" fill="#C98A3A"/>
    <path class="sh" d="M31.4 11 A5.6 5.6 0 1 0 42.6 11 A5.6 5.6 0 1 0 31.4 11 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M31.4 11 A5.6 5.6 0 1 0 42.6 11 A5.6 5.6 0 1 0 31.4 11 Z" fill="#C98A3A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z" fill="#FFBE2E"/>
    <path d="M17 26 L18.4 35 M31 26 L29.6 35 M21.4 36.6 L24 34.6 L26.6 36.6" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16.6" cy="23" r="2.1" fill="#26315C"/>
    <circle cx="31.4" cy="23" r="2.1" fill="#26315C"/>
    <circle cx="24" cy="31" r="2.4" fill="#26315C"/>
    <circle cx="24" cy="13" r="1.7" fill="#26315C"/>
    <circle cx="18" cy="15.6" r="1.7" fill="#26315C"/>
    <circle cx="30" cy="15.6" r="1.7" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M5.4 11 A5.6 5.6 0 1 0 16.6 11 A5.6 5.6 0 1 0 5.4 11 Z"/>
    <path d="M5.4 11 A5.6 5.6 0 1 0 16.6 11 A5.6 5.6 0 1 0 5.4 11 Z"/>
    <path class="gap" d="M31.4 11 A5.6 5.6 0 1 0 42.6 11 A5.6 5.6 0 1 0 31.4 11 Z"/>
    <path d="M31.4 11 A5.6 5.6 0 1 0 42.6 11 A5.6 5.6 0 1 0 31.4 11 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z"/>
    <path d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z"/>
    <path class="ko" d="M16.89 26.02 Q15.51 26.23 15.72 27.62 L16.69 33.85 Q16.91 35.23 18.29 35.02 L18.51 34.98 Q19.89 34.77 19.68 33.38 L18.71 27.15 Q18.49 25.77 17.11 25.98 Z"/>
    <path class="ko" d="M30.89 25.98 Q29.51 25.77 29.29 27.15 L28.32 33.38 Q28.11 34.77 29.49 34.98 L29.71 35.02 Q31.09 35.23 31.31 33.85 L32.28 27.62 Q32.49 26.23 31.11 26.02 Z"/>
    <path class="ko" d="M21.68 36.96 Q22.32 37.8 23.16 37.15 L23.37 37 Q24 36.51 24.63 37 L24.84 37.15 Q25.68 37.8 26.32 36.96 L26.67 36.51 Q27.52 35.4 26.41 34.55 L24.63 33.18 Q24 32.69 23.37 33.18 L21.59 34.55 Q20.48 35.4 21.33 36.51 Z"/>
    <circle class="ko" cx="16.6" cy="23" r="2.1"/>
    <circle class="ko" cx="31.4" cy="23" r="2.1"/>
    <circle class="ko" cx="24" cy="31" r="2.4"/>
    <circle class="ko" cx="24" cy="13" r="1.7"/>
    <circle class="ko" cx="18" cy="15.6" r="1.7"/>
    <circle class="ko" cx="30" cy="15.6" r="1.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M5.4 11 A5.6 5.6 0 1 0 16.6 11 A5.6 5.6 0 1 0 5.4 11 Z"/>
    <path class="s ac" d="M31.4 11 A5.6 5.6 0 1 0 42.6 11 A5.6 5.6 0 1 0 31.4 11 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z"/>
    <path d="M17 26 L18.4 35 M31 26 L29.6 35 M21.4 36.6 L24 34.6 L26.6 36.6"/>
    <circle class="dot" cx="16.6" cy="23" r="1.78"/>
    <circle class="dot" cx="31.4" cy="23" r="1.78"/>
    <circle class="dot" cx="24" cy="31" r="2.04"/>
    <circle class="dot" cx="24" cy="13" r="1.44"/>
    <circle class="dot" cx="18" cy="15.6" r="1.44"/>
    <circle class="dot" cx="30" cy="15.6" r="1.44"/>
    </g>
    </g>`,
  pen: { 2: [51.2, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "slide", part: "all", by: [5, 0], hold: 50, sfx: "swoosh" },
  ],
};
