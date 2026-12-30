// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wireframe", label: "Wireframe", group: "Layout", story: "Sketchy boxes wobble", color: "#7C8DB5",
  body: "paper", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="page">
    <path class="sh" d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#7C8DB5"/>
    <path d="M12 10 L36 10 L36 24 L12 24 L12 10 M12 10 L36 24 M36 10 L12 24 M12 31 L36 31 M12 37 L28 37" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="page">
    <path class="gap" d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <path class="ko" d="M12.71 17 Q12.71 11.21 18.49 11.21 L29.51 11.21 Q35.29 11.21 35.29 17 L35.29 17 Q35.29 22.79 29.51 22.79 L18.49 22.79 Q12.71 22.79 12.71 17 Z M11.29 17 Q11.29 25.21 19.51 25.21 L28.49 25.21 Q36.71 25.21 36.71 17 L36.71 17 Q36.71 8.79 28.49 8.79 L19.51 8.79 Q11.29 8.79 11.29 17 Z"/>
    <path class="ko" d="M11.95 10.09 Q11.29 11.21 12.42 11.87 L34.17 24.56 Q35.29 25.21 35.95 24.09 L36.05 23.91 Q36.71 22.79 35.58 22.13 L13.83 9.44 Q12.71 8.79 12.05 9.91 Z"/>
    <path class="ko" d="M35.95 9.91 Q35.29 8.79 34.17 9.44 L12.42 22.13 Q11.29 22.79 11.95 23.91 L12.05 24.09 Q12.71 25.21 13.83 24.56 L35.58 11.87 Q36.71 11.21 36.05 10.09 Z"/>
    <path class="ko" d="M12 31.1 Q12 32.4 13.3 32.4 L34.7 32.4 Q36 32.4 36 31.1 L36 30.9 Q36 29.6 34.7 29.6 L13.3 29.6 Q12 29.6 12 30.9 Z"/>
    <path class="ko" d="M12 37.1 Q12 38.4 13.3 38.4 L26.7 38.4 Q28 38.4 28 37.1 L28 36.9 Q28 35.6 26.7 35.6 L13.3 35.6 Q12 35.6 12 36.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="page">
    <path class="s" d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <path d="M12 10 L36 10 L36 24 L12 24 L12 10 M12 10 L36 24 M36 10 L12 24 M12 31 L36 31 M12 37 L28 37"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { all: null, page: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "write" },
  ],
};
