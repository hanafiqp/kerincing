// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sweater", label: "Sweater", group: "Clothing", story: "Warm and itchy", color: "#FF5263",
  body: "cloth", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sweater">
    <path class="sh" d="M17 6 C19 9.4 29 9.4 31 6 L39 10 L45 36 A2.4 2.4 0 0 1 42.6 39 H37 L34 25 V41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 V25 L11 39 H5.4 A2.4 2.4 0 0 1 3 36 L9 10 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17 6 C19 9.4 29 9.4 31 6 L39 10 L45 36 A2.4 2.4 0 0 1 42.6 39 H37 L34 25 V41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 V25 L11 39 H5.4 A2.4 2.4 0 0 1 3 36 L9 10 Z" fill="#FF5263"/>
    <path d="M15.4 23 L19.6 27 L24 23 L28.4 27 L32.6 23" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sweater">
    <path class="gap" d="M17 6 C19 9.4 29 9.4 31 6 L39 10 L45 36 A2.4 2.4 0 0 1 42.6 39 H37 L34 25 V41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 V25 L11 39 H5.4 A2.4 2.4 0 0 1 3 36 L9 10 Z"/>
    <path d="M17 6 C19 9.4 29 9.4 31 6 L39 10 L45 36 A2.4 2.4 0 0 1 42.6 39 H37 L34 25 V41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 V25 L11 39 H5.4 A2.4 2.4 0 0 1 3 36 L9 10 Z"/>
    <path class="ko" d="M15.32 23.09 Q14.28 24.17 15.37 25.21 L19 28.66 Q19.57 29.21 20.17 28.67 L23.41 25.73 Q24 25.19 24.59 25.73 L27.83 28.67 Q28.43 29.21 29 28.66 L32.63 25.21 Q33.72 24.17 32.68 23.09 L32.52 22.91 Q31.48 21.83 30.4 22.86 L28.95 24.24 Q28.37 24.79 27.78 24.25 L24.59 21.35 Q24 20.81 23.41 21.35 L20.22 24.25 Q19.63 24.79 19.05 24.24 L17.6 22.86 Q16.52 21.83 15.48 22.91 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sweater">
    <path class="s" d="M17 6 C19 9.4 29 9.4 31 6 L39 10 L45 36 A2.4 2.4 0 0 1 42.6 39 H37 L34 25 V41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 V25 L11 39 H5.4 A2.4 2.4 0 0 1 3 36 L9 10 Z"/>
    <path d="M15.4 23 L19.6 27 L24 23 L28.4 27 L32.6 23"/>
    </g>
    </g>`,
  pen: { 0: [26.6, 7.4] },
  parts: { all: null, sweater: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, material: "soft" },
  ],
};
