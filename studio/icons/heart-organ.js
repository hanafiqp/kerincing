// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-organ", label: "Heart organ", group: "Body", story: "Pumps", color: "#FF5263", accent: "#4A90FF",
  body: "creature", size: 1,
  glass: { front: ["heart"], back: ["veins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="veins">
    <path class="sh" d="M23.2 18 A3.2 3.2 0 0 1 16.8 18 L16.8 6 A3.2 3.2 0 0 1 23.2 6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M23.2 18 A3.2 3.2 0 0 1 16.8 18 L16.8 6 A3.2 3.2 0 0 1 23.2 6 Z" fill="#4A90FF"/>
    <path class="sh" d="M32.18 18.38 A3.2 3.2 0 0 1 25.82 17.62 L27.22 6.02 A3.2 3.2 0 0 1 33.58 6.78 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M32.18 18.38 A3.2 3.2 0 0 1 25.82 17.62 L27.22 6.02 A3.2 3.2 0 0 1 33.58 6.78 Z" fill="#4A90FF"/>
    </g>
    <g data-part="heart">
    <path class="sh" d="M12 14.6 C16 11.6 20 13 23 16 C27 11 37 11.6 40.4 18.6 C44.4 27 37 39 26.6 44 A4 4 0 0 1 22.4 43.6 C13 37.6 5 30 6 21.4 C6.4 18.4 9 16 12 14.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M12 14.6 C16 11.6 20 13 23 16 C27 11 37 11.6 40.4 18.6 C44.4 27 37 39 26.6 44 A4 4 0 0 1 22.4 43.6 C13 37.6 5 30 6 21.4 C6.4 18.4 9 16 12 14.6 Z" fill="#FF5263"/>
    <path d="M27 24 L31 29 L30.4 34" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="veins">
    <path class="gap" d="M23.2 18 A3.2 3.2 0 0 1 16.8 18 L16.8 6 A3.2 3.2 0 0 1 23.2 6 Z"/>
    <path d="M23.2 18 A3.2 3.2 0 0 1 16.8 18 L16.8 6 A3.2 3.2 0 0 1 23.2 6 Z"/>
    <path class="gap" d="M32.18 18.38 A3.2 3.2 0 0 1 25.82 17.62 L27.22 6.02 A3.2 3.2 0 0 1 33.58 6.78 Z"/>
    <path d="M32.18 18.38 A3.2 3.2 0 0 1 25.82 17.62 L27.22 6.02 A3.2 3.2 0 0 1 33.58 6.78 Z"/>
    </g>
    <g data-part="heart">
    <path class="gap" d="M12 14.6 C16 11.6 20 13 23 16 C27 11 37 11.6 40.4 18.6 C44.4 27 37 39 26.6 44 A4 4 0 0 1 22.4 43.6 C13 37.6 5 30 6 21.4 C6.4 18.4 9 16 12 14.6 Z"/>
    <path d="M12 14.6 C16 11.6 20 13 23 16 C27 11 37 11.6 40.4 18.6 C44.4 27 37 39 26.6 44 A4 4 0 0 1 22.4 43.6 C13 37.6 5 30 6 21.4 C6.4 18.4 9 16 12 14.6 Z"/>
    <path class="ko" d="M26.92 24.06 Q25.9 24.88 26.72 25.89 L29.04 28.79 Q29.54 29.42 29.44 30.21 L29.16 32.54 Q29.01 33.83 30.3 33.99 L30.5 34.01 Q31.79 34.17 31.95 32.88 L32.37 29.38 Q32.46 28.58 31.96 27.96 L28.91 24.14 Q28.1 23.12 27.08 23.94 Z"/>
    </g>`,
  line: `
    <g data-part="veins">
    <path class="s ac" d="M23.2 18 A3.2 3.2 0 0 1 16.8 18 L16.8 6 A3.2 3.2 0 0 1 23.2 6 Z"/>
    <path class="s ac" d="M32.18 18.38 A3.2 3.2 0 0 1 25.82 17.62 L27.22 6.02 A3.2 3.2 0 0 1 33.58 6.78 Z"/>
    </g>
    <g data-part="heart">
    <path class="s" d="M12 14.6 C16 11.6 20 13 23 16 C27 11 37 11.6 40.4 18.6 C44.4 27 37 39 26.6 44 A4 4 0 0 1 22.4 43.6 C13 37.6 5 30 6 21.4 C6.4 18.4 9 16 12 14.6 Z"/>
    <path d="M27 24 L31 29 L30.4 34"/>
    </g>`,
  pen: { 0: "M20 19.7 L20 4.3", 1: "M28.8 19.69 L30.6 4.71", 2: [28.4, 7.4] },
  parts: { veins: null, heart: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, sfx: "heartbeat", beats: 2 },
    { verb: "slide", part: "veins", by: [0, -2], hold: 50, sfx: "none", delay: 80 },
  ],
};
