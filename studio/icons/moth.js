// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moth", label: "Moth", group: "More animals", story: "Drawn to the lamp", color: "#B79A7A", accent: "#8B5CF6",
  body: "creature", size: 0.1,
  glass: { front: ["wings"], back: ["body"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wings">
    <path class="sh" d="M22 14 C14 4 3 6 4 16 C5 24 12 27 21 26 Z" fill="#8c7767" transform="translate(0 1.6)"/>
    <path d="M22 14 C14 4 3 6 4 16 C5 24 12 27 21 26 Z" fill="#B79A7A"/>
    <path class="sh" d="M26 14 C34 4 45 6 44 16 C43 24 36 27 27 26 Z" fill="#8c7767" transform="translate(0 1.6)"/>
    <path d="M26 14 C34 4 45 6 44 16 C43 24 36 27 27 26 Z" fill="#B79A7A"/>
    <path class="sh" d="M21 26 C11 27 9 36 14 40 C19 42 22 34 23 29 Z" fill="#8c7767" transform="translate(0 1.6)"/>
    <path d="M21 26 C11 27 9 36 14 40 C19 42 22 34 23 29 Z" fill="#B79A7A"/>
    <path class="sh" d="M27 26 C37 27 39 36 34 40 C29 42 26 34 25 29 Z" fill="#8c7767" transform="translate(0 1.6)"/>
    <path d="M27 26 C37 27 39 36 34 40 C29 42 26 34 25 29 Z" fill="#B79A7A"/>
    <circle cx="13" cy="15.6" r="2.6" fill="#fff"/>
    <circle cx="35" cy="15.6" r="2.6" fill="#fff"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M21 14 A3 3 0 0 1 27 14 L27 34 A3 3 0 0 1 21 34 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M21 14 A3 3 0 0 1 27 14 L27 34 A3 3 0 0 1 21 34 Z" fill="#8B5CF6"/>
    <path class="sh" d="M22.69 12.95 Q23.81 12.3 23.17 11.18 L19.86 5.43 Q19.21 4.3 18.09 4.95 L17.91 5.05 Q16.79 5.7 17.43 6.82 L20.74 12.57 Q21.39 13.7 22.51 13.05 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M22.69 12.95 Q23.81 12.3 23.17 11.18 L19.86 5.43 Q19.21 4.3 18.09 4.95 L17.91 5.05 Q16.79 5.7 17.43 6.82 L20.74 12.57 Q21.39 13.7 22.51 13.05 Z" fill="#8B5CF6"/>
    <path class="sh" d="M25.49 13.05 Q26.61 13.7 27.26 12.57 L30.57 6.82 Q31.21 5.7 30.09 5.05 L29.91 4.95 Q28.79 4.3 28.14 5.43 L24.83 11.18 Q24.19 12.3 25.31 12.95 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M25.49 13.05 Q26.61 13.7 27.26 12.57 L30.57 6.82 Q31.21 5.7 30.09 5.05 L29.91 4.95 Q28.79 4.3 28.14 5.43 L24.83 11.18 Q24.19 12.3 25.31 12.95 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wings">
    <path class="gap" d="M22 14 C14 4 3 6 4 16 C5 24 12 27 21 26 Z"/>
    <path d="M22 14 C14 4 3 6 4 16 C5 24 12 27 21 26 Z"/>
    <path class="gap" d="M26 14 C34 4 45 6 44 16 C43 24 36 27 27 26 Z"/>
    <path d="M26 14 C34 4 45 6 44 16 C43 24 36 27 27 26 Z"/>
    <path class="gap" d="M21 26 C11 27 9 36 14 40 C19 42 22 34 23 29 Z"/>
    <path d="M21 26 C11 27 9 36 14 40 C19 42 22 34 23 29 Z"/>
    <path class="gap" d="M27 26 C37 27 39 36 34 40 C29 42 26 34 25 29 Z"/>
    <path d="M27 26 C37 27 39 36 34 40 C29 42 26 34 25 29 Z"/>
    <circle class="ko" cx="13" cy="15.6" r="2.6"/>
    <circle class="ko" cx="35" cy="15.6" r="2.6"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M21 14 A3 3 0 0 1 27 14 L27 34 A3 3 0 0 1 21 34 Z"/>
    <path d="M21 14 A3 3 0 0 1 27 14 L27 34 A3 3 0 0 1 21 34 Z"/>
    <path class="gap" d="M22.69 12.95 Q23.81 12.3 23.17 11.18 L19.86 5.43 Q19.21 4.3 18.09 4.95 L17.91 5.05 Q16.79 5.7 17.43 6.82 L20.74 12.57 Q21.39 13.7 22.51 13.05 Z"/>
    <path d="M22.69 12.95 Q23.81 12.3 23.17 11.18 L19.86 5.43 Q19.21 4.3 18.09 4.95 L17.91 5.05 Q16.79 5.7 17.43 6.82 L20.74 12.57 Q21.39 13.7 22.51 13.05 Z"/>
    <path class="gap" d="M25.49 13.05 Q26.61 13.7 27.26 12.57 L30.57 6.82 Q31.21 5.7 30.09 5.05 L29.91 4.95 Q28.79 4.3 28.14 5.43 L24.83 11.18 Q24.19 12.3 25.31 12.95 Z"/>
    <path d="M25.49 13.05 Q26.61 13.7 27.26 12.57 L30.57 6.82 Q31.21 5.7 30.09 5.05 L29.91 4.95 Q28.79 4.3 28.14 5.43 L24.83 11.18 Q24.19 12.3 25.31 12.95 Z"/>
    </g>`,
  line: `
    <g data-part="wings">
    <path class="s" d="M22 14 C14 4 3 6 4 16 C5 24 12 27 21 26 Z"/>
    <path class="s" d="M26 14 C34 4 45 6 44 16 C43 24 36 27 27 26 Z"/>
    <path class="s" d="M21 26 C11 27 9 36 14 40 C19 42 22 34 23 29 Z"/>
    <path class="s" d="M27 26 C37 27 39 36 34 40 C29 42 26 34 25 29 Z"/>
    <circle class="dot" cx="13" cy="15.6" r="2.21"/>
    <circle class="dot" cx="35" cy="15.6" r="2.21"/>
    </g>
    <g data-part="body">
    <path class="s ac" d="M21 14 A3 3 0 0 1 27 14 L27 34 A3 3 0 0 1 21 34 Z"/>
    <path class="s ac" d="M22.69 12.95 Q23.81 12.3 23.17 11.18 L19.86 5.43 Q19.21 4.3 18.09 4.95 L17.91 5.05 Q16.79 5.7 17.43 6.82 L20.74 12.57 Q21.39 13.7 22.51 13.05 Z"/>
    <path class="s ac" d="M25.49 13.05 Q26.61 13.7 27.26 12.57 L30.57 6.82 Q31.21 5.7 30.09 5.05 L29.91 4.95 Q28.79 4.3 28.14 5.43 L24.83 11.18 Q24.19 12.3 25.31 12.95 Z"/>
    </g>`,
  pen: { 0: [9.2, 6.2], 1: [18.2, 6.2], 2: "M21.78 29.17 L16.77 32.99 L15.23 39.01", 3: "M26.22 29.17 L31.23 32.99 L32.77 39.01", 6: "M24 12.5 L24 35.5", 7: "M22.6 13 L18 5", 8: "M25.4 13 L30 5" },
  parts: { wings: null, body: null },
  motion: [
    { verb: "press", part: "wings", depth: 3, sfx: "flap" },
  ],
};
