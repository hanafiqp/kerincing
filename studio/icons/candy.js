// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "candy", label: "Candy", group: "Food", story: "Twists in its wrapper", color: "#FF5C93", accent: "#FFBE2E",
  body: "food", size: 0.2,
  glass: { front: ["candy"], back: ["ends"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ends">
    <path class="sh" d="M14 21 L5 12.4 A1.8 1.8 0 0 0 2.6 14.6 L5.4 24 L2.6 33.4 A1.8 1.8 0 0 0 5 35.6 L14 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 21 L5 12.4 A1.8 1.8 0 0 0 2.6 14.6 L5.4 24 L2.6 33.4 A1.8 1.8 0 0 0 5 35.6 L14 27 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34 21 L43 12.4 A1.8 1.8 0 0 1 45.4 14.6 L42.6 24 L45.4 33.4 A1.8 1.8 0 0 1 43 35.6 L34 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34 21 L43 12.4 A1.8 1.8 0 0 1 45.4 14.6 L42.6 24 L45.4 33.4 A1.8 1.8 0 0 1 43 35.6 L34 27 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="candy">
    <path class="sh" d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z" fill="#FF5C93"/>
    <path d="M32.43 21.07 L30.77 22.67 L28.82 23.89 L26.66 24.67 L24.38 24.99 L22.09 24.83 M15.57 26.93 L17.23 25.33 L19.18 24.11 L21.34 23.33 L23.62 23.01 L25.91 23.17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ends">
    <path class="gap" d="M14 21 L5 12.4 A1.8 1.8 0 0 0 2.6 14.6 L5.4 24 L2.6 33.4 A1.8 1.8 0 0 0 5 35.6 L14 27 Z"/>
    <path d="M14 21 L5 12.4 A1.8 1.8 0 0 0 2.6 14.6 L5.4 24 L2.6 33.4 A1.8 1.8 0 0 0 5 35.6 L14 27 Z"/>
    <path class="gap" d="M34 21 L43 12.4 A1.8 1.8 0 0 1 45.4 14.6 L42.6 24 L45.4 33.4 A1.8 1.8 0 0 1 43 35.6 L34 27 Z"/>
    <path d="M34 21 L43 12.4 A1.8 1.8 0 0 1 45.4 14.6 L42.6 24 L45.4 33.4 A1.8 1.8 0 0 1 43 35.6 L34 27 Z"/>
    </g>
    <g data-part="candy">
    <path class="gap" d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z"/>
    <path d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z"/>
    <path class="ko" d="M32.04 20.67 Q31.3 19.91 30.54 20.64 L30.34 20.83 Q29.77 21.38 29.09 21.81 L28.79 22 Q28.11 22.42 27.36 22.7 L27.02 22.82 Q26.27 23.09 25.47 23.2 L25.12 23.25 Q24.33 23.37 23.53 23.31 L23.26 23.29 Q22.2 23.22 22.13 24.28 L22.06 25.22 Q21.98 26.45 23.21 26.54 L23.64 26.57 Q24.44 26.62 25.23 26.51 L26.26 26.37 Q27.06 26.25 27.81 25.98 L28.78 25.62 Q29.54 25.35 30.21 24.93 L31.1 24.38 Q31.78 23.95 32.35 23.4 L32.66 23.09 Q33.55 22.24 32.69 21.35 Z"/>
    <path class="ko" d="M15.96 27.33 Q16.7 28.09 17.46 27.36 L17.66 27.17 Q18.23 26.62 18.91 26.19 L19.21 26 Q19.89 25.58 20.64 25.3 L20.98 25.18 Q21.73 24.91 22.53 24.8 L22.88 24.75 Q23.67 24.63 24.47 24.69 L24.74 24.71 Q25.8 24.78 25.87 23.72 L25.94 22.78 Q26.02 21.55 24.79 21.46 L24.36 21.43 Q23.56 21.38 22.77 21.49 L21.74 21.63 Q20.94 21.75 20.19 22.02 L19.22 22.38 Q18.46 22.65 17.79 23.07 L16.9 23.62 Q16.22 24.05 15.65 24.6 L15.34 24.91 Q14.45 25.76 15.31 26.65 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ends">
    <path class="s ac" d="M14 21 L5 12.4 A1.8 1.8 0 0 0 2.6 14.6 L5.4 24 L2.6 33.4 A1.8 1.8 0 0 0 5 35.6 L14 27 Z"/>
    <path class="s ac" d="M34 21 L43 12.4 A1.8 1.8 0 0 1 45.4 14.6 L42.6 24 L45.4 33.4 A1.8 1.8 0 0 1 43 35.6 L34 27 Z"/>
    </g>
    <g data-part="candy">
    <path class="s" d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z"/>
    <path d="M32.43 21.07 L30.77 22.67 L28.82 23.89 L26.66 24.67 L24.38 24.99 L22.09 24.83 M15.57 26.93 L17.23 25.33 L19.18 24.11 L21.34 23.33 L23.62 23.01 L25.91 23.17"/>
    </g>
    </g>`,
  pen: { 1: [18.8, 5.6], 2: [51.2, 5.9] },
  parts: { all: null, ends: "all", candy: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 9, cycles: 3, tone: "none", sfx: "rustle" },
  ],
};
