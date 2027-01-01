// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smart-contract", label: "Smart contract", group: "Business papers", story: "The paper pays by itself", color: "#8B5CF6", accent: "#16B8C4",
  body: "paper", size: 0.5,
  glass: { front: ["code"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#8B5CF6"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="code">
    <path class="sh" d="M23 25 H40.4 A5 5 0 0 1 45.4 30 V39 A5 5 0 0 1 40.4 44 H23 A5 5 0 0 1 18 39 V30 A5 5 0 0 1 23 25 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M23 25 H40.4 A5 5 0 0 1 45.4 30 V39 A5 5 0 0 1 40.4 44 H23 A5 5 0 0 1 18 39 V30 A5 5 0 0 1 23 25 Z" fill="#16B8C4"/>
    <path d="M27 30 L22.6 34.5 L27 39 M36.4 30 L40.8 34.5 L36.4 39" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    </g>
    <g data-part="code">
    <path class="gap" d="M23 25 H40.4 A5 5 0 0 1 45.4 30 V39 A5 5 0 0 1 40.4 44 H23 A5 5 0 0 1 18 39 V30 A5 5 0 0 1 23 25 Z"/>
    <path d="M23 25 H40.4 A5 5 0 0 1 45.4 30 V39 A5 5 0 0 1 40.4 44 H23 A5 5 0 0 1 18 39 V30 A5 5 0 0 1 23 25 Z"/>
    <path class="ko" d="M26.91 29.91 Q25.76 28.79 24.65 29.94 L20.74 33.93 Q20.18 34.5 20.74 35.07 L24.65 39.06 Q25.76 40.21 26.91 39.09 L27.09 38.91 Q28.24 37.79 27.12 36.65 L25.58 35.07 Q25.02 34.5 25.58 33.93 L27.12 32.35 Q28.24 31.21 27.09 30.09 Z"/>
    <path class="ko" d="M36.31 30.09 Q35.16 31.21 36.28 32.35 L37.82 33.93 Q38.38 34.5 37.82 35.07 L36.28 36.65 Q35.16 37.79 36.31 38.91 L36.49 39.09 Q37.64 40.21 38.75 39.06 L42.66 35.07 Q43.22 34.5 42.66 33.93 L38.75 29.94 Q37.64 28.79 36.49 29.91 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6"/>
    </g>
    <g data-part="code">
    <path class="s ac" d="M23 25 H40.4 A5 5 0 0 1 45.4 30 V39 A5 5 0 0 1 40.4 44 H23 A5 5 0 0 1 18 39 V30 A5 5 0 0 1 23 25 Z"/>
    <path d="M27 30 L22.6 34.5 L27 39 M36.4 30 L40.8 34.5 L36.4 39"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 2: [20, 6.2] },
  parts: { page: null, code: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "code", scale: 1.14, sfx: "typing", delay: 130 },
  ],
};
