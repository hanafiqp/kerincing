// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "microscope", label: "Microscope", group: "Science", story: "Lens lowers to look", color: "#5B7CFF", accent: "#8C99AA",
  body: "metal", size: 1.2,
  glass: { front: ["tube"], back: ["arm"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arm">
    <path class="sh" d="M27 12 H30 A14.4 14.4 0 0 1 37 39 H30.4 V34 A9 9 0 0 0 28 18.6 H27 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M27 12 H30 A14.4 14.4 0 0 1 37 39 H30.4 V34 A9 9 0 0 0 28 18.6 H27 Z" fill="#8C99AA"/>
    <path class="sh" d="M9.6 38 H38.4 A2.6 2.6 0 0 1 41 40.6 V42 A2.6 2.6 0 0 1 38.4 44.6 H9.6 A2.6 2.6 0 0 1 7 42 V40.6 A2.6 2.6 0 0 1 9.6 38 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M9.6 38 H38.4 A2.6 2.6 0 0 1 41 40.6 V42 A2.6 2.6 0 0 1 38.4 44.6 H9.6 A2.6 2.6 0 0 1 7 42 V40.6 A2.6 2.6 0 0 1 9.6 38 Z" fill="#8C99AA"/>
    <path class="sh" d="M11 30 H25 A2 2 0 0 1 27 32 V33 A2 2 0 0 1 25 35 H11 A2 2 0 0 1 9 33 V32 A2 2 0 0 1 11 30 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M11 30 H25 A2 2 0 0 1 27 32 V33 A2 2 0 0 1 25 35 H11 A2 2 0 0 1 9 33 V32 A2 2 0 0 1 11 30 Z" fill="#8C99AA"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M16.6 8 H21.6 A3 3 0 0 1 24.6 11 V22 A3 3 0 0 1 21.6 25 H16.6 A3 3 0 0 1 13.6 22 V11 A3 3 0 0 1 16.6 8 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M16.6 8 H21.6 A3 3 0 0 1 24.6 11 V22 A3 3 0 0 1 21.6 25 H16.6 A3 3 0 0 1 13.6 22 V11 A3 3 0 0 1 16.6 8 Z" fill="#5B7CFF"/>
    <path class="sh" d="M17.6 2.6 H20.6 A2 2 0 0 1 22.6 4.6 V7.6 A2 2 0 0 1 20.6 9.6 H17.6 A2 2 0 0 1 15.6 7.6 V4.6 A2 2 0 0 1 17.6 2.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M17.6 2.6 H20.6 A2 2 0 0 1 22.6 4.6 V7.6 A2 2 0 0 1 20.6 9.6 H17.6 A2 2 0 0 1 15.6 7.6 V4.6 A2 2 0 0 1 17.6 2.6 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arm">
    <path class="gap" d="M27 12 H30 A14.4 14.4 0 0 1 37 39 H30.4 V34 A9 9 0 0 0 28 18.6 H27 Z"/>
    <path d="M27 12 H30 A14.4 14.4 0 0 1 37 39 H30.4 V34 A9 9 0 0 0 28 18.6 H27 Z"/>
    <path class="gap" d="M9.6 38 H38.4 A2.6 2.6 0 0 1 41 40.6 V42 A2.6 2.6 0 0 1 38.4 44.6 H9.6 A2.6 2.6 0 0 1 7 42 V40.6 A2.6 2.6 0 0 1 9.6 38 Z"/>
    <path d="M9.6 38 H38.4 A2.6 2.6 0 0 1 41 40.6 V42 A2.6 2.6 0 0 1 38.4 44.6 H9.6 A2.6 2.6 0 0 1 7 42 V40.6 A2.6 2.6 0 0 1 9.6 38 Z"/>
    <path class="gap" d="M11 30 H25 A2 2 0 0 1 27 32 V33 A2 2 0 0 1 25 35 H11 A2 2 0 0 1 9 33 V32 A2 2 0 0 1 11 30 Z"/>
    <path d="M11 30 H25 A2 2 0 0 1 27 32 V33 A2 2 0 0 1 25 35 H11 A2 2 0 0 1 9 33 V32 A2 2 0 0 1 11 30 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M16.6 8 H21.6 A3 3 0 0 1 24.6 11 V22 A3 3 0 0 1 21.6 25 H16.6 A3 3 0 0 1 13.6 22 V11 A3 3 0 0 1 16.6 8 Z"/>
    <path d="M16.6 8 H21.6 A3 3 0 0 1 24.6 11 V22 A3 3 0 0 1 21.6 25 H16.6 A3 3 0 0 1 13.6 22 V11 A3 3 0 0 1 16.6 8 Z"/>
    <path class="gap" d="M17.6 2.6 H20.6 A2 2 0 0 1 22.6 4.6 V7.6 A2 2 0 0 1 20.6 9.6 H17.6 A2 2 0 0 1 15.6 7.6 V4.6 A2 2 0 0 1 17.6 2.6 Z"/>
    <path d="M17.6 2.6 H20.6 A2 2 0 0 1 22.6 4.6 V7.6 A2 2 0 0 1 20.6 9.6 H17.6 A2 2 0 0 1 15.6 7.6 V4.6 A2 2 0 0 1 17.6 2.6 Z"/>
    </g>`,
  line: `
    <g data-part="arm">
    <path class="s ac" d="M27 12 H30 A14.4 14.4 0 0 1 37 39 H30.4 V34 A9 9 0 0 0 28 18.6 H27 Z"/>
    <path class="s ac" d="M9.6 38 H38.4 A2.6 2.6 0 0 1 41 40.6 V42 A2.6 2.6 0 0 1 38.4 44.6 H9.6 A2.6 2.6 0 0 1 7 42 V40.6 A2.6 2.6 0 0 1 9.6 38 Z"/>
    <path class="s ac" d="M11 30 H25 A2 2 0 0 1 27 32 V33 A2 2 0 0 1 25 35 H11 A2 2 0 0 1 9 33 V32 A2 2 0 0 1 11 30 Z"/>
    </g>
    <g data-part="tube">
    <path class="s" d="M16.6 8 H21.6 A3 3 0 0 1 24.6 11 V22 A3 3 0 0 1 21.6 25 H16.6 A3 3 0 0 1 13.6 22 V11 A3 3 0 0 1 16.6 8 Z"/>
    <path class="s" d="M17.6 2.6 H20.6 A2 2 0 0 1 22.6 4.6 V7.6 A2 2 0 0 1 20.6 9.6 H17.6 A2 2 0 0 1 15.6 7.6 V4.6 A2 2 0 0 1 17.6 2.6 Z"/>
    </g>`,
  pen: { 0: [14, 6.2], 1: "M39.7 41.3 L8.3 41.3", 2: "M10.3 32.5 L25.7 32.5" },
  parts: { arm: null, tube: null },
  motion: [
    { verb: "slide", part: "tube", by: [0, 3.4], hold: 240, sfx: "clink" },
  ],
};
