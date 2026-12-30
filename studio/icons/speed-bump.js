// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "speed-bump", label: "Speed bump", group: "Car parts", story: "Mind the bump", color: "#FFBE2E", accent: "#FF5263",
  body: "rubber", size: 2,
  glass: { front: ["bump"], back: ["car"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="car">
    <path class="sh" d="M9 21 L13 13.4 A3 3 0 0 1 15.6 12 H27 A4 4 0 0 1 30.4 14 L34 21 L38 22.4 V29 H5 V24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 21 L13 13.4 A3 3 0 0 1 15.6 12 H27 A4 4 0 0 1 30.4 14 L34 21 L38 22.4 V29 H5 V24 Z" fill="#FF5263"/>
    <path d="M16.4 15.6 H27 L29.6 21 H14 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="bump">
    <path class="sh" d="M3 44 C8 44 12 34.6 24 34.6 C36 34.6 40 44 45 44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 44 C8 44 12 34.6 24 34.6 C36 34.6 40 44 45 44 Z" fill="#FFBE2E"/>
    <path d="M18 37.4 L16 42.4 M30 37.4 L32 42.4" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="car">
    <path class="gap" d="M9 21 L13 13.4 A3 3 0 0 1 15.6 12 H27 A4 4 0 0 1 30.4 14 L34 21 L38 22.4 V29 H5 V24 Z"/>
    <path d="M9 21 L13 13.4 A3 3 0 0 1 15.6 12 H27 A4 4 0 0 1 30.4 14 L34 21 L38 22.4 V29 H5 V24 Z"/>
    <path class="ko" d="M16.4 15.6 H27 L29.6 21 H14 Z"/>
    </g>
    <g data-part="bump">
    <path class="gap" d="M3 44 C8 44 12 34.6 24 34.6 C36 34.6 40 44 45 44 Z"/>
    <path d="M3 44 C8 44 12 34.6 24 34.6 C36 34.6 40 44 45 44 Z"/>
    <path class="ko" d="M17.9 37.36 Q16.7 36.88 16.21 38.09 L15.18 40.67 Q14.7 41.88 15.9 42.36 L16.1 42.44 Q17.3 42.92 17.79 41.71 L18.82 39.13 Q19.3 37.92 18.1 37.44 Z"/>
    <path class="ko" d="M29.9 37.44 Q28.7 37.92 29.18 39.13 L30.21 41.71 Q30.7 42.92 31.9 42.44 L32.1 42.36 Q33.3 41.88 32.82 40.67 L31.79 38.09 Q31.3 36.88 30.1 37.36 Z"/>
    </g>`,
  line: `
    <g data-part="car">
    <path class="s ac" d="M9 21 L13 13.4 A3 3 0 0 1 15.6 12 H27 A4 4 0 0 1 30.4 14 L34 21 L38 22.4 V29 H5 V24 Z"/>
    <path class="s lt" d="M16.4 15.6 H27 L29.6 21 H14 Z"/>
    </g>
    <g data-part="bump">
    <path class="s" d="M3 44 C8 44 12 34.6 24 34.6 C36 34.6 40 44 45 44 Z"/>
    <path d="M18 37.4 L16 42.4 M30 37.4 L32 42.4"/>
    </g>`,
  pen: { 0: [26.6, 6.4], 1: "M28.3 18.3 L15.3 18.3", 2: "M4.03 41.36 L14.02 40.33 Q24 39.3 33.98 40.33 L43.97 41.36" },
  parts: { car: null, bump: null },
  motion: [
    { verb: "slide", part: "car", by: [2, -4], hold: 50, sfx: "boing" },
  ],
};
