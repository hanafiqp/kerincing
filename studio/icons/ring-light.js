// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ring-light", label: "Ring light", group: "Gear & gadgets", story: "Everybody looks good", color: "#FFBE2E", accent: "#7C8DB5",
  body: "plastic", size: 0.8,
  glass: { front: ["ring"], back: ["stand", "phone"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stand">
    <path class="sh" d="M21.7 36 A2.3 2.3 0 0 1 26.3 36 L26.3 43 A2.3 2.3 0 0 1 21.7 43 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.7 36 A2.3 2.3 0 0 1 26.3 36 L26.3 43 A2.3 2.3 0 0 1 21.7 43 Z" fill="#7C8DB5"/>
    <path class="sh" d="M14 46 A2 2 0 0 1 14 42 L34 42 A2 2 0 0 1 34 46 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 46 A2 2 0 0 1 14 42 L34 42 A2 2 0 0 1 34 46 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="ring">
    <path class="sh" d="M7 20 A17 17 0 1 0 41 20 A17 17 0 1 0 7 20 Z M24 10 A10 10 0 1 1 24 30 A10 10 0 1 1 24 10 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7 20 A17 17 0 1 0 41 20 A17 17 0 1 0 7 20 Z M24 10 A10 10 0 1 1 24 30 A10 10 0 1 1 24 10 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="phone">
    <path class="sh" d="M22 13 H26 A2 2 0 0 1 28 15 V25 A2 2 0 0 1 26 27 H22 A2 2 0 0 1 20 25 V15 A2 2 0 0 1 22 13 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 13 H26 A2 2 0 0 1 28 15 V25 A2 2 0 0 1 26 27 H22 A2 2 0 0 1 20 25 V15 A2 2 0 0 1 22 13 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stand">
    <path class="gap" d="M21.7 36 A2.3 2.3 0 0 1 26.3 36 L26.3 43 A2.3 2.3 0 0 1 21.7 43 Z"/>
    <path d="M21.7 36 A2.3 2.3 0 0 1 26.3 36 L26.3 43 A2.3 2.3 0 0 1 21.7 43 Z"/>
    <path class="gap" d="M14 46 A2 2 0 0 1 14 42 L34 42 A2 2 0 0 1 34 46 Z"/>
    <path d="M14 46 A2 2 0 0 1 14 42 L34 42 A2 2 0 0 1 34 46 Z"/>
    </g>
    <g data-part="ring">
    <path class="gap" d="M7 20 A17 17 0 1 0 41 20 A17 17 0 1 0 7 20 Z M24 10 A10 10 0 1 1 24 30 A10 10 0 1 1 24 10 Z"/>
    <path d="M7 20 A17 17 0 1 0 41 20 A17 17 0 1 0 7 20 Z M24 10 A10 10 0 1 1 24 30 A10 10 0 1 1 24 10 Z"/>
    </g>
    <g data-part="phone">
    <path class="gap" d="M22 13 H26 A2 2 0 0 1 28 15 V25 A2 2 0 0 1 26 27 H22 A2 2 0 0 1 20 25 V15 A2 2 0 0 1 22 13 Z"/>
    <path d="M22 13 H26 A2 2 0 0 1 28 15 V25 A2 2 0 0 1 26 27 H22 A2 2 0 0 1 20 25 V15 A2 2 0 0 1 22 13 Z"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s ac" d="M21.7 36 A2.3 2.3 0 0 1 26.3 36 L26.3 43 A2.3 2.3 0 0 1 21.7 43 Z"/>
    <path class="s ac" d="M14 46 A2 2 0 0 1 14 42 L34 42 A2 2 0 0 1 34 46 Z"/>
    </g>
    <g data-part="ring">
    <path class="s" d="M7 20 A17 17 0 1 0 41 20 A17 17 0 1 0 7 20 Z M24 10 A10 10 0 1 1 24 30 A10 10 0 1 1 24 10 Z"/>
    </g>
    <g data-part="phone">
    <path class="s ac" d="M22 13 H26 A2 2 0 0 1 28 15 V25 A2 2 0 0 1 26 27 H22 A2 2 0 0 1 20 25 V15 A2 2 0 0 1 22 13 Z"/>
    </g>`,
  pen: { 0: "M24 35.2 L24 43.8", 1: "M13.5 44 L34.5 44", 2: [8, 6.2, "M25.56 6.66 L26 6.72 Q27.18 6.88 28.31 7.26 Q29.44 7.65 30.48 8.24 L30.8 8.42 Q31.9 9.05 32.85 9.89 Q33.81 10.72 34.58 11.72 L34.67 11.84 Q35.45 12.84 36.02 13.98 L36.05 14.04 Q36.58 15.11 36.92 16.26 Q37.25 17.4 37.35 18.59 L37.39 19.04 Q37.5 20.22 37.37 21.41 Q37.25 22.6 36.9 23.74 L36.83 23.95 Q36.41 25.3 35.72 26.54 Q35.03 27.78 34.1 28.84 L33.96 29.01 Q33.17 29.91 32.23 30.64 Q31.28 31.37 30.21 31.9 L30.02 32 Q28.75 32.64 27.38 32.99 L27.16 33.05 Q26.01 33.35 24.82 33.42 Q23.63 33.49 22.44 33.34 L22 33.28 Q20.82 33.12 19.69 32.74 Q18.56 32.35 17.52 31.76 L17.2 31.58 Q16.1 30.95 15.15 30.11 Q14.19 29.28 13.42 28.28 L13.33 28.16 Q12.55 27.16 11.98 26.02 L11.95 25.96 Q11.42 24.89 11.08 23.74 Q10.75 22.6 10.65 21.41 L10.61 20.96 Q10.5 19.78 10.63 18.59 Q10.75 17.4 11.1 16.26 L11.17 16.05 Q11.59 14.7 12.28 13.46 Q12.97 12.22 13.9 11.16 L14.04 10.99 Q14.83 10.09 15.77 9.36 Q16.72 8.63 17.79 8.1 L17.98 8 Q19.25 7.36 20.62 7.01 L20.84 6.95 Q21.99 6.65 23.18 6.58 Q24.37 6.51 25.56 6.66 Z"] },
  parts: { stand: null, ring: null, phone: null },
  motion: [
    { verb: "pop", part: "ring", scale: 1.06, sfx: "glow" },
  ],
};
