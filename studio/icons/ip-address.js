// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ip-address", label: "Ip address", group: "API & keys", story: "Every machine lives somewhere", color: "#FF8A3D", accent: "#7C8DB5",
  body: "ui", size: 0.5,
  glass: { front: ["pin"], back: ["dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pin">
    <path class="sh" d="M24 3 A16 16 0 0 1 40 19 C40 28 31 36 25.4 40.4 A2.3 2.3 0 0 1 22.6 40.4 C17 36 8 28 8 19 A16 16 0 0 1 24 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 3 A16 16 0 0 1 40 19 C40 28 31 36 25.4 40.4 A2.3 2.3 0 0 1 22.6 40.4 C17 36 8 28 8 19 A16 16 0 0 1 24 3 Z" fill="#FF8A3D"/>
    <path d="M18 13 L18 26 M24.6 26 L24.6 13 L28.4 13 L31 15 L31 18 L28.4 20 L24.6 20" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="dots">
    <path class="sh" d="M7.7 43 A2.3 2.3 0 1 0 12.3 43 A2.3 2.3 0 1 0 7.7 43 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M7.7 43 A2.3 2.3 0 1 0 12.3 43 A2.3 2.3 0 1 0 7.7 43 Z" fill="#7C8DB5"/>
    <path class="sh" d="M35.7 43 A2.3 2.3 0 1 0 40.3 43 A2.3 2.3 0 1 0 35.7 43 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M35.7 43 A2.3 2.3 0 1 0 40.3 43 A2.3 2.3 0 1 0 35.7 43 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pin">
    <path class="gap" d="M24 3 A16 16 0 0 1 40 19 C40 28 31 36 25.4 40.4 A2.3 2.3 0 0 1 22.6 40.4 C17 36 8 28 8 19 A16 16 0 0 1 24 3 Z"/>
    <path d="M24 3 A16 16 0 0 1 40 19 C40 28 31 36 25.4 40.4 A2.3 2.3 0 0 1 22.6 40.4 C17 36 8 28 8 19 A16 16 0 0 1 24 3 Z"/>
    <path class="ko" d="M17.86 13 Q16.06 13 16.06 14.8 L16.06 24.2 Q16.06 26 17.86 26 L18.14 26 Q19.94 26 19.94 24.2 L19.94 14.8 Q19.94 13 18.14 13 Z"/>
    <path class="ko" d="M24.74 26 Q26.54 26 26.54 24.2 L26.54 15.54 Q26.54 14.94 27.14 14.94 L27.14 14.94 Q27.74 14.94 28.21 15.31 L28.63 15.63 Q29.06 15.96 29.06 16.5 L29.06 16.5 Q29.06 17.04 28.63 17.37 L28.37 17.57 Q27.74 18.06 26.94 18.06 L26.17 18.06 Q24.6 18.06 24.6 19.63 L24.6 20.14 Q24.6 21.94 26.4 21.94 L28.26 21.94 Q29.06 21.94 29.7 21.46 L32.31 19.44 Q32.94 18.96 32.94 18.16 L32.94 14.84 Q32.94 14.04 32.31 13.56 L29.7 11.54 Q29.06 11.06 28.26 11.06 L23.46 11.06 Q22.66 11.06 22.66 11.86 L22.66 24.2 Q22.66 26 24.46 26 Z"/>
    </g>
    <g data-part="dots">
    <path class="gap" d="M7.7 43 A2.3 2.3 0 1 0 12.3 43 A2.3 2.3 0 1 0 7.7 43 Z"/>
    <path d="M7.7 43 A2.3 2.3 0 1 0 12.3 43 A2.3 2.3 0 1 0 7.7 43 Z"/>
    <path class="gap" d="M35.7 43 A2.3 2.3 0 1 0 40.3 43 A2.3 2.3 0 1 0 35.7 43 Z"/>
    <path d="M35.7 43 A2.3 2.3 0 1 0 40.3 43 A2.3 2.3 0 1 0 35.7 43 Z"/>
    </g>`,
  line: `
    <g data-part="pin">
    <path class="s" d="M24 3 A16 16 0 0 1 40 19 C40 28 31 36 25.4 40.4 A2.3 2.3 0 0 1 22.6 40.4 C17 36 8 28 8 19 A16 16 0 0 1 24 3 Z"/>
    <path d="M18 13 L18 26 M24.6 26 L24.6 13 L28.4 13 L31 15 L31 18 L28.4 20 L24.6 20"/>
    </g>
    <g data-part="dots">
    <path class="s ac" d="M7.7 43 A2.3 2.3 0 1 0 12.3 43 A2.3 2.3 0 1 0 7.7 43 Z"/>
    <path class="s ac" d="M35.7 43 A2.3 2.3 0 1 0 40.3 43 A2.3 2.3 0 1 0 35.7 43 Z"/>
    </g>`,
  pen: { 0: [12.8, 7.3] },
  parts: { pin: null, dots: null },
  motion: [
    { verb: "slide", part: "pin", by: [0, -4], hold: 50, sfx: "ping" },
  ],
};
