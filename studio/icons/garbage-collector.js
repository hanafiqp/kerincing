// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garbage-collector", label: "Garbage collector", group: "Program flow", story: "Nobody uses this any more", color: "#7C8DB5", accent: "#2FC274",
  body: "ui", size: 0.5,
  glass: { front: ["bin"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lid">
    <path class="sh" d="M8 8.6 H40 A3 3 0 0 1 43 11.6 V12 A3 3 0 0 1 40 15 H8 A3 3 0 0 1 5 12 V11.6 A3 3 0 0 1 8 8.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 8.6 H40 A3 3 0 0 1 43 11.6 V12 A3 3 0 0 1 40 15 H8 A3 3 0 0 1 5 12 V11.6 A3 3 0 0 1 8 8.6 Z" fill="#2FC274"/>
    <path class="sh" d="M20 3.6 H28 A3 3 0 0 1 31 6.6 V8.6 A3 3 0 0 1 28 11.6 H20 A3 3 0 0 1 17 8.6 V6.6 A3 3 0 0 1 20 3.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M20 3.6 H28 A3 3 0 0 1 31 6.6 V8.6 A3 3 0 0 1 28 11.6 H20 A3 3 0 0 1 17 8.6 V6.6 A3 3 0 0 1 20 3.6 Z" fill="#2FC274"/>
    </g>
    <g data-part="bin">
    <path class="sh" d="M8.6 17 H39.4 L36.8 41 A4 4 0 0 1 32.8 44.6 H15.2 A4 4 0 0 1 11.2 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.6 17 H39.4 L36.8 41 A4 4 0 0 1 32.8 44.6 H15.2 A4 4 0 0 1 11.2 41 Z" fill="#7C8DB5"/>
    <path d="M20.4 25 L15.6 30.6 L20.4 36.2 M27.6 25 L32.4 30.6 L27.6 36.2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lid">
    <path class="gap" d="M8 8.6 H40 A3 3 0 0 1 43 11.6 V12 A3 3 0 0 1 40 15 H8 A3 3 0 0 1 5 12 V11.6 A3 3 0 0 1 8 8.6 Z"/>
    <path d="M8 8.6 H40 A3 3 0 0 1 43 11.6 V12 A3 3 0 0 1 40 15 H8 A3 3 0 0 1 5 12 V11.6 A3 3 0 0 1 8 8.6 Z"/>
    <path class="gap" d="M20 3.6 H28 A3 3 0 0 1 31 6.6 V8.6 A3 3 0 0 1 28 11.6 H20 A3 3 0 0 1 17 8.6 V6.6 A3 3 0 0 1 20 3.6 Z"/>
    <path d="M20 3.6 H28 A3 3 0 0 1 31 6.6 V8.6 A3 3 0 0 1 28 11.6 H20 A3 3 0 0 1 17 8.6 V6.6 A3 3 0 0 1 20 3.6 Z"/>
    </g>
    <g data-part="bin">
    <path class="gap" d="M8.6 17 H39.4 L36.8 41 A4 4 0 0 1 32.8 44.6 H15.2 A4 4 0 0 1 11.2 41 Z"/>
    <path d="M8.6 17 H39.4 L36.8 41 A4 4 0 0 1 32.8 44.6 H15.2 A4 4 0 0 1 11.2 41 Z"/>
    <path class="ko" d="M20.3 24.91 Q19.01 23.81 17.9 25.1 L13.7 29.99 Q13.18 30.6 13.7 31.21 L17.9 36.1 Q19.01 37.39 20.3 36.29 L20.5 36.11 Q21.79 35.01 20.69 33.71 L18.54 31.21 Q18.02 30.6 18.54 29.99 L20.69 27.49 Q21.79 26.19 20.5 25.09 Z"/>
    <path class="ko" d="M27.5 25.09 Q26.21 26.19 27.31 27.49 L29.46 29.99 Q29.98 30.6 29.46 31.21 L27.31 33.71 Q26.21 35.01 27.5 36.11 L27.7 36.29 Q28.99 37.39 30.1 36.1 L34.3 31.21 Q34.82 30.6 34.3 29.99 L30.1 25.1 Q28.99 23.81 27.7 24.91 Z"/>
    </g>`,
  line: `
    <g data-part="lid">
    <path class="s ac" d="M8 8.6 H40 A3 3 0 0 1 43 11.6 V12 A3 3 0 0 1 40 15 H8 A3 3 0 0 1 5 12 V11.6 A3 3 0 0 1 8 8.6 Z"/>
    <path class="s ac" d="M20 3.6 H28 A3 3 0 0 1 31 6.6 V8.6 A3 3 0 0 1 28 11.6 H20 A3 3 0 0 1 17 8.6 V6.6 A3 3 0 0 1 20 3.6 Z"/>
    </g>
    <g data-part="bin">
    <path class="s" d="M8.6 17 H39.4 L36.8 41 A4 4 0 0 1 32.8 44.6 H15.2 A4 4 0 0 1 11.2 41 Z"/>
    <path d="M20.4 25 L15.6 30.6 L20.4 36.2 M27.6 25 L32.4 30.6 L27.6 36.2"/>
    </g>`,
  pen: { 0: "M41.7 11.8 L6.3 11.8", 2: [33.2, 7.4] },
  parts: { lid: null, bin: null },
  motion: [
    { verb: "ring", part: "lid", pivot: [43, 12], amp: 7, cycles: 1, tone: "none", sfx: "remove" },
  ],
};
