// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "contact-lens", label: "Contact lens", group: "Medicine", story: "Left is left, right is right", color: "#4A90FF", accent: "#7C8DB5",
  body: "plastic", size: 0.3,
  glass: { front: ["left", "drops"], back: ["case", "right"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="case">
    <path class="sh" d="M14 34 A4 4 0 0 1 14 26 L34 26 A4 4 0 0 1 34 34 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 34 A4 4 0 0 1 14 26 L34 26 A4 4 0 0 1 34 34 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="left">
    <path class="sh" d="M2.6 30 A10.4 10.4 0 1 0 23.4 30 A10.4 10.4 0 1 0 2.6 30 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M2.6 30 A10.4 10.4 0 1 0 23.4 30 A10.4 10.4 0 1 0 2.6 30 Z" fill="#4A90FF"/>
    <path d="M10.6 25.6 L10.6 34.4 L15.6 34.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M24.6 30 A10.4 10.4 0 1 0 45.4 30 A10.4 10.4 0 1 0 24.6 30 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24.6 30 A10.4 10.4 0 1 0 45.4 30 A10.4 10.4 0 1 0 24.6 30 Z" fill="#7C8DB5"/>
    <path d="M32.4 34.6 L32.4 25.6 L36.6 25.6 L36.6 30 L32.6 30 M34.6 30 L37.6 34.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="drops">
    <path class="sh" d="M24 3.1000000000000005 C28.14 7.7 28.6 10 28.6 10.92 A4.6 4.6 0 0 1 19.4 10.92 C19.4 10 19.86 7.7 24 3.1000000000000005 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 3.1000000000000005 C28.14 7.7 28.6 10 28.6 10.92 A4.6 4.6 0 0 1 19.4 10.92 C19.4 10 19.86 7.7 24 3.1000000000000005 Z" fill="#4A90FF"/>
    <path class="sh" d="M34 6.65 C36.61 9.55 36.9 11 36.9 11.58 A2.9 2.9 0 0 1 31.1 11.58 C31.1 11 31.39 9.55 34 6.65 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M34 6.65 C36.61 9.55 36.9 11 36.9 11.58 A2.9 2.9 0 0 1 31.1 11.58 C31.1 11 31.39 9.55 34 6.65 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="case">
    <path class="gap" d="M14 34 A4 4 0 0 1 14 26 L34 26 A4 4 0 0 1 34 34 Z"/>
    <path d="M14 34 A4 4 0 0 1 14 26 L34 26 A4 4 0 0 1 34 34 Z"/>
    </g>
    <g data-part="left">
    <path class="gap" d="M2.6 30 A10.4 10.4 0 1 0 23.4 30 A10.4 10.4 0 1 0 2.6 30 Z"/>
    <path d="M2.6 30 A10.4 10.4 0 1 0 23.4 30 A10.4 10.4 0 1 0 2.6 30 Z"/>
    <path class="ko" d="M10.48 25.6 Q8.98 25.6 8.98 27.1 L8.98 35.22 Q8.98 36.02 9.78 36.02 L14.1 36.02 Q15.6 36.02 15.6 34.52 L15.6 34.28 Q15.6 32.78 14.1 32.78 L13.02 32.78 Q12.22 32.78 12.22 31.98 L12.22 27.1 Q12.22 25.6 10.72 25.6 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M24.6 30 A10.4 10.4 0 1 0 45.4 30 A10.4 10.4 0 1 0 24.6 30 Z"/>
    <path d="M24.6 30 A10.4 10.4 0 1 0 45.4 30 A10.4 10.4 0 1 0 24.6 30 Z"/>
    <path class="ko" d="M32.51 34.6 Q33.91 34.6 33.91 33.2 L33.91 27.7 Q33.91 27.11 34.5 27.11 L34.5 27.11 Q35.09 27.11 35.09 27.7 L35.09 27.8 Q35.09 28.49 34.4 28.49 L33.84 28.49 Q32.6 28.49 32.6 29.73 L32.6 30.11 Q32.6 31.51 34 31.51 L37.31 31.51 Q38.11 31.51 38.11 30.71 L38.11 24.89 Q38.11 24.09 37.31 24.09 L31.69 24.09 Q30.89 24.09 30.89 24.89 L30.89 33.2 Q30.89 34.6 32.29 34.6 Z"/>
    <path class="ko" d="M34.51 30.06 Q33.33 30.83 34.1 32 L35.57 34.25 Q36.33 35.43 37.51 34.66 L37.69 34.54 Q38.87 33.77 38.1 32.6 L36.63 30.35 Q35.87 29.17 34.69 29.94 Z"/>
    </g>
    <g data-part="drops">
    <path class="gap" d="M24 3.1000000000000005 C28.14 7.7 28.6 10 28.6 10.92 A4.6 4.6 0 0 1 19.4 10.92 C19.4 10 19.86 7.7 24 3.1000000000000005 Z"/>
    <path d="M24 3.1000000000000005 C28.14 7.7 28.6 10 28.6 10.92 A4.6 4.6 0 0 1 19.4 10.92 C19.4 10 19.86 7.7 24 3.1000000000000005 Z"/>
    <path class="gap" d="M34 6.65 C36.61 9.55 36.9 11 36.9 11.58 A2.9 2.9 0 0 1 31.1 11.58 C31.1 11 31.39 9.55 34 6.65 Z"/>
    <path d="M34 6.65 C36.61 9.55 36.9 11 36.9 11.58 A2.9 2.9 0 0 1 31.1 11.58 C31.1 11 31.39 9.55 34 6.65 Z"/>
    </g>`,
  line: `
    <g data-part="case">
    <path class="s ac" d="M14 34 A4 4 0 0 1 14 26 L34 26 A4 4 0 0 1 34 34 Z"/>
    </g>
    <g data-part="left">
    <path class="s" d="M2.6 30 A10.4 10.4 0 1 0 23.4 30 A10.4 10.4 0 1 0 2.6 30 Z"/>
    <path d="M10.6 25.6 L10.6 34.4 L15.6 34.4"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M24.6 30 A10.4 10.4 0 1 0 45.4 30 A10.4 10.4 0 1 0 24.6 30 Z"/>
    <path d="M32.4 34.6 L32.4 25.6 L36.6 25.6 L36.6 30 L32.6 30 M34.6 30 L37.6 34.6"/>
    </g>
    <g data-part="drops">
    <path class="s" d="M24 3.1000000000000005 C28.14 7.7 28.6 10 28.6 10.92 A4.6 4.6 0 0 1 19.4 10.92 C19.4 10 19.86 7.7 24 3.1000000000000005 Z"/>
    <path class="s" d="M34 6.65 C36.61 9.55 36.9 11 36.9 11.58 A2.9 2.9 0 0 1 31.1 11.58 C31.1 11 31.39 9.55 34 6.65 Z"/>
    </g>`,
  pen: { 0: "M11.5 30 L36.5 30", 1: [42.2, 6.2], 3: [35.6, 6.2] },
  parts: { case: null, left: null, right: null, drops: null },
  motion: [
    { verb: "slide", part: "drops", by: [0, 4], hold: 50, sfx: "drip" },
  ],
};
