// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "handkerchief", label: "Handkerchief", group: "Jewelry & extras", story: "Folded to a point", color: "#FF5263", accent: "#FF5C93",
  body: "cloth", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cloth">
    <path class="sh" d="M24 3 L44 23 L24 43 L4 23 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 3 L44 23 L24 43 L4 23 Z" fill="#FF5263"/>
    <path d="M24 9 L38 23 L24 37 L10 23 L24 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 29 C20.94 26.84 17.7 24.32 17.7 21.44 C17.7 17.66 22.38 16.94 24 20.36 C25.62 16.94 30.3 17.66 30.3 21.44 C30.3 24.32 27.06 26.84 24 29 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cloth">
    <path class="gap" d="M24 3 L44 23 L24 43 L4 23 Z"/>
    <path d="M24 3 L44 23 L24 43 L4 23 Z"/>
    <path class="ko" d="M17.7 16.7 Q24 10.4 30.3 16.7 L30.3 16.7 Q36.6 23 30.3 29.3 L30.3 29.3 Q24 35.6 17.7 29.3 L17.7 29.3 Q11.4 23 17.7 16.7 Z M14.96 16.64 Q8.6 23 14.96 29.36 L17.64 32.04 Q24 38.4 30.36 32.04 L33.04 29.36 Q39.4 23 33.04 16.64 L30.36 13.96 Q24 7.6 17.64 13.96 Z"/>
    <path class="ko" d="M24 29 C20.94 26.84 17.7 24.32 17.7 21.44 C17.7 17.66 22.38 16.94 24 20.36 C25.62 16.94 30.3 17.66 30.3 21.44 C30.3 24.32 27.06 26.84 24 29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cloth">
    <path class="s" d="M24 3 L44 23 L24 43 L4 23 Z"/>
    <path d="M24 9 L38 23 L24 37 L10 23 L24 9"/>
    <path class="s lt" d="M24 29 C20.94 26.84 17.7 24.32 17.7 21.44 C17.7 17.66 22.38 16.94 24 20.36 C25.62 16.94 30.3 17.66 30.3 21.44 C30.3 24.32 27.06 26.84 24 29 Z"/>
    </g>
    </g>`,
  pen: { 0: [12.8, 7.4] },
  parts: { all: null, cloth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 8, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
