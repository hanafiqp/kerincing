// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "oil-pump", label: "Oil pump", group: "Energy", story: "Nods all day", color: "#FF8A3D", accent: "#7C8DB5",
  body: "metal", size: 6,
  glass: { front: ["base", "beam", "rod"], back: [], top: ["weight"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M17.19 43.05 Q18.93 43.54 19.41 41.81 L23.73 26.38 Q24 25.42 24.27 26.38 L28.59 41.81 Q29.07 43.54 30.81 43.05 L31.19 42.95 Q32.93 42.46 32.44 40.73 L24.27 11.55 Q24 10.58 23.73 11.55 L15.56 40.73 Q15.07 42.46 16.81 42.95 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M17.19 43.05 Q18.93 43.54 19.41 41.81 L23.73 26.38 Q24 25.42 24.27 26.38 L28.59 41.81 Q29.07 43.54 30.81 43.05 L31.19 42.95 Q32.93 42.46 32.44 40.73 L24.27 11.55 Q24 10.58 23.73 11.55 L15.56 40.73 Q15.07 42.46 16.81 42.95 Z" fill="#7C8DB5"/>
    <path class="sh" d="M5 45.2 A2.2 2.2 0 0 1 5 40.8 L43 40.8 A2.2 2.2 0 0 1 43 45.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 45.2 A2.2 2.2 0 0 1 5 40.8 L43 40.8 A2.2 2.2 0 0 1 43 45.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="beam">
    <path class="sh" d="M9.34 14.41 A2.5 2.5 0 0 1 10.66 9.59 L39.66 17.59 A2.5 2.5 0 0 1 38.34 22.41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9.34 14.41 A2.5 2.5 0 0 1 10.66 9.59 L39.66 17.59 A2.5 2.5 0 0 1 38.34 22.41 Z" fill="#FF8A3D"/>
    <path class="sh" d="M4 6 C11 5 13 11 12 17 C11 21 7 22 4 21 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M4 6 C11 5 13 11 12 17 C11 21 7 22 4 21 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="rod">
    <path class="sh" d="M6.4 20 A1.6 1.6 0 0 1 9.6 20 L9.6 42 A1.6 1.6 0 0 1 6.4 42 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6.4 20 A1.6 1.6 0 0 1 9.6 20 L9.6 42 A1.6 1.6 0 0 1 6.4 42 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="weight">
    <path class="sh" d="M32.6 21 A5.4 5.4 0 1 0 43.4 21 A5.4 5.4 0 1 0 32.6 21 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M32.6 21 A5.4 5.4 0 1 0 43.4 21 A5.4 5.4 0 1 0 32.6 21 Z" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M17.19 43.05 Q18.93 43.54 19.41 41.81 L23.73 26.38 Q24 25.42 24.27 26.38 L28.59 41.81 Q29.07 43.54 30.81 43.05 L31.19 42.95 Q32.93 42.46 32.44 40.73 L24.27 11.55 Q24 10.58 23.73 11.55 L15.56 40.73 Q15.07 42.46 16.81 42.95 Z"/>
    <path d="M17.19 43.05 Q18.93 43.54 19.41 41.81 L23.73 26.38 Q24 25.42 24.27 26.38 L28.59 41.81 Q29.07 43.54 30.81 43.05 L31.19 42.95 Q32.93 42.46 32.44 40.73 L24.27 11.55 Q24 10.58 23.73 11.55 L15.56 40.73 Q15.07 42.46 16.81 42.95 Z"/>
    <path class="gap" d="M5 45.2 A2.2 2.2 0 0 1 5 40.8 L43 40.8 A2.2 2.2 0 0 1 43 45.2 Z"/>
    <path d="M5 45.2 A2.2 2.2 0 0 1 5 40.8 L43 40.8 A2.2 2.2 0 0 1 43 45.2 Z"/>
    </g>
    <g data-part="beam">
    <path class="gap" d="M9.34 14.41 A2.5 2.5 0 0 1 10.66 9.59 L39.66 17.59 A2.5 2.5 0 0 1 38.34 22.41 Z"/>
    <path d="M9.34 14.41 A2.5 2.5 0 0 1 10.66 9.59 L39.66 17.59 A2.5 2.5 0 0 1 38.34 22.41 Z"/>
    <path class="gap" d="M4 6 C11 5 13 11 12 17 C11 21 7 22 4 21 Z"/>
    <path d="M4 6 C11 5 13 11 12 17 C11 21 7 22 4 21 Z"/>
    </g>
    <g data-part="rod">
    <path class="gap" d="M6.4 20 A1.6 1.6 0 0 1 9.6 20 L9.6 42 A1.6 1.6 0 0 1 6.4 42 Z"/>
    <path d="M6.4 20 A1.6 1.6 0 0 1 9.6 20 L9.6 42 A1.6 1.6 0 0 1 6.4 42 Z"/>
    </g>
    <g data-part="weight">
    <path class="gap" d="M32.6 21 A5.4 5.4 0 1 0 43.4 21 A5.4 5.4 0 1 0 32.6 21 Z"/>
    <path d="M32.6 21 A5.4 5.4 0 1 0 43.4 21 A5.4 5.4 0 1 0 32.6 21 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M17.19 43.05 Q18.93 43.54 19.41 41.81 L23.73 26.38 Q24 25.42 24.27 26.38 L28.59 41.81 Q29.07 43.54 30.81 43.05 L31.19 42.95 Q32.93 42.46 32.44 40.73 L24.27 11.55 Q24 10.58 23.73 11.55 L15.56 40.73 Q15.07 42.46 16.81 42.95 Z"/>
    <path class="s ac" d="M5 45.2 A2.2 2.2 0 0 1 5 40.8 L43 40.8 A2.2 2.2 0 0 1 43 45.2 Z"/>
    </g>
    <g data-part="beam">
    <path class="s" d="M9.34 14.41 A2.5 2.5 0 0 1 10.66 9.59 L39.66 17.59 A2.5 2.5 0 0 1 38.34 22.41 Z"/>
    <path class="s" d="M4 6 C11 5 13 11 12 17 C11 21 7 22 4 21 Z"/>
    </g>
    <g data-part="rod">
    <path class="s ac" d="M6.4 20 A1.6 1.6 0 0 1 9.6 20 L9.6 42 A1.6 1.6 0 0 1 6.4 42 Z"/>
    </g>
    <g data-part="weight">
    <path class="s ac" d="M32.6 21 A5.4 5.4 0 1 0 43.4 21 A5.4 5.4 0 1 0 32.6 21 Z"/>
    </g>`,
  pen: { 0: "M17 43 L24 18 L31 43", 1: "M4.3 43 L43.7 43", 2: "M9.04 11.73 L39.96 20.27", 3: "M6.32 6.71 L8.08 13.11 L7.7 20.15", 4: "M8 19.9 L8 42.1" },
  parts: { base: null, beam: null, rod: null, weight: null },
  motion: [
    { verb: "ring", part: "beam", pivot: [24, 17], amp: 7, cycles: 2, tone: "none", sfx: "motor" },
    { verb: "ring", part: "weight", pivot: [24, 17], amp: 7, cycles: 2, tone: "none", sfx: "none" },
  ],
};
