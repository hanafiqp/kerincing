// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "celery", label: "Celery", group: "Fruit basket", story: "Loud lunch", color: "#2FC274", accent: "#1E9E5A",
  body: "plant", size: 0.1,
  glass: { front: ["stalks"], back: ["leaves"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="leaves">
    <path class="sh" d="M6.6 9 A5.4 5.4 0 1 0 17.4 9 A5.4 5.4 0 1 0 6.6 9 Z" fill="#1a7a4f" transform="translate(0 1.6)"/>
    <path d="M6.6 9 A5.4 5.4 0 1 0 17.4 9 A5.4 5.4 0 1 0 6.6 9 Z" fill="#1E9E5A"/>
    <path class="sh" d="M17 6.6 A5 5 0 1 0 27 6.6 A5 5 0 1 0 17 6.6 Z" fill="#1a7a4f" transform="translate(0 1.6)"/>
    <path d="M17 6.6 A5 5 0 1 0 27 6.6 A5 5 0 1 0 17 6.6 Z" fill="#1E9E5A"/>
    <path class="sh" d="M27.4 9 A5.6 5.6 0 1 0 38.6 9 A5.6 5.6 0 1 0 27.4 9 Z" fill="#1a7a4f" transform="translate(0 1.6)"/>
    <path d="M27.4 9 A5.6 5.6 0 1 0 38.6 9 A5.6 5.6 0 1 0 27.4 9 Z" fill="#1E9E5A"/>
    </g>
    <g data-part="stalks">
    <path class="sh" d="M9 11 H15 L18 24 L20 9 H26 L27 24 L31 11 H37 L33 40 A4.6 4.6 0 0 1 28.6 44.4 H18.4 A4.6 4.6 0 0 1 14 40 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M9 11 H15 L18 24 L20 9 H26 L27 24 L31 11 H37 L33 40 A4.6 4.6 0 0 1 28.6 44.4 H18.4 A4.6 4.6 0 0 1 14 40 Z" fill="#2FC274"/>
    <path d="M19 28 L20 38 M27 28 L26.4 38" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="leaves">
    <path class="gap" d="M6.6 9 A5.4 5.4 0 1 0 17.4 9 A5.4 5.4 0 1 0 6.6 9 Z"/>
    <path d="M6.6 9 A5.4 5.4 0 1 0 17.4 9 A5.4 5.4 0 1 0 6.6 9 Z"/>
    <path class="gap" d="M17 6.6 A5 5 0 1 0 27 6.6 A5 5 0 1 0 17 6.6 Z"/>
    <path d="M17 6.6 A5 5 0 1 0 27 6.6 A5 5 0 1 0 17 6.6 Z"/>
    <path class="gap" d="M27.4 9 A5.6 5.6 0 1 0 38.6 9 A5.6 5.6 0 1 0 27.4 9 Z"/>
    <path d="M27.4 9 A5.6 5.6 0 1 0 38.6 9 A5.6 5.6 0 1 0 27.4 9 Z"/>
    </g>
    <g data-part="stalks">
    <path class="gap" d="M9 11 H15 L18 24 L20 9 H26 L27 24 L31 11 H37 L33 40 A4.6 4.6 0 0 1 28.6 44.4 H18.4 A4.6 4.6 0 0 1 14 40 Z"/>
    <path d="M9 11 H15 L18 24 L20 9 H26 L27 24 L31 11 H37 L33 40 A4.6 4.6 0 0 1 28.6 44.4 H18.4 A4.6 4.6 0 0 1 14 40 Z"/>
    <path class="ko" d="M18.9 28.01 Q17.6 28.14 17.73 29.43 L18.47 36.85 Q18.6 38.14 19.9 38.01 L20.1 37.99 Q21.4 37.86 21.27 36.57 L20.53 29.15 Q20.4 27.86 19.1 27.99 Z"/>
    <path class="ko" d="M26.9 27.99 Q25.6 27.92 25.52 29.21 L25.08 36.62 Q25 37.92 26.3 37.99 L26.5 38.01 Q27.8 38.08 27.88 36.79 L28.32 29.38 Q28.4 28.08 27.1 28.01 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="leaves">
    <path class="s ac" d="M6.6 9 A5.4 5.4 0 1 0 17.4 9 A5.4 5.4 0 1 0 6.6 9 Z"/>
    <path class="s ac" d="M17 6.6 A5 5 0 1 0 27 6.6 A5 5 0 1 0 17 6.6 Z"/>
    <path class="s ac" d="M27.4 9 A5.6 5.6 0 1 0 38.6 9 A5.6 5.6 0 1 0 27.4 9 Z"/>
    </g>
    <g data-part="stalks">
    <path class="s" d="M9 11 H15 L18 24 L20 9 H26 L27 24 L31 11 H37 L33 40 A4.6 4.6 0 0 1 28.6 44.4 H18.4 A4.6 4.6 0 0 1 14 40 Z"/>
    <path d="M19 28 L20 38 M27 28 L26.4 38"/>
    </g>
    </g>`,
  pen: { 3: [85.4, 7.4] },
  parts: { all: null, leaves: "all", stalks: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crunch" },
  ],
};
