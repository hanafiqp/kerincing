// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panorama", label: "Panorama", group: "Photo & video", story: "Sweeps the view", color: "#4A90FF",
  body: "ui", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="photo">
    <path class="sh" d="M4 11 C16 15 32 15 44 11 V37 C32 33 16 33 4 37 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 11 C16 15 32 15 44 11 V37 C32 33 16 33 4 37 Z" fill="#4A90FF"/>
    <path d="M8.6 30 L17 21 L23 27 L29 22 L39.4 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="photo">
    <path class="gap" d="M4 11 C16 15 32 15 44 11 V37 C32 33 16 33 4 37 Z"/>
    <path d="M4 11 C16 15 32 15 44 11 V37 C32 33 16 33 4 37 Z"/>
    <path class="ko" d="M8.69 30.08 Q9.78 31.11 10.81 30.01 L16.49 23.92 Q17.04 23.33 17.61 23.9 L22.33 28.63 Q22.9 29.19 23.52 28.68 L28.43 24.59 Q29.04 24.08 29.67 24.56 L37.22 30.37 Q38.41 31.28 39.33 30.1 L39.47 29.9 Q40.39 28.72 39.2 27.8 L29.59 20.41 Q28.96 19.92 28.34 20.44 L23.71 24.3 Q23.1 24.81 22.53 24.24 L17.53 19.23 Q16.96 18.67 16.41 19.25 L8.44 27.8 Q7.42 28.89 8.51 29.92 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="photo">
    <path class="s" d="M4 11 C16 15 32 15 44 11 V37 C32 33 16 33 4 37 Z"/>
    <path d="M8.6 30 L17 21 L23 27 L29 22 L39.4 30"/>
    </g>
    </g>`,
  pen: { 0: [42.8, 7.4] },
  parts: { all: null, photo: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 140, sfx: "swoosh" },
  ],
};
