// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cdn", label: "Cdn", group: "Infrastructure", story: "Closer to everyone", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 1,
  glass: { front: ["globe"], back: ["ring"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ring">
    <path class="sh" d="M3 12 A5 5 0 1 0 13 12 A5 5 0 1 0 3 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3 12 A5 5 0 1 0 13 12 A5 5 0 1 0 3 12 Z" fill="#FF8A3D"/>
    <path class="sh" d="M35 12 A5 5 0 1 0 45 12 A5 5 0 1 0 35 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M35 12 A5 5 0 1 0 45 12 A5 5 0 1 0 35 12 Z" fill="#FF8A3D"/>
    <path class="sh" d="M19 41 A5 5 0 1 0 29 41 A5 5 0 1 0 19 41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19 41 A5 5 0 1 0 29 41 A5 5 0 1 0 19 41 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="globe">
    <path class="sh" d="M9.6 22 A14.4 14.4 0 1 0 38.4 22 A14.4 14.4 0 1 0 9.6 22 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9.6 22 A14.4 14.4 0 1 0 38.4 22 A14.4 14.4 0 1 0 9.6 22 Z" fill="#4A90FF"/>
    <path d="M10.4 22 L37.6 22 M24 8.4 L19 15 L19 29 L24 35.6 M24 8.4 L29 15 L29 29 L24 35.6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ring">
    <path class="gap" d="M3 12 A5 5 0 1 0 13 12 A5 5 0 1 0 3 12 Z"/>
    <path d="M3 12 A5 5 0 1 0 13 12 A5 5 0 1 0 3 12 Z"/>
    <path class="gap" d="M35 12 A5 5 0 1 0 45 12 A5 5 0 1 0 35 12 Z"/>
    <path d="M35 12 A5 5 0 1 0 45 12 A5 5 0 1 0 35 12 Z"/>
    <path class="gap" d="M19 41 A5 5 0 1 0 29 41 A5 5 0 1 0 19 41 Z"/>
    <path d="M19 41 A5 5 0 1 0 29 41 A5 5 0 1 0 19 41 Z"/>
    </g>
    <g data-part="globe">
    <path class="gap" d="M9.6 22 A14.4 14.4 0 1 0 38.4 22 A14.4 14.4 0 1 0 9.6 22 Z"/>
    <path d="M9.6 22 A14.4 14.4 0 1 0 38.4 22 A14.4 14.4 0 1 0 9.6 22 Z"/>
    <path class="ko" d="M10.4 22.1 Q10.4 23.3 11.6 23.3 L36.4 23.3 Q37.6 23.3 37.6 22.1 L37.6 21.9 Q37.6 20.7 36.4 20.7 L11.6 20.7 Q10.4 20.7 10.4 21.9 Z"/>
    <path class="ko" d="M23.92 8.34 Q22.97 7.62 22.24 8.57 L18.19 13.93 Q17.7 14.56 17.7 15.36 L17.7 28.64 Q17.7 29.44 18.19 30.07 L22.24 35.43 Q22.97 36.38 23.92 35.66 L24.08 35.54 Q25.03 34.82 24.31 33.86 L20.78 29.2 Q20.3 28.56 20.3 27.76 L20.3 16.24 Q20.3 15.44 20.78 14.8 L24.31 10.14 Q25.03 9.18 24.08 8.46 Z"/>
    <path class="ko" d="M23.92 8.46 Q22.97 9.18 23.69 10.14 L27.22 14.8 Q27.7 15.44 27.7 16.24 L27.7 27.76 Q27.7 28.56 27.22 29.2 L23.69 33.86 Q22.97 34.82 23.92 35.54 L24.08 35.66 Q25.03 36.38 25.76 35.43 L29.81 30.07 Q30.3 29.44 30.3 28.64 L30.3 15.36 Q30.3 14.56 29.81 13.93 L25.76 8.57 Q25.03 7.62 24.08 8.34 Z"/>
    </g>`,
  line: `
    <g data-part="ring">
    <path class="s ac" d="M3 12 A5 5 0 1 0 13 12 A5 5 0 1 0 3 12 Z"/>
    <path class="s ac" d="M35 12 A5 5 0 1 0 45 12 A5 5 0 1 0 35 12 Z"/>
    <path class="s ac" d="M19 41 A5 5 0 1 0 29 41 A5 5 0 1 0 19 41 Z"/>
    </g>
    <g data-part="globe">
    <path class="s" d="M9.6 22 A14.4 14.4 0 1 0 38.4 22 A14.4 14.4 0 1 0 9.6 22 Z"/>
    <path d="M10.4 22 L37.6 22 M24 8.4 L19 15 L19 29 L24 35.6 M24 8.4 L29 15 L29 29 L24 35.6"/>
    </g>`,
  pen: { 3: [32.6, 6.5] },
  parts: { ring: null, globe: null },
  motion: [
    { verb: "spin", part: "ring", pivot: [24, 22], turns: 0.334, duration: 800, sfx: "whistle" },
  ],
};
