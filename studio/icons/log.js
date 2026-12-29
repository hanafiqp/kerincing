// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "log", label: "Log", group: "Plants", story: "Rolls downhill", color: "#A56B43", accent: "#E9C08A",
  body: "wood", size: 3,
  glass: { front: ["log"], back: ["end"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="log">
    <path class="sh" d="M17 11 H40 A5 5 0 0 1 45 16 V32 A5 5 0 0 1 40 37 H17 A5 5 0 0 1 12 32 V16 A5 5 0 0 1 17 11 Z" fill="#7e543e" transform="translate(0 1.6)"/>
    <path d="M17 11 H40 A5 5 0 0 1 45 16 V32 A5 5 0 0 1 40 37 H17 A5 5 0 0 1 12 32 V16 A5 5 0 0 1 17 11 Z" fill="#A56B43"/>
    <path d="M25 18 L36 18 M29 29.6 L39 29.6" fill="none" stroke="#7e543e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="end">
    <path class="sh" d="M13 11 C19 11 23 17 23 24 C23 31 19 37 13 37 C7 37 3 31 3 24 C3 17 7 11 13 11 Z" fill="#b19373" transform="translate(0 1.6)"/>
    <path d="M13 11 C19 11 23 17 23 24 C23 31 19 37 13 37 C7 37 3 31 3 24 C3 17 7 11 13 11 Z" fill="#E9C08A"/>
    <path d="M13 18 L14.91 18.59 L16.44 20.26 L17.29 22.66 L17.29 25.34 L16.44 27.74 L14.91 29.41 L13 30 L11.09 29.41 L9.56 27.74 L8.71 25.34 L8.71 22.66 L9.56 20.26 L11.09 18.59 L13 18" fill="none" stroke="#b19373" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="log">
    <path class="gap" d="M17 11 H40 A5 5 0 0 1 45 16 V32 A5 5 0 0 1 40 37 H17 A5 5 0 0 1 12 32 V16 A5 5 0 0 1 17 11 Z"/>
    <path d="M17 11 H40 A5 5 0 0 1 45 16 V32 A5 5 0 0 1 40 37 H17 A5 5 0 0 1 12 32 V16 A5 5 0 0 1 17 11 Z"/>
    <path class="ko" d="M25 18.1 Q25 19.4 26.3 19.4 L34.7 19.4 Q36 19.4 36 18.1 L36 17.9 Q36 16.6 34.7 16.6 L26.3 16.6 Q25 16.6 25 17.9 Z"/>
    <path class="ko" d="M29 29.7 Q29 31 30.3 31 L37.7 31 Q39 31 39 29.7 L39 29.5 Q39 28.2 37.7 28.2 L30.3 28.2 Q29 28.2 29 29.5 Z"/>
    </g>
    <g data-part="end">
    <path class="gap" d="M13 11 C19 11 23 17 23 24 C23 31 19 37 13 37 C7 37 3 31 3 24 C3 17 7 11 13 11 Z"/>
    <path d="M13 11 C19 11 23 17 23 24 C23 31 19 37 13 37 C7 37 3 31 3 24 C3 17 7 11 13 11 Z"/>
    <path class="ko" d="M12.43 19.59 Q13 19.4 13.57 19.59 L13.57 19.59 Q14.14 19.77 14.54 20.21 L14.68 20.37 Q15.23 20.97 15.5 21.73 L15.57 21.93 Q15.9 22.9 15.9 23.92 L15.9 24.08 Q15.9 25.1 15.57 26.07 L15.5 26.27 Q15.23 27.03 14.68 27.63 L14.54 27.79 Q14.14 28.23 13.57 28.41 L13.57 28.41 Q13 28.6 12.43 28.41 L12.43 28.41 Q11.86 28.23 11.46 27.79 L11.32 27.63 Q10.77 27.03 10.5 26.27 L10.43 26.07 Q10.1 25.1 10.1 24.08 L10.1 23.92 Q10.1 22.9 10.43 21.93 L10.5 21.73 Q10.77 20.97 11.32 20.37 L11.46 20.21 Q11.86 19.77 12.43 19.59 Z M11.66 17.01 Q10.32 17.42 9.37 18.45 L9.33 18.49 Q8.35 19.55 7.86 20.92 L7.84 20.99 Q7.33 22.43 7.33 23.96 L7.33 24.04 Q7.33 25.57 7.84 27.01 L7.86 27.08 Q8.35 28.45 9.33 29.51 L9.37 29.55 Q10.32 30.58 11.66 30.99 L11.66 30.99 Q13 31.4 14.34 30.99 L14.34 30.99 Q15.68 30.58 16.63 29.55 L16.67 29.51 Q17.65 28.45 18.14 27.08 L18.16 27.01 Q18.67 25.57 18.67 24.04 L18.67 23.96 Q18.67 22.43 18.16 20.99 L18.14 20.92 Q17.65 19.55 16.67 18.49 L16.63 18.45 Q15.68 17.42 14.34 17.01 L14.34 17.01 Q13 16.6 11.66 17.01 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="log">
    <path class="s" d="M17 11 H40 A5 5 0 0 1 45 16 V32 A5 5 0 0 1 40 37 H17 A5 5 0 0 1 12 32 V16 A5 5 0 0 1 17 11 Z"/>
    <path d="M25 18 L36 18 M29 29.6 L39 29.6"/>
    </g>
    <g data-part="end">
    <path class="s ac" d="M13 11 C19 11 23 17 23 24 C23 31 19 37 13 37 C7 37 3 31 3 24 C3 17 7 11 13 11 Z"/>
    <path d="M13 18 L14.91 18.59 L16.44 20.26 L17.29 22.66 L17.29 25.34 L16.44 27.74 L14.91 29.41 L13 30 L11.09 29.41 L9.56 27.74 L8.71 25.34 L8.71 22.66 L9.56 20.26 L11.09 18.59 L13 18"/>
    </g>
    </g>`,
  parts: { all: null, log: "all", end: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 37], amp: 6, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
