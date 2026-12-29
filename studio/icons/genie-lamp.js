// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "genie-lamp", label: "Genie lamp", group: "Tales & fantasy", story: "Three wishes", color: "#FFBE2E", accent: "#8B5CF6",
  body: "metal", size: 0.8,
  glass: { front: ["lamp"], back: ["smoke"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="smoke">
    <path class="sh" d="M9.41 15.76 Q10.89 14.87 10 13.39 L10 13.39 Q9.11 11.91 10.65 11.13 L12.51 10.21 Q15.19 8.86 13.55 6.35 L11.94 3.87 Q10.84 2.2 9.17 3.29 L8.42 3.78 Q7.16 4.6 7.98 5.87 L7.98 5.87 Q8.81 7.14 7.46 7.81 L5.57 8.75 Q2.89 10.09 4.43 12.67 L6.08 15.42 Q7.11 17.13 8.83 16.1 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9.41 15.76 Q10.89 14.87 10 13.39 L10 13.39 Q9.11 11.91 10.65 11.13 L12.51 10.21 Q15.19 8.86 13.55 6.35 L11.94 3.87 Q10.84 2.2 9.17 3.29 L8.42 3.78 Q7.16 4.6 7.98 5.87 L7.98 5.87 Q8.81 7.14 7.46 7.81 L5.57 8.75 Q2.89 10.09 4.43 12.67 L6.08 15.42 Q7.11 17.13 8.83 16.1 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="lamp">
    <path class="sh" d="M3 20 L13 24 C15 20 19 18 22 18 V14 H28 V18 C33 18 37 21 38 25 L44 21 L41 32 C37 37 32 38 30 38 L34 44.4 H16 L20 38 C12 37 8 30 3 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 20 L13 24 C15 20 19 18 22 18 V14 H28 V18 C33 18 37 21 38 25 L44 21 L41 32 C37 37 32 38 30 38 L34 44.4 H16 L20 38 C12 37 8 30 3 20 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="smoke">
    <path class="gap" d="M9.41 15.76 Q10.89 14.87 10 13.39 L10 13.39 Q9.11 11.91 10.65 11.13 L12.51 10.21 Q15.19 8.86 13.55 6.35 L11.94 3.87 Q10.84 2.2 9.17 3.29 L8.42 3.78 Q7.16 4.6 7.98 5.87 L7.98 5.87 Q8.81 7.14 7.46 7.81 L5.57 8.75 Q2.89 10.09 4.43 12.67 L6.08 15.42 Q7.11 17.13 8.83 16.1 Z"/>
    <path d="M9.41 15.76 Q10.89 14.87 10 13.39 L10 13.39 Q9.11 11.91 10.65 11.13 L12.51 10.21 Q15.19 8.86 13.55 6.35 L11.94 3.87 Q10.84 2.2 9.17 3.29 L8.42 3.78 Q7.16 4.6 7.98 5.87 L7.98 5.87 Q8.81 7.14 7.46 7.81 L5.57 8.75 Q2.89 10.09 4.43 12.67 L6.08 15.42 Q7.11 17.13 8.83 16.1 Z"/>
    </g>
    <g data-part="lamp">
    <path class="gap" d="M3 20 L13 24 C15 20 19 18 22 18 V14 H28 V18 C33 18 37 21 38 25 L44 21 L41 32 C37 37 32 38 30 38 L34 44.4 H16 L20 38 C12 37 8 30 3 20 Z"/>
    <path d="M3 20 L13 24 C15 20 19 18 22 18 V14 H28 V18 C33 18 37 21 38 25 L44 21 L41 32 C37 37 32 38 30 38 L34 44.4 H16 L20 38 C12 37 8 30 3 20 Z"/>
    </g>`,
  line: `
    <g data-part="smoke">
    <path class="s ac" d="M9.41 15.76 Q10.89 14.87 10 13.39 L10 13.39 Q9.11 11.91 10.65 11.13 L12.51 10.21 Q15.19 8.86 13.55 6.35 L11.94 3.87 Q10.84 2.2 9.17 3.29 L8.42 3.78 Q7.16 4.6 7.98 5.87 L7.98 5.87 Q8.81 7.14 7.46 7.81 L5.57 8.75 Q2.89 10.09 4.43 12.67 L6.08 15.42 Q7.11 17.13 8.83 16.1 Z"/>
    </g>
    <g data-part="lamp">
    <path class="s" d="M3 20 L13 24 C15 20 19 18 22 18 V14 H28 V18 C33 18 37 21 38 25 L44 21 L41 32 C37 37 32 38 30 38 L34 44.4 H16 L20 38 C12 37 8 30 3 20 Z"/>
    </g>`,
  parts: { smoke: null, lamp: null },
  motion: [
    { verb: "ring", part: "lamp", pivot: [25, 44], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "jingle" },
    { verb: "slide", part: "smoke", by: [0, -3], hold: 200, sfx: "none" },
  ],
};
