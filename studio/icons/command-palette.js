// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "command-palette", label: "Command palette", group: "UI parts", story: "Type what you want", color: "#26315C", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["box"], back: [], top: ["pick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M9 5 H39 A6 6 0 0 1 45 11 V37 A6 6 0 0 1 39 43 H9 A6 6 0 0 1 3 37 V11 A6 6 0 0 1 9 5 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M9 5 H39 A6 6 0 0 1 45 11 V37 A6 6 0 0 1 39 43 H9 A6 6 0 0 1 3 37 V11 A6 6 0 0 1 9 5 Z" fill="#26315C"/>
    <path d="M10 11.6 L14 15 L10 18.4 M20 15 L32 15 M11 36.6 L26 36.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pick">
    <path class="sh" d="M9.6 23 H38.4 A3 3 0 0 1 41.4 26 V28.6 A3 3 0 0 1 38.4 31.6 H9.6 A3 3 0 0 1 6.6 28.6 V26 A3 3 0 0 1 9.6 23 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9.6 23 H38.4 A3 3 0 0 1 41.4 26 V28.6 A3 3 0 0 1 38.4 31.6 H9.6 A3 3 0 0 1 6.6 28.6 V26 A3 3 0 0 1 9.6 23 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M9 5 H39 A6 6 0 0 1 45 11 V37 A6 6 0 0 1 39 43 H9 A6 6 0 0 1 3 37 V11 A6 6 0 0 1 9 5 Z"/>
    <path d="M9 5 H39 A6 6 0 0 1 45 11 V37 A6 6 0 0 1 39 43 H9 A6 6 0 0 1 3 37 V11 A6 6 0 0 1 9 5 Z"/>
    <path class="ko" d="M9.92 11.7 Q8.88 12.92 10.1 13.95 L10.72 14.48 Q11.33 15 10.72 15.52 L10.1 16.05 Q8.88 17.08 9.92 18.3 L10.08 18.5 Q11.12 19.72 12.34 18.68 L16.06 15.52 Q16.67 15 16.06 14.48 L12.34 11.32 Q11.12 10.28 10.08 11.5 Z"/>
    <path class="ko" d="M20 15.13 Q20 16.73 21.6 16.73 L30.4 16.73 Q32 16.73 32 15.13 L32 14.87 Q32 13.27 30.4 13.27 L21.6 13.27 Q20 13.27 20 14.87 Z"/>
    <path class="ko" d="M11 36.73 Q11 38.33 12.6 38.33 L24.4 38.33 Q26 38.33 26 36.73 L26 36.47 Q26 34.87 24.4 34.87 L12.6 34.87 Q11 34.87 11 36.47 Z"/>
    </g>
    <g data-part="pick">
    <path class="gap" d="M9.6 23 H38.4 A3 3 0 0 1 41.4 26 V28.6 A3 3 0 0 1 38.4 31.6 H9.6 A3 3 0 0 1 6.6 28.6 V26 A3 3 0 0 1 9.6 23 Z"/>
    <path d="M9.6 23 H38.4 A3 3 0 0 1 41.4 26 V28.6 A3 3 0 0 1 38.4 31.6 H9.6 A3 3 0 0 1 6.6 28.6 V26 A3 3 0 0 1 9.6 23 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M9 5 H39 A6 6 0 0 1 45 11 V37 A6 6 0 0 1 39 43 H9 A6 6 0 0 1 3 37 V11 A6 6 0 0 1 9 5 Z"/>
    <path d="M10 11.6 L14 15 L10 18.4 M20 15 L32 15 M11 36.6 L26 36.6"/>
    </g>
    <g data-part="pick">
    <path class="s ac" d="M9.6 23 H38.4 A3 3 0 0 1 41.4 26 V28.6 A3 3 0 0 1 38.4 31.6 H9.6 A3 3 0 0 1 6.6 28.6 V26 A3 3 0 0 1 9.6 23 Z"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { box: null, pick: null },
  motion: [
    { verb: "slide", part: "pick", by: [0, 2], hold: 50, sfx: "typing" },
  ],
};
