// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "balance-sheet", label: "Balance sheet", group: "Business papers", story: "Left and right must match", color: "#4A90FF", accent: "#FFBE2E",
  body: "paper", size: 0.5,
  glass: { front: ["page"], back: [], top: ["scale"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#4A90FF"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="scale">
    <path class="sh" d="M21 28.9 A1.9 1.9 0 0 1 21 25.1 L45 25.1 A1.9 1.9 0 0 1 45 28.9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21 28.9 A1.9 1.9 0 0 1 21 25.1 L45 25.1 A1.9 1.9 0 0 1 45 28.9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M31.1 23.6 A1.9 1.9 0 0 1 34.9 23.6 L34.9 42 A1.9 1.9 0 0 1 31.1 42 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M31.1 23.6 A1.9 1.9 0 0 1 34.9 23.6 L34.9 42 A1.9 1.9 0 0 1 31.1 42 Z" fill="#FFBE2E"/>
    <path class="sh" d="M27 44.9 A1.9 1.9 0 0 1 27 41.1 L39 41.1 A1.9 1.9 0 0 1 39 44.9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27 44.9 A1.9 1.9 0 0 1 27 41.1 L39 41.1 A1.9 1.9 0 0 1 39 44.9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M17.6 31 H27.6 A5 5 0 0 1 17.6 31 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17.6 31 H27.6 A5 5 0 0 1 17.6 31 Z" fill="#FFBE2E"/>
    <path class="sh" d="M36.4 31 H46.4 A5 5 0 0 1 36.4 31 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M36.4 31 H46.4 A5 5 0 0 1 36.4 31 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    </g>
    <g data-part="scale">
    <path class="gap" d="M21 28.9 A1.9 1.9 0 0 1 21 25.1 L45 25.1 A1.9 1.9 0 0 1 45 28.9 Z"/>
    <path d="M21 28.9 A1.9 1.9 0 0 1 21 25.1 L45 25.1 A1.9 1.9 0 0 1 45 28.9 Z"/>
    <path class="gap" d="M31.1 23.6 A1.9 1.9 0 0 1 34.9 23.6 L34.9 42 A1.9 1.9 0 0 1 31.1 42 Z"/>
    <path d="M31.1 23.6 A1.9 1.9 0 0 1 34.9 23.6 L34.9 42 A1.9 1.9 0 0 1 31.1 42 Z"/>
    <path class="gap" d="M27 44.9 A1.9 1.9 0 0 1 27 41.1 L39 41.1 A1.9 1.9 0 0 1 39 44.9 Z"/>
    <path d="M27 44.9 A1.9 1.9 0 0 1 27 41.1 L39 41.1 A1.9 1.9 0 0 1 39 44.9 Z"/>
    <path class="gap" d="M17.6 31 H27.6 A5 5 0 0 1 17.6 31 Z"/>
    <path d="M17.6 31 H27.6 A5 5 0 0 1 17.6 31 Z"/>
    <path class="gap" d="M36.4 31 H46.4 A5 5 0 0 1 36.4 31 Z"/>
    <path d="M36.4 31 H46.4 A5 5 0 0 1 36.4 31 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6"/>
    </g>
    <g data-part="scale">
    <path class="s ac" d="M21 28.9 A1.9 1.9 0 0 1 21 25.1 L45 25.1 A1.9 1.9 0 0 1 45 28.9 Z"/>
    <path class="s ac" d="M31.1 23.6 A1.9 1.9 0 0 1 34.9 23.6 L34.9 42 A1.9 1.9 0 0 1 31.1 42 Z"/>
    <path class="s ac" d="M27 44.9 A1.9 1.9 0 0 1 27 41.1 L39 41.1 A1.9 1.9 0 0 1 39 44.9 Z"/>
    <path class="s ac" d="M17.6 31 H27.6 A5 5 0 0 1 17.6 31 Z"/>
    <path class="s ac" d="M36.4 31 H46.4 A5 5 0 0 1 36.4 31 Z"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 2: "M20.6 27 L45.4 27", 3: "M33 23.2 L33 42.4", 4: "M26.6 43 L39.4 43" },
  parts: { page: null, scale: null },
  motion: [
    { verb: "ring", part: "scale", pivot: [33, 24], amp: 7, cycles: 2, tone: "none", sfx: "same" },
  ],
};
