// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "guitar-pick", label: "Guitar pick", group: "Play & wonders", story: "One quick strum", color: "#FF8A3D", accent: "#FFBE2E",
  body: "plastic", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pick">
    <path class="sh" d="M24 45 C17 40 4 22 5 13 C6 5 15 4 24 4 C33 4 42 5 43 13 C44 22 31 40 24 45 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 45 C17 40 4 22 5 13 C6 5 15 4 24 4 C33 4 42 5 43 13 C44 22 31 40 24 45 Z" fill="#FF8A3D"/>
    <path d="M17 14 L31 14 M19 21 L29 21" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pick">
    <path class="gap" d="M24 45 C17 40 4 22 5 13 C6 5 15 4 24 4 C33 4 42 5 43 13 C44 22 31 40 24 45 Z"/>
    <path d="M24 45 C17 40 4 22 5 13 C6 5 15 4 24 4 C33 4 42 5 43 13 C44 22 31 40 24 45 Z"/>
    <path class="ko" d="M17 14.14 Q17 15.84 18.7 15.84 L29.3 15.84 Q31 15.84 31 14.14 L31 13.86 Q31 12.16 29.3 12.16 L18.7 12.16 Q17 12.16 17 13.86 Z"/>
    <path class="ko" d="M19 21.14 Q19 22.84 20.7 22.84 L27.3 22.84 Q29 22.84 29 21.14 L29 20.86 Q29 19.16 27.3 19.16 L20.7 19.16 Q19 19.16 19 20.86 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pick">
    <path class="s" d="M24 45 C17 40 4 22 5 13 C6 5 15 4 24 4 C33 4 42 5 43 13 C44 22 31 40 24 45 Z"/>
    <path d="M17 14 L31 14 M19 21 L29 21"/>
    </g>
    </g>`,
  pen: { 0: [87.2, 7.4] },
  parts: { all: null, pick: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 9, cycles: 2, tone: "none", sfx: "strum" },
  ],
};
