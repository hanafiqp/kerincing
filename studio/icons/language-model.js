// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "language-model", label: "Language model", group: "AI & data", story: "Knows what word comes next", color: "#8B5CF6", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["book"], back: [], top: ["spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="book">
    <path class="sh" d="M9 8 H33 A6 6 0 0 1 39 14 V38 A6 6 0 0 1 33 44 H9 A6 6 0 0 1 3 38 V14 A6 6 0 0 1 9 8 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9 8 H33 A6 6 0 0 1 39 14 V38 A6 6 0 0 1 33 44 H9 A6 6 0 0 1 3 38 V14 A6 6 0 0 1 9 8 Z" fill="#8B5CF6"/>
    <path d="M11 35 L18 17 L25 35 M13.4 29.4 L22.6 29.4 M31 26 L31 35" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M38 1.5999999999999996 C39.504 8.18 40.82 9.496 47.4 11 C40.82 12.504 39.504 13.82 38 20.4 C36.496 13.82 35.18 12.504 28.6 11 C35.18 9.496 36.496 8.18 38 1.5999999999999996 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38 1.5999999999999996 C39.504 8.18 40.82 9.496 47.4 11 C40.82 12.504 39.504 13.82 38 20.4 C36.496 13.82 35.18 12.504 28.6 11 C35.18 9.496 36.496 8.18 38 1.5999999999999996 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="book">
    <path class="gap" d="M9 8 H33 A6 6 0 0 1 39 14 V38 A6 6 0 0 1 33 44 H9 A6 6 0 0 1 3 38 V14 A6 6 0 0 1 9 8 Z"/>
    <path d="M9 8 H33 A6 6 0 0 1 39 14 V38 A6 6 0 0 1 33 44 H9 A6 6 0 0 1 3 38 V14 A6 6 0 0 1 9 8 Z"/>
    <path class="ko" d="M11.14 35.06 Q12.91 35.74 13.6 33.97 L17.71 23.41 Q18 22.66 18.29 23.41 L22.4 33.97 Q23.09 35.74 24.86 35.06 L25.14 34.94 Q26.91 34.26 26.22 32.49 L18.29 12.08 Q18 11.34 17.71 12.08 L9.78 32.49 Q9.09 34.26 10.86 34.94 Z"/>
    <path class="ko" d="M13.4 29.55 Q13.4 31.45 15.3 31.45 L20.7 31.45 Q22.6 31.45 22.6 29.55 L22.6 29.25 Q22.6 27.35 20.7 27.35 L15.3 27.35 Q13.4 27.35 13.4 29.25 Z"/>
    <path class="ko" d="M30.85 26 Q28.95 26 28.95 27.9 L28.95 33.1 Q28.95 35 30.85 35 L31.15 35 Q33.05 35 33.05 33.1 L33.05 27.9 Q33.05 26 31.15 26 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M38 1.5999999999999996 C39.504 8.18 40.82 9.496 47.4 11 C40.82 12.504 39.504 13.82 38 20.4 C36.496 13.82 35.18 12.504 28.6 11 C35.18 9.496 36.496 8.18 38 1.5999999999999996 Z"/>
    <path d="M38 1.5999999999999996 C39.504 8.18 40.82 9.496 47.4 11 C40.82 12.504 39.504 13.82 38 20.4 C36.496 13.82 35.18 12.504 28.6 11 C35.18 9.496 36.496 8.18 38 1.5999999999999996 Z"/>
    </g>`,
  line: `
    <g data-part="book">
    <path class="s" d="M9 8 H33 A6 6 0 0 1 39 14 V38 A6 6 0 0 1 33 44 H9 A6 6 0 0 1 3 38 V14 A6 6 0 0 1 9 8 Z"/>
    <path d="M11 35 L18 17 L25 35 M13.4 29.4 L22.6 29.4 M31 26 L31 35"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M38 1.5999999999999996 C39.504 8.18 40.82 9.496 47.4 11 C40.82 12.504 39.504 13.82 38 20.4 C36.496 13.82 35.18 12.504 28.6 11 C35.18 9.496 36.496 8.18 38 1.5999999999999996 Z"/>
    </g>`,
  pen: { 0: [47.6, 7.4] },
  parts: { book: null, spark: null },
  motion: [
    { verb: "pop", part: "spark", scale: 1.16, sfx: "sparkle" },
  ],
};
