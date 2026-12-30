// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-confused", label: "Face confused", group: "Faces", story: "Tilts and wonders", color: "#FFC533",
  body: "creature", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="19.4" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="19.4" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M16.6 34 L20.4 31 L24.6 33.2 L31.6 30.2" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <circle class="ko" cx="16.4" cy="19.4" r="2.9"/>
    <circle class="ko" cx="31.6" cy="19.4" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M16.68 34.11 Q17.74 35.44 19.07 34.39 L19.98 33.67 Q20.6 33.18 21.31 33.55 L23.81 34.86 Q24.52 35.23 25.26 34.92 L30.76 32.56 Q32.32 31.89 31.65 30.33 L31.55 30.07 Q30.88 28.51 29.31 29.18 L25.41 30.85 Q24.68 31.17 23.97 30.8 L20.91 29.19 Q20.2 28.82 19.57 29.32 L16.8 31.51 Q15.46 32.56 16.52 33.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="19.4" r="2.46"/>
    <circle class="dot" cx="31.6" cy="19.4" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path d="M16.6 34 L20.4 31 L24.6 33.2 L31.6 30.2"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], amp: 13, cycles: 1, tone: "none", sfx: "query" },
  ],
};
