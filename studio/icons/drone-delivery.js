// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "drone-delivery", label: "Drone delivery", group: "Aircraft", story: "Your parcel is above you", color: "#8B5CF6", accent: "#FF8A3D",
  body: "plastic", size: 1,
  glass: { front: ["drone"], back: ["props", "cords", "parcel"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="props">
    <path class="sh" d="M3 9 A2 2 0 0 1 3 5 L17 5 A2 2 0 0 1 17 9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3 9 A2 2 0 0 1 3 5 L17 5 A2 2 0 0 1 17 9 Z" fill="#7C8DB5"/>
    <path class="sh" d="M31 9 A2 2 0 0 1 31 5 L45 5 A2 2 0 0 1 45 9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M31 9 A2 2 0 0 1 31 5 L45 5 A2 2 0 0 1 45 9 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="drone">
    <path class="sh" d="M9.8 8 Q7.8 8 7.8 10 L7.8 14.2 Q7.8 17.2 10.8 17.2 L37.2 17.2 Q40.2 17.2 40.2 14.2 L40.2 10 Q40.2 8 38.2 8 L37.8 8 Q35.8 8 35.8 10 L35.8 10.4 Q35.8 12.8 33.4 12.8 L14.6 12.8 Q12.2 12.8 12.2 10.4 L12.2 10 Q12.2 8 10.2 8 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9.8 8 Q7.8 8 7.8 10 L7.8 14.2 Q7.8 17.2 10.8 17.2 L37.2 17.2 Q40.2 17.2 40.2 14.2 L40.2 10 Q40.2 8 38.2 8 L37.8 8 Q35.8 8 35.8 10 L35.8 10.4 Q35.8 12.8 33.4 12.8 L14.6 12.8 Q12.2 12.8 12.2 10.4 L12.2 10 Q12.2 8 10.2 8 Z" fill="#8B5CF6"/>
    <path class="sh" d="M18 11 H30 A4 4 0 0 1 34 15 V17 A4 4 0 0 1 30 21 H18 A4 4 0 0 1 14 17 V15 A4 4 0 0 1 18 11 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M18 11 H30 A4 4 0 0 1 34 15 V17 A4 4 0 0 1 30 21 H18 A4 4 0 0 1 14 17 V15 A4 4 0 0 1 18 11 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="cords">
    <path class="sh" d="M16.58 19.53 A1.5 1.5 0 0 1 19.42 20.47 L16.42 29.47 A1.5 1.5 0 0 1 13.58 28.53 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.58 19.53 A1.5 1.5 0 0 1 19.42 20.47 L16.42 29.47 A1.5 1.5 0 0 1 13.58 28.53 Z" fill="#7C8DB5"/>
    <path class="sh" d="M28.58 20.47 A1.5 1.5 0 0 1 31.42 19.53 L34.42 28.53 A1.5 1.5 0 0 1 31.58 29.47 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M28.58 20.47 A1.5 1.5 0 0 1 31.42 19.53 L34.42 28.53 A1.5 1.5 0 0 1 31.58 29.47 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="parcel">
    <path class="sh" d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V41.6 A3.4 3.4 0 0 1 33.6 45 H14.4 A3.4 3.4 0 0 1 11 41.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V41.6 A3.4 3.4 0 0 1 33.6 45 H14.4 A3.4 3.4 0 0 1 11 41.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z" fill="#FF8A3D"/>
    <path d="M24 29 L24 35" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="props">
    <path class="gap" d="M3 9 A2 2 0 0 1 3 5 L17 5 A2 2 0 0 1 17 9 Z"/>
    <path d="M3 9 A2 2 0 0 1 3 5 L17 5 A2 2 0 0 1 17 9 Z"/>
    <path class="gap" d="M31 9 A2 2 0 0 1 31 5 L45 5 A2 2 0 0 1 45 9 Z"/>
    <path d="M31 9 A2 2 0 0 1 31 5 L45 5 A2 2 0 0 1 45 9 Z"/>
    </g>
    <g data-part="drone">
    <path class="gap" d="M9.8 8 Q7.8 8 7.8 10 L7.8 14.2 Q7.8 17.2 10.8 17.2 L37.2 17.2 Q40.2 17.2 40.2 14.2 L40.2 10 Q40.2 8 38.2 8 L37.8 8 Q35.8 8 35.8 10 L35.8 10.4 Q35.8 12.8 33.4 12.8 L14.6 12.8 Q12.2 12.8 12.2 10.4 L12.2 10 Q12.2 8 10.2 8 Z"/>
    <path d="M9.8 8 Q7.8 8 7.8 10 L7.8 14.2 Q7.8 17.2 10.8 17.2 L37.2 17.2 Q40.2 17.2 40.2 14.2 L40.2 10 Q40.2 8 38.2 8 L37.8 8 Q35.8 8 35.8 10 L35.8 10.4 Q35.8 12.8 33.4 12.8 L14.6 12.8 Q12.2 12.8 12.2 10.4 L12.2 10 Q12.2 8 10.2 8 Z"/>
    <path class="gap" d="M18 11 H30 A4 4 0 0 1 34 15 V17 A4 4 0 0 1 30 21 H18 A4 4 0 0 1 14 17 V15 A4 4 0 0 1 18 11 Z"/>
    <path d="M18 11 H30 A4 4 0 0 1 34 15 V17 A4 4 0 0 1 30 21 H18 A4 4 0 0 1 14 17 V15 A4 4 0 0 1 18 11 Z"/>
    </g>
    <g data-part="cords">
    <path class="gap" d="M16.58 19.53 A1.5 1.5 0 0 1 19.42 20.47 L16.42 29.47 A1.5 1.5 0 0 1 13.58 28.53 Z"/>
    <path d="M16.58 19.53 A1.5 1.5 0 0 1 19.42 20.47 L16.42 29.47 A1.5 1.5 0 0 1 13.58 28.53 Z"/>
    <path class="gap" d="M28.58 20.47 A1.5 1.5 0 0 1 31.42 19.53 L34.42 28.53 A1.5 1.5 0 0 1 31.58 29.47 Z"/>
    <path d="M28.58 20.47 A1.5 1.5 0 0 1 31.42 19.53 L34.42 28.53 A1.5 1.5 0 0 1 31.58 29.47 Z"/>
    </g>
    <g data-part="parcel">
    <path class="gap" d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V41.6 A3.4 3.4 0 0 1 33.6 45 H14.4 A3.4 3.4 0 0 1 11 41.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z"/>
    <path d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V41.6 A3.4 3.4 0 0 1 33.6 45 H14.4 A3.4 3.4 0 0 1 11 41.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z"/>
    <path class="ko" d="M23.87 29 Q22.27 29 22.27 30.6 L22.27 33.4 Q22.27 35 23.87 35 L24.13 35 Q25.73 35 25.73 33.4 L25.73 30.6 Q25.73 29 24.13 29 Z"/>
    </g>`,
  line: `
    <g data-part="props">
    <path class="s ac" d="M3 9 A2 2 0 0 1 3 5 L17 5 A2 2 0 0 1 17 9 Z"/>
    <path class="s ac" d="M31 9 A2 2 0 0 1 31 5 L45 5 A2 2 0 0 1 45 9 Z"/>
    </g>
    <g data-part="drone">
    <path class="s" d="M9.8 8 Q7.8 8 7.8 10 L7.8 14.2 Q7.8 17.2 10.8 17.2 L37.2 17.2 Q40.2 17.2 40.2 14.2 L40.2 10 Q40.2 8 38.2 8 L37.8 8 Q35.8 8 35.8 10 L35.8 10.4 Q35.8 12.8 33.4 12.8 L14.6 12.8 Q12.2 12.8 12.2 10.4 L12.2 10 Q12.2 8 10.2 8 Z"/>
    <path class="s" d="M18 11 H30 A4 4 0 0 1 34 15 V17 A4 4 0 0 1 30 21 H18 A4 4 0 0 1 14 17 V15 A4 4 0 0 1 18 11 Z"/>
    </g>
    <g data-part="cords">
    <path class="s ac" d="M16.58 19.53 A1.5 1.5 0 0 1 19.42 20.47 L16.42 29.47 A1.5 1.5 0 0 1 13.58 28.53 Z"/>
    <path class="s ac" d="M28.58 20.47 A1.5 1.5 0 0 1 31.42 19.53 L34.42 28.53 A1.5 1.5 0 0 1 31.58 29.47 Z"/>
    </g>
    <g data-part="parcel">
    <path class="s ac" d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V41.6 A3.4 3.4 0 0 1 33.6 45 H14.4 A3.4 3.4 0 0 1 11 41.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z"/>
    <path d="M24 29 L24 35"/>
    </g>`,
  pen: { 0: "M2.5 7 L17.5 7", 1: "M30.5 7 L45.5 7", 2: "M10 8 L10 11.5 Q10 15 13.5 15 L34.5 15 Q38 15 38 11.5 L38 8", 3: [3.8, 6.2], 4: "M18 20 L15 29", 5: "M30 20 L33 29", 6: [26.6, 6.2] },
  parts: { props: null, drone: null, cords: null, parcel: null },
  motion: [
    { verb: "slide", part: "drone", by: [0, -3], hold: 50, sfx: "rotor" },
    { verb: "slide", part: "props", by: [0, -3], hold: 50, sfx: "none" },
    { verb: "slide", part: "parcel", by: [0, -2], hold: 50, sfx: "none" },
    { verb: "slide", part: "cords", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
