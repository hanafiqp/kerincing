// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nagasari", label: "Nagasari", group: "Indonesia", story: "Unwrap me", color: "#2FC274", accent: "#FFBE2E",
  body: "plant", size: 0.5,
  glass: { front: ["leaf"], back: [], top: ["pin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="leaf">
    <path class="sh" d="M3 31 L14 9 A3 3 0 0 1 17 7.4 H31 A3 3 0 0 1 34 9 L45 31 C40 38 34 41 24 41 C14 41 8 38 3 31 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3 31 L14 9 A3 3 0 0 1 17 7.4 H31 A3 3 0 0 1 34 9 L45 31 C40 38 34 41 24 41 C14 41 8 38 3 31 Z" fill="#2FC274"/>
    <path d="M24 9 L24 17 M10 30 L16 26 M38 30 L32 26" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M20 24 A2 2 0 0 1 20 20 L28 20 A2 2 0 0 1 28 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 24 A2 2 0 0 1 20 20 L28 20 A2 2 0 0 1 28 24 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="gap" d="M3 31 L14 9 A3 3 0 0 1 17 7.4 H31 A3 3 0 0 1 34 9 L45 31 C40 38 34 41 24 41 C14 41 8 38 3 31 Z"/>
    <path d="M3 31 L14 9 A3 3 0 0 1 17 7.4 H31 A3 3 0 0 1 34 9 L45 31 C40 38 34 41 24 41 C14 41 8 38 3 31 Z"/>
    <path class="ko" d="M23.89 9 Q22.49 9 22.49 10.4 L22.49 15.6 Q22.49 17 23.89 17 L24.11 17 Q25.51 17 25.51 15.6 L25.51 10.4 Q25.51 9 24.11 9 Z"/>
    <path class="ko" d="M10.06 30.09 Q10.84 31.26 12 30.48 L15.67 28.03 Q16.84 27.26 16.06 26.09 L15.94 25.91 Q15.16 24.74 14 25.52 L10.33 27.97 Q9.16 28.74 9.94 29.91 Z"/>
    <path class="ko" d="M38.06 29.91 Q38.84 28.74 37.67 27.97 L34 25.52 Q32.84 24.74 32.06 25.91 L31.94 26.09 Q31.16 27.26 32.33 28.03 L36 30.48 Q37.16 31.26 37.94 30.09 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M20 24 A2 2 0 0 1 20 20 L28 20 A2 2 0 0 1 28 24 Z"/>
    <path d="M20 24 A2 2 0 0 1 20 20 L28 20 A2 2 0 0 1 28 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="s" d="M3 31 L14 9 A3 3 0 0 1 17 7.4 H31 A3 3 0 0 1 34 9 L45 31 C40 38 34 41 24 41 C14 41 8 38 3 31 Z"/>
    <path d="M24 9 L24 17 M10 30 L16 26 M38 30 L32 26"/>
    </g>
    <g data-part="pin">
    <path class="s ac" d="M20 24 A2 2 0 0 1 20 20 L28 20 A2 2 0 0 1 28 24 Z"/>
    </g>
    </g>`,
  pen: { 0: [50.6, 7.4], 2: "M19.5 22 L28.5 22" },
  parts: { all: null, leaf: "all", pin: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.05, sfx: "rustle" },
  ],
};
