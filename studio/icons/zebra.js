// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "zebra", label: "Zebra", group: "Wild animals", story: "Black on white, or the other way", color: "#A3B1CC", accent: "#26315C",
  body: "creature", size: 3.4,
  glass: { front: ["head"], back: ["ears"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M10 3 C15 3 18 7 18 12 L11 13 C8 10 8 5 10 3 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M10 3 C15 3 18 7 18 12 L11 13 C8 10 8 5 10 3 Z" fill="#26315C"/>
    <path class="sh" d="M38 3 C33 3 30 7 30 12 L37 13 C40 10 40 5 38 3 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M38 3 C33 3 30 7 30 12 L37 13 C40 10 40 5 38 3 Z" fill="#26315C"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 6 C32 6 35.6 11 35.6 18 C35.6 24 33 28 33 34 C33 40.6 29.6 44.6 24 44.6 C18.4 44.6 15 40.6 15 34 C15 28 12.4 24 12.4 18 C12.4 11 16 6 24 6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M24 6 C32 6 35.6 11 35.6 18 C35.6 24 33 28 33 34 C33 40.6 29.6 44.6 24 44.6 C18.4 44.6 15 40.6 15 34 C15 28 12.4 24 12.4 18 C12.4 11 16 6 24 6 Z" fill="#A3B1CC"/>
    <path d="M24 8 L24 15 M13.6 16 L18 18 M34.4 16 L30 18 M14.6 25 L19 25.6 M33.4 25 L29 25.6 M19 35 L29 35" fill="none" stroke="#26315C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18" cy="21.4" r="2" fill="#26315C"/>
    <circle cx="30" cy="21.4" r="2" fill="#26315C"/>
    <circle cx="20.6" cy="40" r="1.5" fill="#26315C"/>
    <circle cx="27.4" cy="40" r="1.5" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M10 3 C15 3 18 7 18 12 L11 13 C8 10 8 5 10 3 Z"/>
    <path d="M10 3 C15 3 18 7 18 12 L11 13 C8 10 8 5 10 3 Z"/>
    <path class="gap" d="M38 3 C33 3 30 7 30 12 L37 13 C40 10 40 5 38 3 Z"/>
    <path d="M38 3 C33 3 30 7 30 12 L37 13 C40 10 40 5 38 3 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 6 C32 6 35.6 11 35.6 18 C35.6 24 33 28 33 34 C33 40.6 29.6 44.6 24 44.6 C18.4 44.6 15 40.6 15 34 C15 28 12.4 24 12.4 18 C12.4 11 16 6 24 6 Z"/>
    <path d="M24 6 C32 6 35.6 11 35.6 18 C35.6 24 33 28 33 34 C33 40.6 29.6 44.6 24 44.6 C18.4 44.6 15 40.6 15 34 C15 28 12.4 24 12.4 18 C12.4 11 16 6 24 6 Z"/>
    <path class="ko" d="M23.88 8 Q22.38 8 22.38 9.5 L22.38 13.5 Q22.38 15 23.88 15 L24.12 15 Q25.62 15 25.62 13.5 L25.62 9.5 Q25.62 8 24.12 8 Z"/>
    <path class="ko" d="M13.55 16.11 Q12.93 17.47 14.3 18.1 L15.96 18.85 Q17.33 19.47 17.95 18.11 L18.05 17.89 Q18.67 16.53 17.3 15.9 L15.64 15.15 Q14.27 14.53 13.65 15.89 Z"/>
    <path class="ko" d="M34.35 15.89 Q33.73 14.53 32.36 15.15 L30.7 15.9 Q29.33 16.53 29.95 17.89 L30.05 18.11 Q30.67 19.47 32.04 18.85 L33.7 18.1 Q35.07 17.47 34.45 16.11 Z"/>
    <path class="ko" d="M14.58 25.12 Q14.38 26.61 15.87 26.81 L17.29 27 Q18.78 27.21 18.98 25.72 L19.02 25.48 Q19.22 23.99 17.73 23.79 L16.31 23.6 Q14.82 23.39 14.62 24.88 Z"/>
    <path class="ko" d="M33.38 24.88 Q33.18 23.39 31.69 23.6 L30.27 23.79 Q28.78 23.99 28.98 25.48 L29.02 25.72 Q29.22 27.21 30.71 27 L32.13 26.81 Q33.62 26.61 33.42 25.12 Z"/>
    <path class="ko" d="M19 35.12 Q19 36.62 20.5 36.62 L27.5 36.62 Q29 36.62 29 35.12 L29 34.88 Q29 33.38 27.5 33.38 L20.5 33.38 Q19 33.38 19 34.88 Z"/>
    <circle class="ko" cx="18" cy="21.4" r="2"/>
    <circle class="ko" cx="30" cy="21.4" r="2"/>
    <circle class="ko" cx="20.6" cy="40" r="1.5"/>
    <circle class="ko" cx="27.4" cy="40" r="1.5"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M10 3 C15 3 18 7 18 12 L11 13 C8 10 8 5 10 3 Z"/>
    <path class="s ac" d="M38 3 C33 3 30 7 30 12 L37 13 C40 10 40 5 38 3 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 6 C32 6 35.6 11 35.6 18 C35.6 24 33 28 33 34 C33 40.6 29.6 44.6 24 44.6 C18.4 44.6 15 40.6 15 34 C15 28 12.4 24 12.4 18 C12.4 11 16 6 24 6 Z"/>
    <path d="M24 8 L24 15 M13.6 16 L18 18 M34.4 16 L30 18 M14.6 25 L19 25.6 M33.4 25 L29 25.6 M19 35 L29 35"/>
    <circle class="dot" cx="18" cy="21.4" r="1.7"/>
    <circle class="dot" cx="30" cy="21.4" r="1.7"/>
    <circle class="dot" cx="20.6" cy="40" r="1.3"/>
    <circle class="dot" cx="27.4" cy="40" r="1.3"/>
    </g>
    </g>`,
  pen: { 0: "M9.42 6.8 L11.07 7.55 Q12.71 8.3 13.44 9.96 L14.42 12.16", 1: "M38.58 6.8 L36.93 7.55 Q35.29 8.3 34.56 9.96 L33.58 12.16", 2: [31.4, 7.1] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 43], amp: 8, cycles: 2, tone: "none", sfx: "rasp" },
  ],
};
