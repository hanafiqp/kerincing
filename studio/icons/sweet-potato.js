// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sweet-potato", label: "Sweet potato", group: "Fruit basket", story: "Warm from the ashes", color: "#E07B4F", accent: "#FFBE2E",
  body: "plant", size: 0.2,
  glass: { front: ["root"], back: ["cut"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cut">
    <path class="sh" d="M27.6 20 A8.4 8.4 0 1 0 44.4 20 A8.4 8.4 0 1 0 27.6 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27.6 20 A8.4 8.4 0 1 0 44.4 20 A8.4 8.4 0 1 0 27.6 20 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="root">
    <path class="sh" d="M4.53 28.35 C4.06 18.17 11.33 14.29 21.28 12.84 C30.01 10.67 35.83 13.34 37.52 20.13 C39.22 26.92 35.33 32.01 26.6 34.19 C17.14 37.58 8.89 37.57 4.53 28.35 Z" fill="#aa6047" transform="translate(0 1.6)"/>
    <path d="M4.53 28.35 C4.06 18.17 11.33 14.29 21.28 12.84 C30.01 10.67 35.83 13.34 37.52 20.13 C39.22 26.92 35.33 32.01 26.6 34.19 C17.14 37.58 8.89 37.57 4.53 28.35 Z" fill="#E07B4F"/>
    <path d="M13 25 L18 24 M21 31 L26 29.6 M20 18.6 L25 17.4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cut">
    <path class="gap" d="M27.6 20 A8.4 8.4 0 1 0 44.4 20 A8.4 8.4 0 1 0 27.6 20 Z"/>
    <path d="M27.6 20 A8.4 8.4 0 1 0 44.4 20 A8.4 8.4 0 1 0 27.6 20 Z"/>
    </g>
    <g data-part="root">
    <path class="gap" d="M4.53 28.35 C4.06 18.17 11.33 14.29 21.28 12.84 C30.01 10.67 35.83 13.34 37.52 20.13 C39.22 26.92 35.33 32.01 26.6 34.19 C17.14 37.58 8.89 37.57 4.53 28.35 Z"/>
    <path d="M4.53 28.35 C4.06 18.17 11.33 14.29 21.28 12.84 C30.01 10.67 35.83 13.34 37.52 20.13 C39.22 26.92 35.33 32.01 26.6 34.19 C17.14 37.58 8.89 37.57 4.53 28.35 Z"/>
    <path class="ko" d="M13.02 25.11 Q13.3 26.48 14.67 26.21 L16.92 25.76 Q18.3 25.48 18.02 24.11 L17.98 23.89 Q17.7 22.52 16.33 22.79 L14.08 23.24 Q12.7 23.52 12.98 24.89 Z"/>
    <path class="ko" d="M21.03 31.11 Q21.41 32.46 22.76 32.08 L25.06 31.43 Q26.41 31.06 26.03 29.71 L25.97 29.49 Q25.59 28.14 24.24 28.52 L21.94 29.17 Q20.59 29.54 20.97 30.89 Z"/>
    <path class="ko" d="M20.03 18.71 Q20.35 20.07 21.71 19.74 L23.99 19.2 Q25.35 18.87 25.03 17.51 L24.97 17.29 Q24.65 15.93 23.29 16.26 L21.01 16.8 Q19.65 17.13 19.97 18.49 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cut">
    <path class="s ac" d="M27.6 20 A8.4 8.4 0 1 0 44.4 20 A8.4 8.4 0 1 0 27.6 20 Z"/>
    </g>
    <g data-part="root">
    <path class="s" d="M4.53 28.35 C4.06 18.17 11.33 14.29 21.28 12.84 C30.01 10.67 35.83 13.34 37.52 20.13 C39.22 26.92 35.33 32.01 26.6 34.19 C17.14 37.58 8.89 37.57 4.53 28.35 Z"/>
    <path d="M13 25 L18 24 M21 31 L26 29.6 M20 18.6 L25 17.4"/>
    </g>
    </g>`,
  pen: { 1: [42.2, 6.6] },
  parts: { all: null, cut: "all", root: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "steam" },
  ],
};
