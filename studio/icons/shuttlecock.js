// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shuttlecock", label: "Shuttlecock", group: "Sports", story: "Floats over the net", color: "#16B8C4", accent: "#FF5263",
  body: "plastic", size: 0.1,
  glass: { front: ["feathers"], back: ["cork"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="feathers">
    <path class="sh" d="M25.37 -.96 L28.8 5.83 L37.5 7.91 L41.06 16.12 L48.35 18.32 L24.22 34.63 L13.5 25.63 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M25.37 -.96 L28.8 5.83 L37.5 7.91 L41.06 16.12 L48.35 18.32 L24.22 34.63 L13.5 25.63 Z" fill="#16B8C4"/>
    <path d="M27.3 9.8 L19.13 25.14 M37.41 18.28 L23.73 28.99" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="cork">
    <path class="sh" d="M12.09 25.75 L24.34 36.04 L22.41 38.33 A8 8 40 0 1 10.16 28.05 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M12.09 25.75 L24.34 36.04 L22.41 38.33 A8 8 40 0 1 10.16 28.05 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="feathers">
    <path class="gap" d="M25.37 -.96 L28.8 5.83 L37.5 7.91 L41.06 16.12 L48.35 18.32 L24.22 34.63 L13.5 25.63 Z"/>
    <path d="M25.37 -.96 L28.8 5.83 L37.5 7.91 L41.06 16.12 L48.35 18.32 L24.22 34.63 L13.5 25.63 Z"/>
    <path class="ko" d="M27.19 9.74 Q25.87 9.04 25.17 10.36 L18.41 23.05 Q17.7 24.37 19.02 25.08 L19.24 25.19 Q20.56 25.9 21.27 24.57 L28.02 11.88 Q28.73 10.56 27.41 9.86 Z"/>
    <path class="ko" d="M37.34 18.19 Q36.41 17.01 35.23 17.93 L23.91 26.79 Q22.73 27.72 23.65 28.9 L23.8 29.09 Q24.73 30.27 25.91 29.34 L37.23 20.48 Q38.41 19.56 37.49 18.38 Z"/>
    </g>
    <g data-part="cork">
    <path class="gap" d="M12.09 25.75 L24.34 36.04 L22.41 38.33 A8 8 40 0 1 10.16 28.05 Z"/>
    <path d="M12.09 25.75 L24.34 36.04 L22.41 38.33 A8 8 40 0 1 10.16 28.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="feathers">
    <path class="s" d="M25.37 -.96 L28.8 5.83 L37.5 7.91 L41.06 16.12 L48.35 18.32 L24.22 34.63 L13.5 25.63 Z"/>
    <path d="M27.3 9.8 L19.13 25.14 M37.41 18.28 L23.73 28.99"/>
    </g>
    <g data-part="cork">
    <path class="s ac" d="M12.09 25.75 L24.34 36.04 L22.41 38.33 A8 8 40 0 1 10.16 28.05 Z"/>
    </g>
    </g>`,
  pen: { 0: [35, 7.3] },
  parts: { all: null, feathers: "all", cork: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-3, 3.6], hold: 50, sfx: "swoosh" },
  ],
};
