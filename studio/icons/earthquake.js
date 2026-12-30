// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "earthquake", label: "Earthquake", group: "Weather", story: "The house shakes, the ground cracks", color: "#FF8A3D", accent: "#8A5A44",
  body: "stone", size: 3.4,
  glass: { front: ["house"], back: ["ground"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="house">
    <path class="sh" d="M22.46 5.27 Q24 4 25.54 5.27 L39.92 17.11 Q41 18 39.78 18.68 L37.75 19.81 Q37.4 20 37.4 20.4 L37.4 29.6 Q37.4 31 36 31 L12 31 Q10.6 31 10.6 29.6 L10.6 20.4 Q10.6 20 10.25 19.81 L8.22 18.68 Q7 18 8.08 17.11 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.46 5.27 Q24 4 25.54 5.27 L39.92 17.11 Q41 18 39.78 18.68 L37.75 19.81 Q37.4 20 37.4 20.4 L37.4 29.6 Q37.4 31 36 31 L12 31 Q10.6 31 10.6 29.6 L10.6 20.4 Q10.6 20 10.25 19.81 L8.22 18.68 Q7 18 8.08 17.11 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="ground">
    <path class="sh" d="M4.6 36 H18 L22 40.6 L26 35.4 L30 41 L32.6 36 H43.4 A2 2 0 0 1 45.4 38 V42 A2 2 0 0 1 43.4 44 H4.6 A2 2 0 0 1 2.6 42 V38 A2 2 0 0 1 4.6 36 Z" fill="#6a483f" transform="translate(0 1.6)"/>
    <path d="M4.6 36 H18 L22 40.6 L26 35.4 L30 41 L32.6 36 H43.4 A2 2 0 0 1 45.4 38 V42 A2 2 0 0 1 43.4 44 H4.6 A2 2 0 0 1 2.6 42 V38 A2 2 0 0 1 4.6 36 Z" fill="#8A5A44"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="house">
    <path class="gap" d="M22.46 5.27 Q24 4 25.54 5.27 L39.92 17.11 Q41 18 39.78 18.68 L37.75 19.81 Q37.4 20 37.4 20.4 L37.4 29.6 Q37.4 31 36 31 L12 31 Q10.6 31 10.6 29.6 L10.6 20.4 Q10.6 20 10.25 19.81 L8.22 18.68 Q7 18 8.08 17.11 Z"/>
    <path d="M22.46 5.27 Q24 4 25.54 5.27 L39.92 17.11 Q41 18 39.78 18.68 L37.75 19.81 Q37.4 20 37.4 20.4 L37.4 29.6 Q37.4 31 36 31 L12 31 Q10.6 31 10.6 29.6 L10.6 20.4 Q10.6 20 10.25 19.81 L8.22 18.68 Q7 18 8.08 17.11 Z"/>
    </g>
    <g data-part="ground">
    <path class="gap" d="M4.6 36 H18 L22 40.6 L26 35.4 L30 41 L32.6 36 H43.4 A2 2 0 0 1 45.4 38 V42 A2 2 0 0 1 43.4 44 H4.6 A2 2 0 0 1 2.6 42 V38 A2 2 0 0 1 4.6 36 Z"/>
    <path d="M4.6 36 H18 L22 40.6 L26 35.4 L30 41 L32.6 36 H43.4 A2 2 0 0 1 45.4 38 V42 A2 2 0 0 1 43.4 44 H4.6 A2 2 0 0 1 2.6 42 V38 A2 2 0 0 1 4.6 36 Z"/>
    </g>`,
  line: `
    <g data-part="house">
    <path class="s" d="M22.46 5.27 Q24 4 25.54 5.27 L39.92 17.11 Q41 18 39.78 18.68 L37.75 19.81 Q37.4 20 37.4 20.4 L37.4 29.6 Q37.4 31 36 31 L12 31 Q10.6 31 10.6 29.6 L10.6 20.4 Q10.6 20 10.25 19.81 L8.22 18.68 Q7 18 8.08 17.11 Z"/>
    </g>
    <g data-part="ground">
    <path class="s ac" d="M4.6 36 H18 L22 40.6 L26 35.4 L30 41 L32.6 36 H43.4 A2 2 0 0 1 45.4 38 V42 A2 2 0 0 1 43.4 44 H4.6 A2 2 0 0 1 2.6 42 V38 A2 2 0 0 1 4.6 36 Z"/>
    </g>`,
  pen: { 0: [11, 6.9], 1: "M44.1 40 L33.85 40 L16.84 40 L3.9 40" },
  parts: { house: null, ground: null },
  motion: [
    { verb: "ring", part: "house", pivot: [24, 31], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "crack" },
    { verb: "ring", part: "ground", pivot: [24, 40], style: "rattle", amp: 1.6, cycles: 3, tone: "none", sfx: "none" },
  ],
};
