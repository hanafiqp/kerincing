// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ornament", label: "Ornament", group: "Holidays", story: "Swings on a branch", color: "#FF5C93", accent: "#FFBE2E",
  body: "glass", size: 0.1,
  glass: { front: ["ball"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M20.6 6 H27.4 A2 2 0 0 1 29.4 8 V11 A2 2 0 0 1 27.4 13 H20.6 A2 2 0 0 1 18.6 11 V8 A2 2 0 0 1 20.6 6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 6 H27.4 A2 2 0 0 1 29.4 8 V11 A2 2 0 0 1 27.4 13 H20.6 A2 2 0 0 1 18.6 11 V8 A2 2 0 0 1 20.6 6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z M24 3.8 A1.2 1.2 0 1 1 24 6.2 A1.2 1.2 0 1 1 24 3.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z M24 3.8 A1.2 1.2 0 1 1 24 6.2 A1.2 1.2 0 1 1 24 3.8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="ball">
    <path class="sh" d="M7.6 28 A16.4 16.4 0 1 0 40.4 28 A16.4 16.4 0 1 0 7.6 28 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7.6 28 A16.4 16.4 0 1 0 40.4 28 A16.4 16.4 0 1 0 7.6 28 Z" fill="#FF5C93"/>
    <path d="M9.4 24 L15 28 L21 23.4 L27 28 L33 23.4 L38.6 27" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M20.6 6 H27.4 A2 2 0 0 1 29.4 8 V11 A2 2 0 0 1 27.4 13 H20.6 A2 2 0 0 1 18.6 11 V8 A2 2 0 0 1 20.6 6 Z"/>
    <path d="M20.6 6 H27.4 A2 2 0 0 1 29.4 8 V11 A2 2 0 0 1 27.4 13 H20.6 A2 2 0 0 1 18.6 11 V8 A2 2 0 0 1 20.6 6 Z"/>
    <path class="gap" d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z M24 3.8 A1.2 1.2 0 1 1 24 6.2 A1.2 1.2 0 1 1 24 3.8 Z"/>
    <path d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z M24 3.8 A1.2 1.2 0 1 1 24 6.2 A1.2 1.2 0 1 1 24 3.8 Z"/>
    </g>
    <g data-part="ball">
    <path class="gap" d="M7.6 28 A16.4 16.4 0 1 0 40.4 28 A16.4 16.4 0 1 0 7.6 28 Z"/>
    <path d="M7.6 28 A16.4 16.4 0 1 0 40.4 28 A16.4 16.4 0 1 0 7.6 28 Z"/>
    <path class="ko" d="M9.33 24.1 Q8.4 25.41 9.7 26.34 L14.39 29.68 Q15.04 30.15 15.67 29.66 L20.37 26.06 Q21 25.58 21.63 26.06 L26.37 29.69 Q27 30.18 27.63 29.69 L32.45 26 Q33.09 25.51 33.76 25.94 L36.32 27.59 Q37.67 28.45 38.53 27.11 L38.67 26.89 Q39.53 25.55 38.19 24.68 L33.59 21.72 Q32.91 21.29 32.28 21.78 L27.63 25.34 Q27 25.82 26.37 25.34 L21.63 21.71 Q21 21.22 20.37 21.71 L15.6 25.36 Q14.96 25.85 14.31 25.39 L11.71 23.52 Q10.4 22.59 9.47 23.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cap">
    <path class="s ac" d="M20.6 6 H27.4 A2 2 0 0 1 29.4 8 V11 A2 2 0 0 1 27.4 13 H20.6 A2 2 0 0 1 18.6 11 V8 A2 2 0 0 1 20.6 6 Z"/>
    <path class="s ac" d="M20.6 5 A3.4 3.4 0 1 0 27.4 5 A3.4 3.4 0 1 0 20.6 5 Z M24 3.8 A1.2 1.2 0 1 1 24 6.2 A1.2 1.2 0 1 1 24 3.8 Z"/>
    </g>
    <g data-part="ball">
    <path class="s" d="M7.6 28 A16.4 16.4 0 1 0 40.4 28 A16.4 16.4 0 1 0 7.6 28 Z"/>
    <path d="M9.4 24 L15 28 L21 23.4 L27 28 L33 23.4 L38.6 27"/>
    </g>
    </g>`,
  parts: { all: null, cap: "all", ball: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 12, cycles: 2, tone: "none", sfx: "jingle" },
  ],
};
