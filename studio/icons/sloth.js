// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sloth", label: "Sloth", group: "More animals", story: "No hurry at all", color: "#B58A62", accent: "#2FC274",
  body: "creature", size: 0.6,
  glass: { front: ["sloth"], back: ["branch"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="branch">
    <path class="sh" d="M6 5 H42 A3 3 0 0 1 45 8 V8.6 A3 3 0 0 1 42 11.6 H6 A3 3 0 0 1 3 8.6 V8 A3 3 0 0 1 6 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M6 5 H42 A3 3 0 0 1 45 8 V8.6 A3 3 0 0 1 42 11.6 H6 A3 3 0 0 1 3 8.6 V8 A3 3 0 0 1 6 5 Z" fill="#2FC274"/>
    </g>
    <g data-part="sloth">
    <path class="sh" d="M9 9 H16 V19 C20 16 28 16 32 19 V9 H39 V28 C39 38 32 44 24 44 C16 44 9 38 9 28 Z" fill="#8a6b55" transform="translate(0 1.6)"/>
    <path d="M9 9 H16 V19 C20 16 28 16 32 19 V9 H39 V28 C39 38 32 44 24 44 C16 44 9 38 9 28 Z" fill="#B58A62"/>
    <path d="M14.6 29 A9.4 9.4 0 1 0 33.4 29 A9.4 9.4 0 1 0 14.6 29 Z" fill="#efe5dc"/>
    <path d="M27.06 32.57 L26 33.46 L24.69 33.94 L23.31 33.94 L22 33.46 L20.94 32.57" fill="none" stroke="#26315C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="20" cy="28" r="1.9" fill="#26315C"/>
    <circle cx="28" cy="28" r="1.9" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="branch">
    <path class="gap" d="M6 5 H42 A3 3 0 0 1 45 8 V8.6 A3 3 0 0 1 42 11.6 H6 A3 3 0 0 1 3 8.6 V8 A3 3 0 0 1 6 5 Z"/>
    <path d="M6 5 H42 A3 3 0 0 1 45 8 V8.6 A3 3 0 0 1 42 11.6 H6 A3 3 0 0 1 3 8.6 V8 A3 3 0 0 1 6 5 Z"/>
    </g>
    <g data-part="sloth">
    <path class="gap" d="M9 9 H16 V19 C20 16 28 16 32 19 V9 H39 V28 C39 38 32 44 24 44 C16 44 9 38 9 28 Z"/>
    <path d="M9 9 H16 V19 C20 16 28 16 32 19 V9 H39 V28 C39 38 32 44 24 44 C16 44 9 38 9 28 Z"/>
    <path class="ko" d="M14.6 29 A9.4 9.4 0 1 0 33.4 29 A9.4 9.4 0 1 0 14.6 29 Z"/>
    <path class="ko" d="M26.68 32.11 Q26.3 31.66 25.85 32.04 L25.77 32.11 Q25.4 32.42 24.94 32.59 L24.94 32.59 Q24.49 32.75 24 32.75 L24 32.75 Q23.51 32.75 23.06 32.59 L23.06 32.59 Q22.6 32.42 22.23 32.11 L22.15 32.04 Q21.7 31.66 21.32 32.11 L20.69 32.87 Q20.17 33.48 20.78 34 L20.78 34 Q21.4 34.51 22.15 34.78 L22.34 34.85 Q23.1 35.13 23.9 35.13 L24.1 35.13 Q24.9 35.13 25.66 34.85 L25.85 34.78 Q26.6 34.51 27.22 34 L27.22 34 Q27.83 33.48 27.31 32.87 Z"/>
    <circle class="ko" cx="20" cy="28" r="1.9"/>
    <circle class="ko" cx="28" cy="28" r="1.9"/>
    </g>`,
  line: `
    <g data-part="branch">
    <path class="s ac" d="M6 5 H42 A3 3 0 0 1 45 8 V8.6 A3 3 0 0 1 42 11.6 H6 A3 3 0 0 1 3 8.6 V8 A3 3 0 0 1 6 5 Z"/>
    </g>
    <g data-part="sloth">
    <path class="s" d="M9 9 H16 V19 C20 16 28 16 32 19 V9 H39 V28 C39 38 32 44 24 44 C16 44 9 38 9 28 Z"/>
    <path class="s lt" d="M14.6 29 A9.4 9.4 0 1 0 33.4 29 A9.4 9.4 0 1 0 14.6 29 Z"/>
    <path d="M27.06 32.57 L26 33.46 L24.69 33.94 L23.31 33.94 L22 33.46 L20.94 32.57"/>
    <circle class="dot" cx="20" cy="28" r="1.61"/>
    <circle class="dot" cx="28" cy="28" r="1.61"/>
    </g>`,
  pen: { 0: "M43.7 8.3 L4.3 8.3", 1: [57.8, 7.4] },
  parts: { branch: null, sloth: null },
  motion: [
    { verb: "ring", part: "sloth", pivot: [24, 8], amp: 7, cycles: 2, tone: "none", sfx: "squeak" },
  ],
};
