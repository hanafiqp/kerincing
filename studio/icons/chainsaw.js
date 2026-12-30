// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chainsaw", label: "Chainsaw", group: "Tools", story: "Roars into life", color: "#FF8A3D", accent: "#A3B1CC",
  body: "metal", size: 3,
  glass: { front: ["body"], back: ["bar", "grip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bar">
    <path class="sh" d="M27 19 H40 A5 5 0 0 1 45 24 V24 A5 5 0 0 1 40 29 H27 A5 5 0 0 1 22 24 V24 A5 5 0 0 1 27 19 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M27 19 H40 A5 5 0 0 1 45 24 V24 A5 5 0 0 1 40 29 H27 A5 5 0 0 1 22 24 V24 A5 5 0 0 1 27 19 Z" fill="#A3B1CC"/>
    <path d="M27 24 L38 24" fill="none" stroke="#7d88a3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M7 14 H24 A3 3 0 0 1 27 17 V34 A3 3 0 0 1 24 37 H7 A3.6 3.6 0 0 1 3.4 33.4 V17.6 A3.6 3.6 0 0 1 7 14 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 14 H24 A3 3 0 0 1 27 17 V34 A3 3 0 0 1 24 37 H7 A3.6 3.6 0 0 1 3.4 33.4 V17.6 A3.6 3.6 0 0 1 7 14 Z" fill="#FF8A3D"/>
    <circle cx="13" cy="25.4" r="3.4" fill="#fff"/>
    </g>
    <g data-part="grip">
    <path class="sh" d="M10.25 14.74 Q11.22 15 11.48 14.03 L12.13 11.62 Q12.76 9.3 15.16 9.3 L15.84 9.3 Q18.24 9.3 18.87 11.62 L19.52 14.03 Q19.78 15 20.75 14.74 L23.25 14.06 Q24.22 13.8 23.96 12.83 L22.39 7.02 Q21.76 4.7 19.36 4.7 L11.64 4.7 Q9.24 4.7 8.61 7.02 L7.04 12.83 Q6.78 13.8 7.75 14.06 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M10.25 14.74 Q11.22 15 11.48 14.03 L12.13 11.62 Q12.76 9.3 15.16 9.3 L15.84 9.3 Q18.24 9.3 18.87 11.62 L19.52 14.03 Q19.78 15 20.75 14.74 L23.25 14.06 Q24.22 13.8 23.96 12.83 L22.39 7.02 Q21.76 4.7 19.36 4.7 L11.64 4.7 Q9.24 4.7 8.61 7.02 L7.04 12.83 Q6.78 13.8 7.75 14.06 Z" fill="#A3B1CC"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bar">
    <path class="gap" d="M27 19 H40 A5 5 0 0 1 45 24 V24 A5 5 0 0 1 40 29 H27 A5 5 0 0 1 22 24 V24 A5 5 0 0 1 27 19 Z"/>
    <path d="M27 19 H40 A5 5 0 0 1 45 24 V24 A5 5 0 0 1 40 29 H27 A5 5 0 0 1 22 24 V24 A5 5 0 0 1 27 19 Z"/>
    <path class="ko" d="M27 24.1 Q27 25.4 28.3 25.4 L36.7 25.4 Q38 25.4 38 24.1 L38 23.9 Q38 22.6 36.7 22.6 L28.3 22.6 Q27 22.6 27 23.9 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M7 14 H24 A3 3 0 0 1 27 17 V34 A3 3 0 0 1 24 37 H7 A3.6 3.6 0 0 1 3.4 33.4 V17.6 A3.6 3.6 0 0 1 7 14 Z"/>
    <path d="M7 14 H24 A3 3 0 0 1 27 17 V34 A3 3 0 0 1 24 37 H7 A3.6 3.6 0 0 1 3.4 33.4 V17.6 A3.6 3.6 0 0 1 7 14 Z"/>
    <circle class="ko" cx="13" cy="25.4" r="3.4"/>
    </g>
    <g data-part="grip">
    <path class="gap" d="M10.25 14.74 Q11.22 15 11.48 14.03 L12.13 11.62 Q12.76 9.3 15.16 9.3 L15.84 9.3 Q18.24 9.3 18.87 11.62 L19.52 14.03 Q19.78 15 20.75 14.74 L23.25 14.06 Q24.22 13.8 23.96 12.83 L22.39 7.02 Q21.76 4.7 19.36 4.7 L11.64 4.7 Q9.24 4.7 8.61 7.02 L7.04 12.83 Q6.78 13.8 7.75 14.06 Z"/>
    <path d="M10.25 14.74 Q11.22 15 11.48 14.03 L12.13 11.62 Q12.76 9.3 15.16 9.3 L15.84 9.3 Q18.24 9.3 18.87 11.62 L19.52 14.03 Q19.78 15 20.75 14.74 L23.25 14.06 Q24.22 13.8 23.96 12.83 L22.39 7.02 Q21.76 4.7 19.36 4.7 L11.64 4.7 Q9.24 4.7 8.61 7.02 L7.04 12.83 Q6.78 13.8 7.75 14.06 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bar">
    <path class="s ac" d="M27 19 H40 A5 5 0 0 1 45 24 V24 A5 5 0 0 1 40 29 H27 A5 5 0 0 1 22 24 V24 A5 5 0 0 1 27 19 Z"/>
    <path d="M27 24 L38 24"/>
    </g>
    <g data-part="body">
    <path class="s" d="M7 14 H24 A3 3 0 0 1 27 17 V34 A3 3 0 0 1 24 37 H7 A3.6 3.6 0 0 1 3.4 33.4 V17.6 A3.6 3.6 0 0 1 7 14 Z"/>
    <circle class="dot" cx="13" cy="25.4" r="2.89"/>
    </g>
    <g data-part="grip">
    <path class="s ac" d="M10.25 14.74 Q11.22 15 11.48 14.03 L12.13 11.62 Q12.76 9.3 15.16 9.3 L15.84 9.3 Q18.24 9.3 18.87 11.62 L19.52 14.03 Q19.78 15 20.75 14.74 L23.25 14.06 Q24.22 13.8 23.96 12.83 L22.39 7.02 Q21.76 4.7 19.36 4.7 L11.64 4.7 Q9.24 4.7 8.61 7.02 L7.04 12.83 Q6.78 13.8 7.75 14.06 Z"/>
    </g>
    </g>`,
  pen: { 0: [6.8, 6.2], 2: [45.2, 6.4], 4: "M9 14.4 L10.11 10.28 Q11 7 14.4 7 L16.6 7 Q20 7 20.89 10.28 L22 14.4" },
  parts: { all: null, bar: "all", body: "all", grip: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [14, 26], style: "rattle", amp: 3, cycles: 6, tone: "none", sfx: "motor" },
  ],
};
