// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-angry", label: "Face angry", group: "Faces", story: "Trembles with anger", color: "#FF6B5E",
  body: "creature", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FF6B5E"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="21.6" r="2.7" fill="#5B3306"/>
    <circle cx="31.6" cy="21.6" r="2.7" fill="#5B3306"/>
    </g>
    <g data-part="brows">
    <path d="M11.6 13.6 L19.8 17.4 M36.4 13.6 L28.2 17.4" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="mouth">
    <path d="M17.59 34.7 L18.33 33.64 L19.24 32.73 L20.3 31.99 L21.47 31.45 L22.72 31.11 L24 31 L25.28 31.11 L26.53 31.45 L27.7 31.99 L28.76 32.73 L29.67 33.64 L30.41 34.7" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="21.6" r="2.7"/>
    <circle class="ko" cx="31.6" cy="21.6" r="2.7"/>
    </g>
    <g data-part="brows">
    <path class="ko" d="M11.54 13.72 Q10.83 15.27 12.37 15.98 L17.49 18.35 Q19.03 19.07 19.74 17.52 L19.86 17.28 Q20.57 15.73 19.03 15.02 L13.91 12.65 Q12.37 11.93 11.66 13.48 Z"/>
    <path class="ko" d="M36.34 13.48 Q35.63 11.93 34.09 12.65 L28.97 15.02 Q27.43 15.73 28.14 17.28 L28.26 17.52 Q28.97 19.07 30.51 18.35 L35.63 15.98 Q37.17 15.27 36.46 13.72 Z"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M18.63 35.43 Q19.1 35.75 19.42 35.29 L19.47 35.22 Q19.74 34.83 20.09 34.49 L20.09 34.49 Q20.43 34.14 20.82 33.87 L20.82 33.87 Q21.22 33.59 21.66 33.38 L21.66 33.38 Q22.1 33.18 22.57 33.05 L22.57 33.05 Q23.04 32.93 23.52 32.89 L23.52 32.89 Q24 32.84 24.48 32.89 L24.48 32.89 Q24.96 32.93 25.43 33.05 L25.43 33.05 Q25.9 33.18 26.34 33.38 L26.34 33.38 Q26.78 33.59 27.18 33.87 L27.18 33.87 Q27.57 34.14 27.91 34.49 L27.91 34.49 Q28.26 34.83 28.53 35.22 L28.58 35.29 Q28.9 35.75 29.37 35.43 L31.32 34.06 Q31.91 33.65 31.5 33.05 L31.5 33.05 Q31.08 32.46 30.57 31.95 L30.51 31.89 Q29.94 31.32 29.29 30.86 L29.28 30.85 Q28.62 30.4 27.9 30.06 L27.89 30.05 Q27.16 29.71 26.39 29.51 L26.38 29.5 Q25.61 29.3 24.81 29.23 L24.8 29.23 Q24 29.16 23.2 29.23 L23.19 29.23 Q22.39 29.3 21.62 29.5 L21.61 29.51 Q20.84 29.71 20.11 30.05 L20.1 30.06 Q19.38 30.4 18.72 30.85 L18.71 30.86 Q18.06 31.32 17.49 31.89 L17.43 31.95 Q16.92 32.46 16.5 33.05 L16.5 33.05 Q16.09 33.65 16.68 34.06 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="21.6" r="2.29"/>
    <circle class="dot" cx="31.6" cy="21.6" r="2.29"/>
    </g>
    <g data-part="brows">
    <path d="M11.6 13.6 L19.8 17.4 M36.4 13.6 L28.2 17.4"/>
    </g>
    <g data-part="mouth">
    <path d="M17.59 34.7 L18.33 33.64 L19.24 32.73 L20.3 31.99 L21.47 31.45 L22.72 31.11 L24 31 L25.28 31.11 L26.53 31.45 L27.7 31.99 L28.76 32.73 L29.67 33.64 L30.41 34.7"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", brows: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "deny" },
  ],
};
