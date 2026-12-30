// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-starstruck", label: "Face starstruck", group: "Faces", story: "Stars twinkle in its eyes", color: "#FFC533", accent: "#FF8A2B",
  body: "creature", size: 0.8,
  glass: { front: ["head"], back: ["stars"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z" fill="#5B3306"/>
    </g>
    <g data-part="stars">
    <path class="sh" d="M16.4 11 L18.46 15.17 L23.06 15.84 L19.73 19.08 L20.51 23.66 L16.4 21.5 L12.29 23.66 L13.07 19.08 L9.74 15.84 L14.34 15.17 Z" fill="#c16b2c" transform="translate(0 1.6)"/>
    <path d="M16.4 11 L18.46 15.17 L23.06 15.84 L19.73 19.08 L20.51 23.66 L16.4 21.5 L12.29 23.66 L13.07 19.08 L9.74 15.84 L14.34 15.17 Z" fill="#FF8A2B"/>
    <path class="sh" d="M31.6 11 L33.66 15.17 L38.26 15.84 L34.93 19.08 L35.71 23.66 L31.6 21.5 L27.49 23.66 L28.27 19.08 L24.94 15.84 L29.54 15.17 Z" fill="#c16b2c" transform="translate(0 1.6)"/>
    <path d="M31.6 11 L33.66 15.17 L38.26 15.84 L34.93 19.08 L35.71 23.66 L31.6 21.5 L27.49 23.66 L28.27 19.08 L24.94 15.84 L29.54 15.17 Z" fill="#FF8A2B"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path class="ko" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    <g data-part="stars">
    <path class="gap" d="M16.4 11 L18.46 15.17 L23.06 15.84 L19.73 19.08 L20.51 23.66 L16.4 21.5 L12.29 23.66 L13.07 19.08 L9.74 15.84 L14.34 15.17 Z"/>
    <path d="M16.4 11 L18.46 15.17 L23.06 15.84 L19.73 19.08 L20.51 23.66 L16.4 21.5 L12.29 23.66 L13.07 19.08 L9.74 15.84 L14.34 15.17 Z"/>
    <path class="gap" d="M31.6 11 L33.66 15.17 L38.26 15.84 L34.93 19.08 L35.71 23.66 L31.6 21.5 L27.49 23.66 L28.27 19.08 L24.94 15.84 L29.54 15.17 Z"/>
    <path d="M31.6 11 L33.66 15.17 L38.26 15.84 L34.93 19.08 L35.71 23.66 L31.6 21.5 L27.49 23.66 L28.27 19.08 L24.94 15.84 L29.54 15.17 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    </g>
    <g data-part="mouth">
    <path class="s lt" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    <g data-part="stars">
    <path class="s ac" d="M16.4 11 L18.46 15.17 L23.06 15.84 L19.73 19.08 L20.51 23.66 L16.4 21.5 L12.29 23.66 L13.07 19.08 L9.74 15.84 L14.34 15.17 Z"/>
    <path class="s ac" d="M31.6 11 L33.66 15.17 L38.26 15.84 L34.93 19.08 L35.71 23.66 L31.6 21.5 L27.49 23.66 L28.27 19.08 L24.94 15.84 L29.54 15.17 Z"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { head: null, eyes: null, mouth: null, stars: null },
  motion: [
    { verb: "pop", part: "stars", scale: 1.2, sfx: "sparkle", beats: 2, gap: 200 },
  ],
};
