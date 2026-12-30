// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "radioactive", label: "Radioactive", group: "Science", story: "Hums a warning", color: "#FFC21F",
  body: "metal", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="plate">
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#c19523" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#FFC21F"/>
    <path d="M20 24 A4 4 0 1 0 28 24 A4 4 0 1 0 20 24 Z" fill="#4A3A05"/>
    <path d="M20.5 17.94 L16.2 10.49 A15.6 15.6 0 0 1 31.8 10.49 L27.5 17.94 A7 7 0 0 0 20.5 17.94 Z" fill="#4A3A05"/>
    <path d="M31 24 L39.6 24 A15.6 15.6 0 0 1 31.8 37.51 L27.5 30.06 A7 7 0 0 0 31 24 Z" fill="#4A3A05"/>
    <path d="M20.5 30.06 L16.2 37.51 A15.6 15.6 0 0 1 8.4 24 L17 24 A7 7 0 0 0 20.5 30.06 Z" fill="#4A3A05"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="plate">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="ko" d="M20 24 A4 4 0 1 0 28 24 A4 4 0 1 0 20 24 Z"/>
    <path class="ko" d="M20.5 17.94 L16.2 10.49 A15.6 15.6 0 0 1 31.8 10.49 L27.5 17.94 A7 7 0 0 0 20.5 17.94 Z"/>
    <path class="ko" d="M31 24 L39.6 24 A15.6 15.6 0 0 1 31.8 37.51 L27.5 30.06 A7 7 0 0 0 31 24 Z"/>
    <path class="ko" d="M20.5 30.06 L16.2 37.51 A15.6 15.6 0 0 1 8.4 24 L17 24 A7 7 0 0 0 20.5 30.06 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="plate">
    <path class="s" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="s lt" d="M20 24 A4 4 0 1 0 28 24 A4 4 0 1 0 20 24 Z"/>
    <path class="s lt" d="M20.5 17.94 L16.2 10.49 A15.6 15.6 0 0 1 31.8 10.49 L27.5 17.94 A7 7 0 0 0 20.5 17.94 Z"/>
    <path class="s lt" d="M31 24 L39.6 24 A15.6 15.6 0 0 1 31.8 37.51 L27.5 30.06 A7 7 0 0 0 31 24 Z"/>
    <path class="s lt" d="M20.5 30.06 L16.2 37.51 A15.6 15.6 0 0 1 8.4 24 L17 24 A7 7 0 0 0 20.5 30.06 Z"/>
    </g>
    </g>`,
  pen: { 0: [73.4, 7.4], 2: "M18.25 13.9 L23.89 12.7 L29.78 13.9", 3: "M35.64 24.04 L33.73 29.74 L29.87 34.03", 4: "M18.13 34.03 L14.27 29.74 L12.36 24.04" },
  parts: { all: null, plate: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 1100, sfx: "siren" },
  ],
};
