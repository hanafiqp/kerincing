// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pincushion", label: "Pincushion", group: "Wear & sew", story: "Every pin has its place", color: "#FF5263", accent: "#FFBE2E",
  body: "cloth", size: 0.3,
  glass: { front: ["cushion"], back: ["pins"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pins">
    <path class="sh" d="M11.67 11.44 A1.4 1.4 0 0 1 14.33 10.56 L19.33 25.56 A1.4 1.4 0 0 1 16.67 26.44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11.67 11.44 A1.4 1.4 0 0 1 14.33 10.56 L19.33 25.56 A1.4 1.4 0 0 1 16.67 26.44 Z" fill="#FFBE2E"/>
    <path class="sh" d="M22.6 7 A1.4 1.4 0 0 1 25.4 7 L25.4 24 A1.4 1.4 0 0 1 22.6 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.6 7 A1.4 1.4 0 0 1 25.4 7 L25.4 24 A1.4 1.4 0 0 1 22.6 24 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34.71 11.45 A1.4 1.4 0 0 1 37.29 12.55 L31.29 26.55 A1.4 1.4 0 0 1 28.71 25.45 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34.71 11.45 A1.4 1.4 0 0 1 37.29 12.55 L31.29 26.55 A1.4 1.4 0 0 1 28.71 25.45 Z" fill="#FFBE2E"/>
    <path class="sh" d="M8.4 9 A4 4 0 1 0 16.4 9 A4 4 0 1 0 8.4 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.4 9 A4 4 0 1 0 16.4 9 A4 4 0 1 0 8.4 9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M20 5.6 A4 4 0 1 0 28 5.6 A4 4 0 1 0 20 5.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 5.6 A4 4 0 1 0 28 5.6 A4 4 0 1 0 20 5.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M32.6 10 A4 4 0 1 0 40.6 10 A4 4 0 1 0 32.6 10 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32.6 10 A4 4 0 1 0 40.6 10 A4 4 0 1 0 32.6 10 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="cushion">
    <path class="sh" d="M24 21 C36 21 45 25.6 45 33 C45 40.4 36 44.6 24 44.6 C12 44.6 3 40.4 3 33 C3 25.6 12 21 24 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 21 C36 21 45 25.6 45 33 C45 40.4 36 44.6 24 44.6 C12 44.6 3 40.4 3 33 C3 25.6 12 21 24 21 Z" fill="#FF5263"/>
    <path d="M24 25 L24 41 M13 27 L16 38.6 M35 27 L32 38.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pins">
    <path class="gap" d="M11.67 11.44 A1.4 1.4 0 0 1 14.33 10.56 L19.33 25.56 A1.4 1.4 0 0 1 16.67 26.44 Z"/>
    <path d="M11.67 11.44 A1.4 1.4 0 0 1 14.33 10.56 L19.33 25.56 A1.4 1.4 0 0 1 16.67 26.44 Z"/>
    <path class="gap" d="M22.6 7 A1.4 1.4 0 0 1 25.4 7 L25.4 24 A1.4 1.4 0 0 1 22.6 24 Z"/>
    <path d="M22.6 7 A1.4 1.4 0 0 1 25.4 7 L25.4 24 A1.4 1.4 0 0 1 22.6 24 Z"/>
    <path class="gap" d="M34.71 11.45 A1.4 1.4 0 0 1 37.29 12.55 L31.29 26.55 A1.4 1.4 0 0 1 28.71 25.45 Z"/>
    <path d="M34.71 11.45 A1.4 1.4 0 0 1 37.29 12.55 L31.29 26.55 A1.4 1.4 0 0 1 28.71 25.45 Z"/>
    <path class="gap" d="M8.4 9 A4 4 0 1 0 16.4 9 A4 4 0 1 0 8.4 9 Z"/>
    <path d="M8.4 9 A4 4 0 1 0 16.4 9 A4 4 0 1 0 8.4 9 Z"/>
    <path class="gap" d="M20 5.6 A4 4 0 1 0 28 5.6 A4 4 0 1 0 20 5.6 Z"/>
    <path d="M20 5.6 A4 4 0 1 0 28 5.6 A4 4 0 1 0 20 5.6 Z"/>
    <path class="gap" d="M32.6 10 A4 4 0 1 0 40.6 10 A4 4 0 1 0 32.6 10 Z"/>
    <path d="M32.6 10 A4 4 0 1 0 40.6 10 A4 4 0 1 0 32.6 10 Z"/>
    </g>
    <g data-part="cushion">
    <path class="gap" d="M24 21 C36 21 45 25.6 45 33 C45 40.4 36 44.6 24 44.6 C12 44.6 3 40.4 3 33 C3 25.6 12 21 24 21 Z"/>
    <path d="M24 21 C36 21 45 25.6 45 33 C45 40.4 36 44.6 24 44.6 C12 44.6 3 40.4 3 33 C3 25.6 12 21 24 21 Z"/>
    <path class="ko" d="M23.89 25 Q22.49 25 22.49 26.4 L22.49 39.6 Q22.49 41 23.89 41 L24.11 41 Q25.51 41 25.51 39.6 L25.51 26.4 Q25.51 25 24.11 25 Z"/>
    <path class="ko" d="M12.89 27.03 Q11.54 27.38 11.89 28.73 L14.19 37.62 Q14.54 38.98 15.89 38.63 L16.11 38.57 Q17.46 38.22 17.11 36.87 L14.81 27.98 Q14.46 26.62 13.11 26.97 Z"/>
    <path class="ko" d="M34.89 26.97 Q33.54 26.62 33.19 27.98 L30.89 36.87 Q30.54 38.22 31.89 38.57 L32.11 38.63 Q33.46 38.98 33.81 37.62 L36.11 28.73 Q36.46 27.38 35.11 27.03 Z"/>
    </g>`,
  line: `
    <g data-part="pins">
    <path class="s ac" d="M11.67 11.44 A1.4 1.4 0 0 1 14.33 10.56 L19.33 25.56 A1.4 1.4 0 0 1 16.67 26.44 Z"/>
    <path class="s ac" d="M22.6 7 A1.4 1.4 0 0 1 25.4 7 L25.4 24 A1.4 1.4 0 0 1 22.6 24 Z"/>
    <path class="s ac" d="M34.71 11.45 A1.4 1.4 0 0 1 37.29 12.55 L31.29 26.55 A1.4 1.4 0 0 1 28.71 25.45 Z"/>
    <path class="s ac" d="M8.4 9 A4 4 0 1 0 16.4 9 A4 4 0 1 0 8.4 9 Z"/>
    <path class="s ac" d="M20 5.6 A4 4 0 1 0 28 5.6 A4 4 0 1 0 20 5.6 Z"/>
    <path class="s ac" d="M32.6 10 A4 4 0 1 0 40.6 10 A4 4 0 1 0 32.6 10 Z"/>
    </g>
    <g data-part="cushion">
    <path class="s" d="M24 21 C36 21 45 25.6 45 33 C45 40.4 36 44.6 24 44.6 C12 44.6 3 40.4 3 33 C3 25.6 12 21 24 21 Z"/>
    <path d="M24 25 L24 41 M13 27 L16 38.6 M35 27 L32 38.6"/>
    </g>`,
  pen: { 0: "M13 11 L18 26", 1: "M24 7 L24 24", 2: "M36 12 L30 26", 6: [14, 7.3] },
  parts: { pins: null, cushion: null },
  motion: [
    { verb: "slide", part: "pins", by: [0, 3], hold: 50, sfx: "pop" },
  ],
};
