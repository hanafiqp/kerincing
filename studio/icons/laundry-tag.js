// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "laundry-tag", label: "Laundry tag", group: "Wear & sew", story: "Read before washing", color: "#4A90FF", accent: "#FF8A3D",
  body: "cloth", size: 0.1,
  glass: { front: ["tag"], back: ["string"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="string">
    <path class="sh" d="M24.1 13 Q25.7 13 25.7 11.4 L25.7 10.99 Q25.7 8.98 27.44 7.98 L31.46 5.67 Q32.85 4.87 32.05 3.49 L31.95 3.31 Q31.15 1.93 29.77 2.72 L24.89 5.53 Q22.3 7.02 22.3 10.01 L22.3 11.4 Q22.3 13 23.9 13 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24.1 13 Q25.7 13 25.7 11.4 L25.7 10.99 Q25.7 8.98 27.44 7.98 L31.46 5.67 Q32.85 4.87 32.05 3.49 L31.95 3.31 Q31.15 1.93 29.77 2.72 L24.89 5.53 Q22.3 7.02 22.3 10.01 L22.3 11.4 Q22.3 13 23.9 13 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="tag">
    <path class="sh" d="M17 9 H31 L39 17 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V17 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M17 9 H31 L39 17 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V17 Z" fill="#4A90FF"/>
    <path d="M16 26 L18 36 L30 36 L32 26 M16.6 29 L20 27.4 L24 29.4 L28 27.4 L31.6 29" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="15.4" r="2.4" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="string">
    <path class="gap" d="M24.1 13 Q25.7 13 25.7 11.4 L25.7 10.99 Q25.7 8.98 27.44 7.98 L31.46 5.67 Q32.85 4.87 32.05 3.49 L31.95 3.31 Q31.15 1.93 29.77 2.72 L24.89 5.53 Q22.3 7.02 22.3 10.01 L22.3 11.4 Q22.3 13 23.9 13 Z"/>
    <path d="M24.1 13 Q25.7 13 25.7 11.4 L25.7 10.99 Q25.7 8.98 27.44 7.98 L31.46 5.67 Q32.85 4.87 32.05 3.49 L31.95 3.31 Q31.15 1.93 29.77 2.72 L24.89 5.53 Q22.3 7.02 22.3 10.01 L22.3 11.4 Q22.3 13 23.9 13 Z"/>
    </g>
    <g data-part="tag">
    <path class="gap" d="M17 9 H31 L39 17 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V17 Z"/>
    <path d="M17 9 H31 L39 17 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V17 Z"/>
    <path class="ko" d="M15.9 26.02 Q14.62 26.28 14.88 27.55 L16.69 36.62 Q16.85 37.4 17.65 37.4 L30.35 37.4 Q31.15 37.4 31.31 36.62 L33.12 27.55 Q33.38 26.28 32.1 26.02 L31.9 25.98 Q30.62 25.72 30.37 27 L29.01 33.81 Q28.85 34.6 28.05 34.6 L19.95 34.6 Q19.15 34.6 18.99 33.81 L17.63 27 Q17.38 25.72 16.1 25.98 Z"/>
    <path class="ko" d="M16.64 29.09 Q17.2 30.27 18.37 29.72 L19.26 29.3 Q19.98 28.96 20.7 29.32 L23.28 30.61 Q24 30.97 24.72 30.61 L27.32 29.31 Q28.04 28.95 28.77 29.28 L29.84 29.76 Q31.03 30.28 31.56 29.1 L31.64 28.9 Q32.17 27.72 30.98 27.19 L28.7 26.17 Q27.96 25.85 27.25 26.21 L24.72 27.47 Q24 27.83 23.28 27.47 L20.73 26.2 Q20.02 25.84 19.29 26.18 L17.18 27.18 Q16 27.73 16.56 28.91 Z"/>
    <circle class="ko" cx="24" cy="15.4" r="2.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="string">
    <path class="s ac" d="M24.1 13 Q25.7 13 25.7 11.4 L25.7 10.99 Q25.7 8.98 27.44 7.98 L31.46 5.67 Q32.85 4.87 32.05 3.49 L31.95 3.31 Q31.15 1.93 29.77 2.72 L24.89 5.53 Q22.3 7.02 22.3 10.01 L22.3 11.4 Q22.3 13 23.9 13 Z"/>
    </g>
    <g data-part="tag">
    <path class="s" d="M17 9 H31 L39 17 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V17 Z"/>
    <path d="M16 26 L18 36 L30 36 L32 26 M16.6 29 L20 27.4 L24 29.4 L28 27.4 L31.6 29"/>
    <circle class="dot" cx="24" cy="15.4" r="2.04"/>
    </g>
    </g>`,
  pen: { 0: "M24 13 L24 10.5 Q24 8 26.17 6.75 L32 3.4", 1: [27.2, 7.4] },
  parts: { all: null, string: "all", tag: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [30, 5], amp: 9, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
