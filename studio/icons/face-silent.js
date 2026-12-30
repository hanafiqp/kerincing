// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-silent", label: "Face silent", group: "Faces", story: "Zips its mouth shut", color: "#FFC533",
  body: "creature", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="19.4" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="19.4" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M14.6 32 L33.4 32 M18.4 29.2 L18.4 34.8 M24 29.2 L24 34.8 M29.6 29.2 L29.6 34.8" fill="none" stroke="#5B3306" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="19.4" r="2.9"/>
    <circle class="ko" cx="31.6" cy="19.4" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M14.6 32.12 Q14.6 33.62 16.1 33.62 L31.9 33.62 Q33.4 33.62 33.4 32.12 L33.4 31.88 Q33.4 30.38 31.9 30.38 L16.1 30.38 Q14.6 30.38 14.6 31.88 Z"/>
    <path class="ko" d="M18.28 29.2 Q16.78 29.2 16.78 30.7 L16.78 33.3 Q16.78 34.8 18.28 34.8 L18.52 34.8 Q20.02 34.8 20.02 33.3 L20.02 30.7 Q20.02 29.2 18.52 29.2 Z"/>
    <path class="ko" d="M23.88 29.2 Q22.38 29.2 22.38 30.7 L22.38 33.3 Q22.38 34.8 23.88 34.8 L24.12 34.8 Q25.62 34.8 25.62 33.3 L25.62 30.7 Q25.62 29.2 24.12 29.2 Z"/>
    <path class="ko" d="M29.48 29.2 Q27.98 29.2 27.98 30.7 L27.98 33.3 Q27.98 34.8 29.48 34.8 L29.72 34.8 Q31.22 34.8 31.22 33.3 L31.22 30.7 Q31.22 29.2 29.72 29.2 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="19.4" r="2.46"/>
    <circle class="dot" cx="31.6" cy="19.4" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path d="M14.6 32 L33.4 32 M18.4 29.2 L18.4 34.8 M24 29.2 L24 34.8 M29.6 29.2 L29.6 34.8"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { head: null, eyes: null, mouth: null },
  motion: [
    { verb: "slide", part: "mouth", by: [2, 0], hold: 120, material: "zip" },
  ],
};
