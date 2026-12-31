// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folding-fan", label: "Folding fan", group: "Jewelry & extras", story: "A small breeze", color: "#FF5C93", accent: "#FFBE2E",
  body: "paper", size: 0.1,
  glass: { front: ["fan"], back: [], top: ["pin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="fan">
    <path class="sh" d="M24 43 L3 22 C9 10 17 6 24 6 C31 6 39 10 45 22 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 43 L3 22 C9 10 17 6 24 6 C31 6 39 10 45 22 Z" fill="#FF5C93"/>
    <path d="M24 36 L13 17 M24 36 L24 13 M24 36 L35 17" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M20 41 A4 4 0 1 0 28 41 A4 4 0 1 0 20 41 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 41 A4 4 0 1 0 28 41 A4 4 0 1 0 20 41 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="fan">
    <path class="gap" d="M24 43 L3 22 C9 10 17 6 24 6 C31 6 39 10 45 22 Z"/>
    <path d="M24 43 L3 22 C9 10 17 6 24 6 C31 6 39 10 45 22 Z"/>
    <path class="ko" d="M24.1 35.94 Q25.31 35.24 24.61 34.03 L15.01 17.45 Q14.31 16.24 13.1 16.94 L12.9 17.06 Q11.69 17.76 12.39 18.97 L21.99 35.55 Q22.69 36.76 23.9 36.06 Z"/>
    <path class="ko" d="M24.11 36 Q25.51 36 25.51 34.6 L25.51 14.4 Q25.51 13 24.11 13 L23.89 13 Q22.49 13 22.49 14.4 L22.49 34.6 Q22.49 36 23.89 36 Z"/>
    <path class="ko" d="M24.1 36.06 Q25.31 36.76 26.01 35.55 L35.61 18.97 Q36.31 17.76 35.1 17.06 L34.9 16.94 Q33.69 16.24 32.99 17.45 L23.39 34.03 Q22.69 35.24 23.9 35.94 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M20 41 A4 4 0 1 0 28 41 A4 4 0 1 0 20 41 Z"/>
    <path d="M20 41 A4 4 0 1 0 28 41 A4 4 0 1 0 20 41 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="fan">
    <path class="s" d="M24 43 L3 22 C9 10 17 6 24 6 C31 6 39 10 45 22 Z"/>
    <path d="M24 36 L13 17 M24 36 L24 13 M24 36 L35 17"/>
    </g>
    <g data-part="pin">
    <path class="s ac" d="M20 41 A4 4 0 1 0 28 41 A4 4 0 1 0 20 41 Z"/>
    </g>
    </g>`,
  pen: { 0: [73.4, 7.4] },
  parts: { all: null, fan: "all", pin: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 43], amp: 9, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
