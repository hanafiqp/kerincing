// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hyena", label: "Hyena", group: "Wild animals", story: "Laughs at every joke", color: "#C79A62", accent: "#A9683A",
  body: "creature", size: 2,
  glass: { front: ["head"], back: ["ears"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M7 5 A6 6 0 0 1 18 9 L14 19 C8 18 5 11 7 5 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M7 5 A6 6 0 0 1 18 9 L14 19 C8 18 5 11 7 5 Z" fill="#A9683A"/>
    <path class="sh" d="M41 5 A6 6 0 0 0 30 9 L34 19 C40 18 43 11 41 5 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M41 5 A6 6 0 0 0 30 9 L34 19 C40 18 43 11 41 5 Z" fill="#A9683A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 10 C33 10 38 16 38 22 C38 28 33 30 32 36 C31 42 28 44.6 24 44.6 C20 44.6 17 42 16 36 C15 30 10 28 10 22 C10 16 15 10 24 10 Z" fill="#977755" transform="translate(0 1.6)"/>
    <path d="M24 10 C33 10 38 16 38 22 C38 28 33 30 32 36 C31 42 28 44.6 24 44.6 C20 44.6 17 42 16 36 C15 30 10 28 10 22 C10 16 15 10 24 10 Z" fill="#C79A62"/>
    <path d="M18 37 L21 40 L24 38 L27 40 L30 37 M24 11 L24 16" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18" cy="23" r="2" fill="#26315C"/>
    <circle cx="30" cy="23" r="2" fill="#26315C"/>
    <circle cx="24" cy="32" r="2.8" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M7 5 A6 6 0 0 1 18 9 L14 19 C8 18 5 11 7 5 Z"/>
    <path d="M7 5 A6 6 0 0 1 18 9 L14 19 C8 18 5 11 7 5 Z"/>
    <path class="gap" d="M41 5 A6 6 0 0 0 30 9 L34 19 C40 18 43 11 41 5 Z"/>
    <path d="M41 5 A6 6 0 0 0 30 9 L34 19 C40 18 43 11 41 5 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 10 C33 10 38 16 38 22 C38 28 33 30 32 36 C31 42 28 44.6 24 44.6 C20 44.6 17 42 16 36 C15 30 10 28 10 22 C10 16 15 10 24 10 Z"/>
    <path d="M24 10 C33 10 38 16 38 22 C38 28 33 30 32 36 C31 42 28 44.6 24 44.6 C20 44.6 17 42 16 36 C15 30 10 28 10 22 C10 16 15 10 24 10 Z"/>
    <path class="ko" d="M17.92 37.08 Q16.93 38.07 17.92 39.06 L20.24 41.38 Q20.81 41.95 21.47 41.5 L23.33 40.26 Q24 39.82 24.67 40.26 L26.53 41.5 Q27.19 41.95 27.76 41.38 L30.08 39.06 Q31.07 38.07 30.08 37.08 L29.92 36.92 Q28.93 35.93 27.94 36.92 L27.37 37.49 Q26.81 38.05 26.14 37.61 L24.67 36.63 Q24 36.18 23.33 36.63 L21.86 37.61 Q21.19 38.05 20.63 37.49 L20.06 36.92 Q19.07 35.93 18.08 36.92 Z"/>
    <path class="ko" d="M23.89 11 Q22.49 11 22.49 12.4 L22.49 14.6 Q22.49 16 23.89 16 L24.11 16 Q25.51 16 25.51 14.6 L25.51 12.4 Q25.51 11 24.11 11 Z"/>
    <circle class="ko" cx="18" cy="23" r="2"/>
    <circle class="ko" cx="30" cy="23" r="2"/>
    <circle class="ko" cx="24" cy="32" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M7 5 A6 6 0 0 1 18 9 L14 19 C8 18 5 11 7 5 Z"/>
    <path class="s ac" d="M41 5 A6 6 0 0 0 30 9 L34 19 C40 18 43 11 41 5 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 10 C33 10 38 16 38 22 C38 28 33 30 32 36 C31 42 28 44.6 24 44.6 C20 44.6 17 42 16 36 C15 30 10 28 10 22 C10 16 15 10 24 10 Z"/>
    <path d="M18 37 L21 40 L24 38 L27 40 L30 37 M24 11 L24 16"/>
    <circle class="dot" cx="18" cy="23" r="1.7"/>
    <circle class="dot" cx="30" cy="23" r="1.7"/>
    <circle class="dot" cx="24" cy="32" r="2.38"/>
    </g>
    </g>`,
  pen: { 2: [23.6, 6.9] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], style: "rattle", amp: 8, cycles: 3, tone: "none", sfx: "squeak" },
  ],
};
