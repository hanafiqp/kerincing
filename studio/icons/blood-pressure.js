// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blood-pressure", label: "Blood pressure", group: "Medicine", story: "Pumps and hisses", color: "#4A90FF", accent: "#7C8DB5",
  body: "rubber", size: 0.5,
  glass: { front: ["gauge"], back: ["tube", "bulb"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tube">
    <path class="sh" d="M19.8 28 Q18 28 18 29.8 L18 34.35 Q18 39.35 22.64 41.21 L25.74 42.45 Q30.38 44.31 34.18 41.05 L36.93 38.69 Q38.3 37.52 37.13 36.15 L36.87 35.85 Q35.7 34.48 34.33 35.65 L32.66 37.09 Q29.62 39.69 25.9 38.21 L25.81 38.17 Q22 36.65 22 32.54 L22 29.8 Q22 28 20.2 28 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M19.8 28 Q18 28 18 29.8 L18 34.35 Q18 39.35 22.64 41.21 L25.74 42.45 Q30.38 44.31 34.18 41.05 L36.93 38.69 Q38.3 37.52 37.13 36.15 L36.87 35.85 Q35.7 34.48 34.33 35.65 L32.66 37.09 Q29.62 39.69 25.9 38.21 L25.81 38.17 Q22 36.65 22 32.54 L22 29.8 Q22 28 20.2 28 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="gauge">
    <path class="sh" d="M5.6 18 A14.4 14.4 0 1 0 34.4 18 A14.4 14.4 0 1 0 5.6 18 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M5.6 18 A14.4 14.4 0 1 0 34.4 18 A14.4 14.4 0 1 0 5.6 18 Z" fill="#4A90FF"/>
    <path d="M10.6 18 A9.4 9.4 0 1 0 29.4 18 A9.4 9.4 0 1 0 10.6 18 Z" fill="#d7e7ff"/>
    <path d="M20 18.4 L24.6 13.6" fill="none" stroke="#3b70c9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="bulb">
    <path class="sh" d="M37 20 C42 20 45 25 45 30 C45 35 42 38 37 38 C32 38 30 35 30 30 C30 25 32 20 37 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M37 20 C42 20 45 25 45 30 C45 35 42 38 37 38 C32 38 30 35 30 30 C30 25 32 20 37 20 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tube">
    <path class="gap" d="M19.8 28 Q18 28 18 29.8 L18 34.35 Q18 39.35 22.64 41.21 L25.74 42.45 Q30.38 44.31 34.18 41.05 L36.93 38.69 Q38.3 37.52 37.13 36.15 L36.87 35.85 Q35.7 34.48 34.33 35.65 L32.66 37.09 Q29.62 39.69 25.9 38.21 L25.81 38.17 Q22 36.65 22 32.54 L22 29.8 Q22 28 20.2 28 Z"/>
    <path d="M19.8 28 Q18 28 18 29.8 L18 34.35 Q18 39.35 22.64 41.21 L25.74 42.45 Q30.38 44.31 34.18 41.05 L36.93 38.69 Q38.3 37.52 37.13 36.15 L36.87 35.85 Q35.7 34.48 34.33 35.65 L32.66 37.09 Q29.62 39.69 25.9 38.21 L25.81 38.17 Q22 36.65 22 32.54 L22 29.8 Q22 28 20.2 28 Z"/>
    </g>
    <g data-part="gauge">
    <path class="gap" d="M5.6 18 A14.4 14.4 0 1 0 34.4 18 A14.4 14.4 0 1 0 5.6 18 Z"/>
    <path d="M5.6 18 A14.4 14.4 0 1 0 34.4 18 A14.4 14.4 0 1 0 5.6 18 Z"/>
    <path class="ko" d="M10.6 18 A9.4 9.4 0 1 0 29.4 18 A9.4 9.4 0 1 0 10.6 18 Z"/>
    <path class="ko" d="M20.08 18.47 Q21.01 19.37 21.91 18.43 L24.71 15.51 Q25.61 14.57 24.68 13.67 L24.52 13.53 Q23.59 12.63 22.69 13.57 L19.89 16.49 Q18.99 17.43 19.92 18.33 Z"/>
    </g>
    <g data-part="bulb">
    <path class="gap" d="M37 20 C42 20 45 25 45 30 C45 35 42 38 37 38 C32 38 30 35 30 30 C30 25 32 20 37 20 Z"/>
    <path d="M37 20 C42 20 45 25 45 30 C45 35 42 38 37 38 C32 38 30 35 30 30 C30 25 32 20 37 20 Z"/>
    </g>`,
  line: `
    <g data-part="tube">
    <path class="s ac" d="M19.8 28 Q18 28 18 29.8 L18 34.35 Q18 39.35 22.64 41.21 L25.74 42.45 Q30.38 44.31 34.18 41.05 L36.93 38.69 Q38.3 37.52 37.13 36.15 L36.87 35.85 Q35.7 34.48 34.33 35.65 L32.66 37.09 Q29.62 39.69 25.9 38.21 L25.81 38.17 Q22 36.65 22 32.54 L22 29.8 Q22 28 20.2 28 Z"/>
    </g>
    <g data-part="gauge">
    <path class="s" d="M5.6 18 A14.4 14.4 0 1 0 34.4 18 A14.4 14.4 0 1 0 5.6 18 Z"/>
    <path class="s lt" d="M10.6 18 A9.4 9.4 0 1 0 29.4 18 A9.4 9.4 0 1 0 10.6 18 Z"/>
    <path d="M20 18.4 L24.6 13.6"/>
    </g>
    <g data-part="bulb">
    <path class="s ac" d="M37 20 C42 20 45 25 45 30 C45 35 42 38 37 38 C32 38 30 35 30 30 C30 25 32 20 37 20 Z"/>
    </g>`,
  pen: { 0: "M20 28 L20 33 Q20 38 24.64 39.86 L25.72 40.29 Q30 42 33.5 39 L37 36", 1: [50.6, 6.5] },
  parts: { tube: null, gauge: null, bulb: null },
  motion: [
    { verb: "press", part: "bulb", depth: 2.6, sfx: "steam" },
    { verb: "ring", part: "gauge", pivot: [20, 18], amp: 7, cycles: 2, tone: "none", sfx: "none" },
  ],
};
