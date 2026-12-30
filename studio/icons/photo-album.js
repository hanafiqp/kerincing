// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "photo-album", label: "Photo album", group: "Photo & video", story: "Turns to last summer", color: "#FF5C93", accent: "#4A90FF",
  body: "paper", size: 0.8,
  glass: { front: ["album"], back: ["rings"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="album">
    <path class="sh" d="M10.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V39.6 A4.4 4.4 0 0 1 38.6 44 H10.4 A4.4 4.4 0 0 1 6 39.6 V8.4 A4.4 4.4 0 0 1 10.4 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M10.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V39.6 A4.4 4.4 0 0 1 38.6 44 H10.4 A4.4 4.4 0 0 1 6 39.6 V8.4 A4.4 4.4 0 0 1 10.4 4 Z" fill="#FF5C93"/>
    <path d="M17 11 H35 A2 2 0 0 1 37 13 V28 A2 2 0 0 1 35 30 H17 A2 2 0 0 1 15 28 V13 A2 2 0 0 1 17 11 Z" fill="#ffdbe7"/>
    <path d="M17 27 L23 20 L27.4 24.6 L30 22 L35 27 M18 37 L34 37" fill="none" stroke="#c14979" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="rings">
    <path class="sh" d="M3.6 15 A2 2 0 0 1 3.6 11 L11 11 A2 2 0 0 1 11 15 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 15 A2 2 0 0 1 3.6 11 L11 11 A2 2 0 0 1 11 15 Z" fill="#4A90FF"/>
    <path class="sh" d="M3.6 26 A2 2 0 0 1 3.6 22 L11 22 A2 2 0 0 1 11 26 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 26 A2 2 0 0 1 3.6 22 L11 22 A2 2 0 0 1 11 26 Z" fill="#4A90FF"/>
    <path class="sh" d="M3.6 37 A2 2 0 0 1 3.6 33 L11 33 A2 2 0 0 1 11 37 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 37 A2 2 0 0 1 3.6 33 L11 33 A2 2 0 0 1 11 37 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="album">
    <path class="gap" d="M10.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V39.6 A4.4 4.4 0 0 1 38.6 44 H10.4 A4.4 4.4 0 0 1 6 39.6 V8.4 A4.4 4.4 0 0 1 10.4 4 Z"/>
    <path d="M10.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V39.6 A4.4 4.4 0 0 1 38.6 44 H10.4 A4.4 4.4 0 0 1 6 39.6 V8.4 A4.4 4.4 0 0 1 10.4 4 Z"/>
    <path class="ko" d="M17 11 H35 A2 2 0 0 1 37 13 V28 A2 2 0 0 1 35 30 H17 A2 2 0 0 1 15 28 V13 A2 2 0 0 1 17 11 Z"/>
    <path class="ko" d="M17.07 27.06 Q17.98 27.84 18.76 26.93 L22.53 22.54 Q23.05 21.93 23.61 22.51 L26.83 25.88 Q27.38 26.45 27.95 25.89 L29.43 24.4 Q30 23.83 30.57 24.4 L33.24 27.07 Q34.08 27.92 34.93 27.07 L35.07 26.93 Q35.92 26.08 35.07 25.24 L30.57 20.73 Q30 20.17 29.43 20.73 L27.99 22.18 Q27.42 22.75 26.87 22.17 L23.5 18.65 Q22.95 18.07 22.43 18.68 L16.8 25.25 Q16.02 26.16 16.93 26.94 Z"/>
    <path class="ko" d="M18 37.1 Q18 38.3 19.2 38.3 L32.8 38.3 Q34 38.3 34 37.1 L34 36.9 Q34 35.7 32.8 35.7 L19.2 35.7 Q18 35.7 18 36.9 Z"/>
    </g>
    <g data-part="rings">
    <path class="gap" d="M3.6 15 A2 2 0 0 1 3.6 11 L11 11 A2 2 0 0 1 11 15 Z"/>
    <path d="M3.6 15 A2 2 0 0 1 3.6 11 L11 11 A2 2 0 0 1 11 15 Z"/>
    <path class="gap" d="M3.6 26 A2 2 0 0 1 3.6 22 L11 22 A2 2 0 0 1 11 26 Z"/>
    <path d="M3.6 26 A2 2 0 0 1 3.6 22 L11 22 A2 2 0 0 1 11 26 Z"/>
    <path class="gap" d="M3.6 37 A2 2 0 0 1 3.6 33 L11 33 A2 2 0 0 1 11 37 Z"/>
    <path d="M3.6 37 A2 2 0 0 1 3.6 33 L11 33 A2 2 0 0 1 11 37 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="album">
    <path class="s" d="M10.4 4 H38.6 A4.4 4.4 0 0 1 43 8.4 V39.6 A4.4 4.4 0 0 1 38.6 44 H10.4 A4.4 4.4 0 0 1 6 39.6 V8.4 A4.4 4.4 0 0 1 10.4 4 Z"/>
    <path class="s lt" d="M17 11 H35 A2 2 0 0 1 37 13 V28 A2 2 0 0 1 35 30 H17 A2 2 0 0 1 15 28 V13 A2 2 0 0 1 17 11 Z"/>
    <path d="M17 27 L23 20 L27.4 24.6 L30 22 L35 27 M18 37 L34 37"/>
    </g>
    <g data-part="rings">
    <path class="s ac" d="M3.6 15 A2 2 0 0 1 3.6 11 L11 11 A2 2 0 0 1 11 15 Z"/>
    <path class="s ac" d="M3.6 26 A2 2 0 0 1 3.6 22 L11 22 A2 2 0 0 1 11 26 Z"/>
    <path class="s ac" d="M3.6 37 A2 2 0 0 1 3.6 33 L11 33 A2 2 0 0 1 11 37 Z"/>
    </g>
    </g>`,
  pen: { 0: [36.8, 7.4], 3: "M3.1 13 L11.5 13", 4: "M3.1 24 L11.5 24", 5: "M3.1 35 L11.5 35" },
  parts: { all: null, album: "all", rings: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "rustle" },
  ],
};
