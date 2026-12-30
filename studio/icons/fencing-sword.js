// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fencing-sword", label: "Fencing sword", group: "Sports", story: "En garde", color: "#7C8DB5", accent: "#FFBE2E",
  body: "metal", size: 0.6,
  glass: { front: ["blade"], back: ["guard", "grip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="blade">
    <path class="sh" d="M37.69 7.99 Q38.42 7.31 39.13 8.02 L39.98 8.87 Q40.69 9.58 40.01 10.31 L22.27 29.35 Q21.6 30.08 20.89 29.37 L18.63 27.11 Q17.92 26.4 18.65 25.73 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M37.69 7.99 Q38.42 7.31 39.13 8.02 L39.98 8.87 Q40.69 9.58 40.01 10.31 L22.27 29.35 Q21.6 30.08 20.89 29.37 L18.63 27.11 Q17.92 26.4 18.65 25.73 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="guard">
    <path class="sh" d="M9.15 23.29 A11 8 45 0 1 24.71 38.85 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9.15 23.29 A11 8 45 0 1 24.71 38.85 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="grip">
    <path class="sh" d="M17.21 29.94 L18.06 30.79 A2.4 2.4 45 0 1 18.06 34.18 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.82 29.94 A2.4 2.4 45 0 1 17.21 29.94 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17.21 29.94 L18.06 30.79 A2.4 2.4 45 0 1 18.06 34.18 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.82 29.94 A2.4 2.4 45 0 1 17.21 29.94 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="blade">
    <path class="gap" d="M37.69 7.99 Q38.42 7.31 39.13 8.02 L39.98 8.87 Q40.69 9.58 40.01 10.31 L22.27 29.35 Q21.6 30.08 20.89 29.37 L18.63 27.11 Q17.92 26.4 18.65 25.73 Z"/>
    <path d="M37.69 7.99 Q38.42 7.31 39.13 8.02 L39.98 8.87 Q40.69 9.58 40.01 10.31 L22.27 29.35 Q21.6 30.08 20.89 29.37 L18.63 27.11 Q17.92 26.4 18.65 25.73 Z"/>
    </g>
    <g data-part="guard">
    <path class="gap" d="M9.15 23.29 A11 8 45 0 1 24.71 38.85 Z"/>
    <path d="M9.15 23.29 A11 8 45 0 1 24.71 38.85 Z"/>
    </g>
    <g data-part="grip">
    <path class="gap" d="M17.21 29.94 L18.06 30.79 A2.4 2.4 45 0 1 18.06 34.18 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.82 29.94 A2.4 2.4 45 0 1 17.21 29.94 Z"/>
    <path d="M17.21 29.94 L18.06 30.79 A2.4 2.4 45 0 1 18.06 34.18 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.82 29.94 A2.4 2.4 45 0 1 17.21 29.94 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="blade">
    <path class="s" d="M37.69 7.99 Q38.42 7.31 39.13 8.02 L39.98 8.87 Q40.69 9.58 40.01 10.31 L22.27 29.35 Q21.6 30.08 20.89 29.37 L18.63 27.11 Q17.92 26.4 18.65 25.73 Z"/>
    </g>
    <g data-part="guard">
    <path class="s ac" d="M9.15 23.29 A11 8 45 0 1 24.71 38.85 Z"/>
    </g>
    <g data-part="grip">
    <path class="s ac" d="M17.21 29.94 L18.06 30.79 A2.4 2.4 45 0 1 18.06 34.18 L12.26 39.98 A2.4 2.4 45 0 1 8.87 39.98 L8.02 39.13 A2.4 2.4 45 0 1 8.02 35.74 L13.82 29.94 A2.4 2.4 45 0 1 17.21 29.94 Z"/>
    </g>
    </g>`,
  pen: { 0: "M38.63 9.36 L20.68 27.32", 1: [22.4, 5.6], 2: "M16.72 31.28 L9.36 38.64" },
  parts: { all: null, blade: "all", guard: "all", grip: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [8, 40], amp: 12, cycles: 1, tone: "none", sfx: "clink" },
  ],
};
