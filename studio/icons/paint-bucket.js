// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paint-bucket", label: "Paint bucket", group: "Drawing tools", story: "Tips and pours paint", color: "#FF8F4A", accent: "#5B7CFF",
  body: "metal", size: 1,
  glass: { front: ["bucket"], back: ["pour"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pour">
    <path class="sh" d="M41 24 C44 29 46 31.4 46 35 A5 5 0 0 1 36 35 C36 31.4 38 29 41 24 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M41 24 C44 29 46 31.4 46 35 A5 5 0 0 1 36 35 C36 31.4 38 29 41 24 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="bucket">
    <path class="sh" d="M18.07 9.28 Q21 6 24.19 9.03 L38.83 22.93 Q41 25 38.82 27.06 L25.19 39.97 Q22 43 18.89 39.89 L7.11 28.11 Q4 25 6.93 21.72 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M18.07 9.28 Q21 6 24.19 9.03 L38.83 22.93 Q41 25 38.82 27.06 L25.19 39.97 Q22 43 18.89 39.89 L7.11 28.11 Q4 25 6.93 21.72 Z" fill="#FF8F4A"/>
    <path d="M8 25 L37 25" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="handle">
    <path d="M17 4.4 L25.4 15" fill="none" stroke="#4B5BD6" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pour">
    <path class="gap" d="M41 24 C44 29 46 31.4 46 35 A5 5 0 0 1 36 35 C36 31.4 38 29 41 24 Z"/>
    <path d="M41 24 C44 29 46 31.4 46 35 A5 5 0 0 1 36 35 C36 31.4 38 29 41 24 Z"/>
    </g>
    <g data-part="bucket">
    <path class="gap" d="M18.07 9.28 Q21 6 24.19 9.03 L38.83 22.93 Q41 25 38.82 27.06 L25.19 39.97 Q22 43 18.89 39.89 L7.11 28.11 Q4 25 6.93 21.72 Z"/>
    <path d="M18.07 9.28 Q21 6 24.19 9.03 L38.83 22.93 Q41 25 38.82 27.06 L25.19 39.97 Q22 43 18.89 39.89 L7.11 28.11 Q4 25 6.93 21.72 Z"/>
    <path class="ko" d="M8 25.1 Q8 26.4 9.3 26.4 L35.7 26.4 Q37 26.4 37 25.1 L37 24.9 Q37 23.6 35.7 23.6 L9.3 23.6 Q8 23.6 8 24.9 Z"/>
    </g>
    <g data-part="handle">
    <path class="ko" d="M16.89 4.48 Q15.56 5.54 16.62 6.87 L22.91 14.81 Q23.96 16.14 25.29 15.08 L25.51 14.92 Q26.84 13.86 25.78 12.53 L19.49 4.59 Q18.44 3.26 17.11 4.32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pour">
    <path class="s ac" d="M41 24 C44 29 46 31.4 46 35 A5 5 0 0 1 36 35 C36 31.4 38 29 41 24 Z"/>
    </g>
    <g data-part="bucket">
    <path class="s" d="M18.07 9.28 Q21 6 24.19 9.03 L38.83 22.93 Q41 25 38.82 27.06 L25.19 39.97 Q22 43 18.89 39.89 L7.11 28.11 Q4 25 6.93 21.72 Z"/>
    <path d="M8 25 L37 25"/>
    </g>
    <g data-part="handle">
    <path d="M17 4.4 L25.4 15"/>
    </g>
    </g>`,
  pen: { 1: [15.8, 6.9] },
  parts: { all: null, pour: "all", bucket: "all", handle: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [22, 26], amp: 9, cycles: 1, tone: "none", sfx: "water" },
    { verb: "slide", part: "pour", by: [0, 3], hold: 50, sfx: "none", delay: 160 },
  ],
};
