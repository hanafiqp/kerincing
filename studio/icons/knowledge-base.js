// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "knowledge-base", label: "Knowledge base", group: "AI & data", story: "It read the whole shelf", color: "#FF8A3D", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["books", "top", "spark"], back: [], top: ["lines"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="books">
    <path class="sh" d="M7.4 30 H40.6 A3.4 3.4 0 0 1 44 33.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V33.4 A3.4 3.4 0 0 1 7.4 30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.4 30 H40.6 A3.4 3.4 0 0 1 44 33.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V33.4 A3.4 3.4 0 0 1 7.4 30 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M11 18 H39 A3 3 0 0 1 42 21 V26 A3 3 0 0 1 39 29 H11 A3 3 0 0 1 8 26 V21 A3 3 0 0 1 11 18 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M11 18 H39 A3 3 0 0 1 42 21 V26 A3 3 0 0 1 39 29 H11 A3 3 0 0 1 8 26 V21 A3 3 0 0 1 11 18 Z" fill="#4A90FF"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M25 0.1999999999999993 C26.344 6.08 27.52 7.255999999999999 33.4 8.6 C27.52 9.943999999999999 26.344 11.12 25 17 C23.656 11.12 22.48 9.943999999999999 16.6 8.6 C22.48 7.255999999999999 23.656 6.08 25 0.1999999999999993 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M25 0.1999999999999993 C26.344 6.08 27.52 7.255999999999999 33.4 8.6 C27.52 9.943999999999999 26.344 11.12 25 17 C23.656 11.12 22.48 9.943999999999999 16.6 8.6 C22.48 7.255999999999999 23.656 6.08 25 0.1999999999999993 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="lines">
    <path d="M11 37 L22 37 M14 23.5 L22 23.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="books">
    <path class="gap" d="M7.4 30 H40.6 A3.4 3.4 0 0 1 44 33.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V33.4 A3.4 3.4 0 0 1 7.4 30 Z"/>
    <path d="M7.4 30 H40.6 A3.4 3.4 0 0 1 44 33.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V33.4 A3.4 3.4 0 0 1 7.4 30 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M11 18 H39 A3 3 0 0 1 42 21 V26 A3 3 0 0 1 39 29 H11 A3 3 0 0 1 8 26 V21 A3 3 0 0 1 11 18 Z"/>
    <path d="M11 18 H39 A3 3 0 0 1 42 21 V26 A3 3 0 0 1 39 29 H11 A3 3 0 0 1 8 26 V21 A3 3 0 0 1 11 18 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M25 0.1999999999999993 C26.344 6.08 27.52 7.255999999999999 33.4 8.6 C27.52 9.943999999999999 26.344 11.12 25 17 C23.656 11.12 22.48 9.943999999999999 16.6 8.6 C22.48 7.255999999999999 23.656 6.08 25 0.1999999999999993 Z"/>
    <path d="M25 0.1999999999999993 C26.344 6.08 27.52 7.255999999999999 33.4 8.6 C27.52 9.943999999999999 26.344 11.12 25 17 C23.656 11.12 22.48 9.943999999999999 16.6 8.6 C22.48 7.255999999999999 23.656 6.08 25 0.1999999999999993 Z"/>
    </g>
    <g data-part="lines">
    <path class="ko" d="M11 37.12 Q11 38.62 12.5 38.62 L20.5 38.62 Q22 38.62 22 37.12 L22 36.88 Q22 35.38 20.5 35.38 L12.5 35.38 Q11 35.38 11 36.88 Z"/>
    <path class="ko" d="M14 23.62 Q14 25.12 15.5 25.12 L20.5 25.12 Q22 25.12 22 23.62 L22 23.38 Q22 21.88 20.5 21.88 L15.5 21.88 Q14 21.88 14 23.38 Z"/>
    </g>`,
  line: `
    <g data-part="books">
    <path class="s" d="M7.4 30 H40.6 A3.4 3.4 0 0 1 44 33.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V33.4 A3.4 3.4 0 0 1 7.4 30 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M11 18 H39 A3 3 0 0 1 42 21 V26 A3 3 0 0 1 39 29 H11 A3 3 0 0 1 8 26 V21 A3 3 0 0 1 11 18 Z"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M25 0.1999999999999993 C26.344 6.08 27.52 7.255999999999999 33.4 8.6 C27.52 9.943999999999999 26.344 11.12 25 17 C23.656 11.12 22.48 9.943999999999999 16.6 8.6 C22.48 7.255999999999999 23.656 6.08 25 0.1999999999999993 Z"/>
    </g>
    <g data-part="lines">
    <path d="M11 37 L22 37 M14 23.5 L22 23.5"/>
    </g>`,
  pen: { 0: [39.8, 7.1], 1: [21.2, 6.2] },
  parts: { books: null, top: null, spark: null, lines: null },
  motion: [
    { verb: "pop", part: "spark", scale: 1.16, sfx: "sparkle" },
  ],
};
