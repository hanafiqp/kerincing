// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "triangle-instrument", label: "Triangle instrument", group: "Music", story: "Ting", color: "#7C8DB5", accent: "#FF5263",
  body: "metal", size: 0.2,
  glass: { front: ["triangle"], back: ["beater"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="triangle">
    <path class="sh" d="M31 39.9 Q31 37.3 28.4 37.3 L14.51 37.3 Q10.51 37.3 12.4 33.77 L20.78 18.13 Q22.66 14.6 24.63 18.08 L35.37 37.07 Q36.65 39.33 38.91 38.05 L39.09 37.95 Q41.35 36.67 40.07 34.41 L24.5 6.88 Q22.54 3.4 20.65 6.93 L3.38 39.17 Q1.49 42.7 5.49 42.7 L28.4 42.7 Q31 42.7 31 40.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M31 39.9 Q31 37.3 28.4 37.3 L14.51 37.3 Q10.51 37.3 12.4 33.77 L20.78 18.13 Q22.66 14.6 24.63 18.08 L35.37 37.07 Q36.65 39.33 38.91 38.05 L39.09 37.95 Q41.35 36.67 40.07 34.41 L24.5 6.88 Q22.54 3.4 20.65 6.93 L3.38 39.17 Q1.49 42.7 5.49 42.7 L28.4 42.7 Q31 42.7 31 40.1 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="beater">
    <path class="sh" d="M42.6 11.3 A2.2 2.2 0 0 1 45.4 14.7 L28.4 28.7 A2.2 2.2 0 0 1 25.6 25.3 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M42.6 11.3 A2.2 2.2 0 0 1 45.4 14.7 L28.4 28.7 A2.2 2.2 0 0 1 25.6 25.3 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="triangle">
    <path class="gap" d="M31 39.9 Q31 37.3 28.4 37.3 L14.51 37.3 Q10.51 37.3 12.4 33.77 L20.78 18.13 Q22.66 14.6 24.63 18.08 L35.37 37.07 Q36.65 39.33 38.91 38.05 L39.09 37.95 Q41.35 36.67 40.07 34.41 L24.5 6.88 Q22.54 3.4 20.65 6.93 L3.38 39.17 Q1.49 42.7 5.49 42.7 L28.4 42.7 Q31 42.7 31 40.1 Z"/>
    <path d="M31 39.9 Q31 37.3 28.4 37.3 L14.51 37.3 Q10.51 37.3 12.4 33.77 L20.78 18.13 Q22.66 14.6 24.63 18.08 L35.37 37.07 Q36.65 39.33 38.91 38.05 L39.09 37.95 Q41.35 36.67 40.07 34.41 L24.5 6.88 Q22.54 3.4 20.65 6.93 L3.38 39.17 Q1.49 42.7 5.49 42.7 L28.4 42.7 Q31 42.7 31 40.1 Z"/>
    </g>
    <g data-part="beater">
    <path class="gap" d="M42.6 11.3 A2.2 2.2 0 0 1 45.4 14.7 L28.4 28.7 A2.2 2.2 0 0 1 25.6 25.3 Z"/>
    <path d="M42.6 11.3 A2.2 2.2 0 0 1 45.4 14.7 L28.4 28.7 A2.2 2.2 0 0 1 25.6 25.3 Z"/>
    </g>`,
  line: `
    <g data-part="triangle">
    <path class="s" d="M31 39.9 Q31 37.3 28.4 37.3 L14.51 37.3 Q10.51 37.3 12.4 33.77 L20.78 18.13 Q22.66 14.6 24.63 18.08 L35.37 37.07 Q36.65 39.33 38.91 38.05 L39.09 37.95 Q41.35 36.67 40.07 34.41 L24.5 6.88 Q22.54 3.4 20.65 6.93 L3.38 39.17 Q1.49 42.7 5.49 42.7 L28.4 42.7 Q31 42.7 31 40.1 Z"/>
    </g>
    <g data-part="beater">
    <path class="s ac" d="M42.6 11.3 A2.2 2.2 0 0 1 45.4 14.7 L28.4 28.7 A2.2 2.2 0 0 1 25.6 25.3 Z"/>
    </g>`,
  pen: { 0: "M31 40 L11 40 Q6 40 8.36 35.59 L20.24 13.41 Q22.6 9 25.06 13.35 L39 38", 1: "M44.54 12.56 L26.46 27.44" },
  parts: { triangle: null, beater: null },
  motion: [
    { verb: "ring", part: "triangle", pivot: [22, 9], amp: 9, cycles: 2, tone: "none", sfx: "jingle" },
    { verb: "ring", part: "beater", pivot: [44, 13], amp: 14, cycles: 1, tone: "none", sfx: "none" },
  ],
};
