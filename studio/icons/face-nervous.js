// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-nervous", label: "Face nervous", group: "Faces", story: "Teeth chatter", color: "#FFC533",
  body: "creature", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="18" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="18" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M13.4 31 L17.6 34 L21.8 31 L26.2 34 L30.4 31 L34.6 34" fill="none" stroke="#5B3306" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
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
    <circle class="ko" cx="16.4" cy="18" r="2.9"/>
    <circle class="ko" cx="31.6" cy="18" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M13.33 31.1 Q12.46 32.32 13.68 33.19 L16.95 35.53 Q17.6 35.99 18.25 35.53 L21.17 33.44 Q21.82 32.98 22.48 33.43 L25.56 35.52 Q26.22 35.98 26.87 35.51 L29.75 33.46 Q30.4 32.99 31.05 33.46 L32.44 34.45 Q33.66 35.32 34.53 34.1 L34.67 33.9 Q35.54 32.68 34.32 31.81 L31.05 29.47 Q30.4 29.01 29.75 29.47 L26.83 31.56 Q26.18 32.02 25.52 31.57 L22.44 29.48 Q21.78 29.02 21.13 29.49 L18.25 31.54 Q17.6 32.01 16.95 31.54 L15.56 30.55 Q14.34 29.68 13.47 30.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="18" r="2.46"/>
    <circle class="dot" cx="31.6" cy="18" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path d="M13.4 31 L17.6 34 L21.8 31 L26.2 34 L30.4 31 L34.6 34"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 3.6, cycles: 3, tone: "none", sfx: "rattle" },
  ],
};
