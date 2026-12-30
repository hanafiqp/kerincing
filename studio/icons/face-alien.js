// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-alien", label: "Face alien", group: "Faces", story: "Blinks its huge eyes", color: "#6CCB5F",
  body: "creature", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#549b53" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#6CCB5F"/>
    </g>
    <g data-part="eyes">
    <path d="M9.6 17.4 C15.4 16.6 20.6 20.6 21.4 27 C14.6 27.4 9.8 23.8 9.6 17.4 Z" fill="#5B3306"/>
    <path d="M38.4 17.4 C32.6 16.6 27.4 20.6 26.6 27 C33.4 27.4 38.2 23.8 38.4 17.4 Z" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M20.6 35 L27.4 35" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M9.6 17.4 C15.4 16.6 20.6 20.6 21.4 27 C14.6 27.4 9.8 23.8 9.6 17.4 Z"/>
    <path class="ko" d="M38.4 17.4 C32.6 16.6 27.4 20.6 26.6 27 C33.4 27.4 38.2 23.8 38.4 17.4 Z"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M20.6 35.14 Q20.6 36.84 22.3 36.84 L25.7 36.84 Q27.4 36.84 27.4 35.14 L27.4 34.86 Q27.4 33.16 25.7 33.16 L22.3 33.16 Q20.6 33.16 20.6 34.86 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <path class="s lt" d="M9.6 17.4 C15.4 16.6 20.6 20.6 21.4 27 C14.6 27.4 9.8 23.8 9.6 17.4 Z"/>
    <path class="s lt" d="M38.4 17.4 C32.6 16.6 27.4 20.6 26.6 27 C33.4 27.4 38.2 23.8 38.4 17.4 Z"/>
    </g>
    <g data-part="mouth">
    <path d="M20.6 35 L27.4 35"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4], 1: "M20.7 25.71 L17.15 23.36 Q14.86 21.84 13.07 19.75 L11.29 17.67", 2: "M27.3 25.71 L30.85 23.36 Q33.14 21.84 34.93 19.75 L36.71 17.67" },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 8, cycles: 2, tone: "none", sfx: "reed" },
    { verb: "open", part: "eyes", hinge: [24, 19.4], mode: "fold", fold: 0.15, hold: 30, material: "soft", sfx: "none", delay: 140 },
  ],
};
