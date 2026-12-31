// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hermit-crab", label: "Hermit crab", group: "More animals", story: "Carries its home", color: "#FF8A3D", accent: "#8B5CF6",
  body: "creature", size: 0.1,
  glass: { front: ["crab"], back: ["shell"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shell">
    <path class="sh" d="M22 6 C34 5 43 14 42 25 C41 33 35 35 27 35 H14 C10 24 12 9 22 6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M22 6 C34 5 43 14 42 25 C41 33 35 35 27 35 H14 C10 24 12 9 22 6 Z" fill="#8B5CF6"/>
    <path d="M29.4 21 L29.66 22.12 L28.97 23.41 L27.33 24.13 L25.27 23.64 L23.67 21.76 L23.43 18.97 L25.03 16.25 L28.22 14.8 L32 15.5 L34.95 18.47 L35.76 22.94 L33.75 27.39 L29.28 30.11 L23.7 29.81" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="crab">
    <path class="sh" d="M6 34 H33 V38 A5 5 0 0 1 28 43 H11 A5 5 0 0 1 6 38 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 34 H33 V38 A5 5 0 0 1 28 43 H11 A5 5 0 0 1 6 38 Z" fill="#FF8A3D"/>
    <path class="sh" d="M2.4 27 A5 5 0 1 0 12.4 27 A5 5 0 1 0 2.4 27 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M2.4 27 A5 5 0 1 0 12.4 27 A5 5 0 1 0 2.4 27 Z" fill="#FF8A3D"/>
    <path class="sh" d="M13.5 32 A1.5 1.5 0 0 1 10.5 32 L10.5 24 A1.5 1.5 0 0 1 13.5 24 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13.5 32 A1.5 1.5 0 0 1 10.5 32 L10.5 24 A1.5 1.5 0 0 1 13.5 24 Z" fill="#FF8A3D"/>
    <circle cx="13" cy="37.6" r="1.7" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shell">
    <path class="gap" d="M22 6 C34 5 43 14 42 25 C41 33 35 35 27 35 H14 C10 24 12 9 22 6 Z"/>
    <path d="M22 6 C34 5 43 14 42 25 C41 33 35 35 27 35 H14 C10 24 12 9 22 6 Z"/>
    <path class="ko" d="M28.21 21.27 Q27.93 21.34 27.99 21.62 L28.02 21.73 Q28.06 21.91 27.97 22.07 L27.97 22.07 Q27.88 22.24 27.71 22.31 L27.54 22.39 Q27.19 22.54 26.82 22.45 L26.64 22.41 Q26.1 22.28 25.73 21.85 L25.61 21.72 Q25.13 21.15 25.07 20.41 L25.05 20.12 Q24.98 19.32 25.39 18.63 L25.69 18.12 Q26.09 17.43 26.82 17.1 L27.68 16.71 Q28.41 16.38 29.2 16.52 L30.47 16.76 Q31.26 16.9 31.82 17.47 L32.99 18.63 Q33.55 19.2 33.69 19.99 L34.05 21.96 Q34.19 22.74 33.86 23.47 L32.9 25.61 Q32.57 26.34 31.88 26.76 L29.58 28.16 Q28.89 28.58 28.1 28.53 L25.18 28.37 Q23.79 28.3 23.71 29.7 L23.7 29.92 Q23.62 31.32 25.02 31.39 L28.87 31.6 Q29.67 31.65 30.35 31.23 L34.26 28.86 Q34.94 28.44 35.27 27.71 L37.01 23.86 Q37.33 23.13 37.19 22.34 L36.5 18.52 Q36.36 17.74 35.79 17.17 L33.3 14.66 Q32.74 14.1 31.95 13.95 L28.81 13.38 Q28.02 13.23 27.29 13.56 L24.7 14.74 Q23.97 15.07 23.57 15.76 L22.29 17.92 Q21.89 18.61 21.95 19.41 L22.13 21.58 Q22.2 22.38 22.72 22.98 L23.92 24.39 Q24.44 25 25.22 25.18 L26.7 25.53 Q27.48 25.72 28.21 25.4 L29.33 24.91 Q30.06 24.58 30.44 23.88 L30.88 23.03 Q31.26 22.33 31.08 21.55 L31.07 21.49 Q30.87 20.66 30.04 20.85 Z"/>
    </g>
    <g data-part="crab">
    <path class="gap" d="M6 34 H33 V38 A5 5 0 0 1 28 43 H11 A5 5 0 0 1 6 38 Z"/>
    <path d="M6 34 H33 V38 A5 5 0 0 1 28 43 H11 A5 5 0 0 1 6 38 Z"/>
    <path class="gap" d="M2.4 27 A5 5 0 1 0 12.4 27 A5 5 0 1 0 2.4 27 Z"/>
    <path d="M2.4 27 A5 5 0 1 0 12.4 27 A5 5 0 1 0 2.4 27 Z"/>
    <path class="gap" d="M13.5 32 A1.5 1.5 0 0 1 10.5 32 L10.5 24 A1.5 1.5 0 0 1 13.5 24 Z"/>
    <path d="M13.5 32 A1.5 1.5 0 0 1 10.5 32 L10.5 24 A1.5 1.5 0 0 1 13.5 24 Z"/>
    <circle class="ko" cx="13" cy="37.6" r="1.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shell">
    <path class="s ac" d="M22 6 C34 5 43 14 42 25 C41 33 35 35 27 35 H14 C10 24 12 9 22 6 Z"/>
    <path d="M29.4 21 L29.66 22.12 L28.97 23.41 L27.33 24.13 L25.27 23.64 L23.67 21.76 L23.43 18.97 L25.03 16.25 L28.22 14.8 L32 15.5 L34.95 18.47 L35.76 22.94 L33.75 27.39 L29.28 30.11 L23.7 29.81"/>
    </g>
    <g data-part="crab">
    <path class="s" d="M6 34 H33 V38 A5 5 0 0 1 28 43 H11 A5 5 0 0 1 6 38 Z"/>
    <path class="s" d="M2.4 27 A5 5 0 1 0 12.4 27 A5 5 0 1 0 2.4 27 Z"/>
    <path class="s" d="M13.5 32 A1.5 1.5 0 0 1 10.5 32 L10.5 24 A1.5 1.5 0 0 1 13.5 24 Z"/>
    <circle class="dot" cx="13" cy="37.6" r="1.44"/>
    </g>
    </g>`,
  pen: { 0: [15.2, 6.9], 4: "M12 32 L12 24" },
  parts: { all: null, shell: "all", crab: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-4, 0], hold: 50, sfx: "click" },
  ],
};
