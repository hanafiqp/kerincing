// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cricket-bat", label: "Cricket bat", group: "Sports", story: "Hits it for six", color: "#C98A3A", accent: "#FF5263",
  body: "wood", size: 1,
  glass: { front: ["bat"], back: ["grip", "ball"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="grip">
    <path class="sh" d="M37.83 6.89 L38.45 7.4 A2.6 2.6 40 0 1 38.77 11.07 L32.47 18.57 A2.6 2.6 40 0 1 28.81 18.89 L28.19 18.38 A2.6 2.6 40 0 1 27.87 14.72 L34.17 7.21 A2.6 2.6 40 0 1 37.83 6.89 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M37.83 6.89 L38.45 7.4 A2.6 2.6 40 0 1 38.77 11.07 L32.47 18.57 A2.6 2.6 40 0 1 28.81 18.89 L28.19 18.38 A2.6 2.6 40 0 1 27.87 14.72 L34.17 7.21 A2.6 2.6 40 0 1 37.83 6.89 Z" fill="#4A90FF"/>
    </g>
    <g data-part="bat">
    <path class="sh" d="M27.79 15.43 L31.78 18.78 A4 4 40 0 1 32.27 24.41 L17.49 42.03 A4 4 40 0 1 11.85 42.52 L7.87 39.18 A4 4 40 0 1 7.37 33.55 L22.16 15.93 A4 4 40 0 1 27.79 15.43 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M27.79 15.43 L31.78 18.78 A4 4 40 0 1 32.27 24.41 L17.49 42.03 A4 4 40 0 1 11.85 42.52 L7.87 39.18 A4 4 40 0 1 7.37 33.55 L22.16 15.93 A4 4 40 0 1 27.79 15.43 Z" fill="#C98A3A"/>
    </g>
    <g data-part="ball">
    <path class="sh" d="M32.6 36 A5.4 5.4 0 1 0 43.4 36 A5.4 5.4 0 1 0 32.6 36 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.6 36 A5.4 5.4 0 1 0 43.4 36 A5.4 5.4 0 1 0 32.6 36 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="grip">
    <path class="gap" d="M37.83 6.89 L38.45 7.4 A2.6 2.6 40 0 1 38.77 11.07 L32.47 18.57 A2.6 2.6 40 0 1 28.81 18.89 L28.19 18.38 A2.6 2.6 40 0 1 27.87 14.72 L34.17 7.21 A2.6 2.6 40 0 1 37.83 6.89 Z"/>
    <path d="M37.83 6.89 L38.45 7.4 A2.6 2.6 40 0 1 38.77 11.07 L32.47 18.57 A2.6 2.6 40 0 1 28.81 18.89 L28.19 18.38 A2.6 2.6 40 0 1 27.87 14.72 L34.17 7.21 A2.6 2.6 40 0 1 37.83 6.89 Z"/>
    </g>
    <g data-part="bat">
    <path class="gap" d="M27.79 15.43 L31.78 18.78 A4 4 40 0 1 32.27 24.41 L17.49 42.03 A4 4 40 0 1 11.85 42.52 L7.87 39.18 A4 4 40 0 1 7.37 33.55 L22.16 15.93 A4 4 40 0 1 27.79 15.43 Z"/>
    <path d="M27.79 15.43 L31.78 18.78 A4 4 40 0 1 32.27 24.41 L17.49 42.03 A4 4 40 0 1 11.85 42.52 L7.87 39.18 A4 4 40 0 1 7.37 33.55 L22.16 15.93 A4 4 40 0 1 27.79 15.43 Z"/>
    </g>
    <g data-part="ball">
    <path class="gap" d="M32.6 36 A5.4 5.4 0 1 0 43.4 36 A5.4 5.4 0 1 0 32.6 36 Z"/>
    <path d="M32.6 36 A5.4 5.4 0 1 0 43.4 36 A5.4 5.4 0 1 0 32.6 36 Z"/>
    </g>`,
  line: `
    <g data-part="grip">
    <path class="s ac" d="M37.83 6.89 L38.45 7.4 A2.6 2.6 40 0 1 38.77 11.07 L32.47 18.57 A2.6 2.6 40 0 1 28.81 18.89 L28.19 18.38 A2.6 2.6 40 0 1 27.87 14.72 L34.17 7.21 A2.6 2.6 40 0 1 37.83 6.89 Z"/>
    </g>
    <g data-part="bat">
    <path class="s" d="M27.79 15.43 L31.78 18.78 A4 4 40 0 1 32.27 24.41 L17.49 42.03 A4 4 40 0 1 11.85 42.52 L7.87 39.18 A4 4 40 0 1 7.37 33.55 L22.16 15.93 A4 4 40 0 1 27.79 15.43 Z"/>
    </g>
    <g data-part="ball">
    <path class="s ac" d="M32.6 36 A5.4 5.4 0 1 0 43.4 36 A5.4 5.4 0 1 0 32.6 36 Z"/>
    </g>`,
  pen: { 1: [14, 6.2] },
  parts: { grip: null, bat: null, ball: null },
  motion: [
    { verb: "ring", part: "bat", pivot: [36, 8], amp: 13, cycles: 1, tone: "none", sfx: "chop" },
    { verb: "ring", part: "grip", pivot: [36, 8], amp: 13, cycles: 1, tone: "none", sfx: "none" },
    { verb: "slide", part: "ball", by: [3, 1], hold: 50, sfx: "none", delay: 80 },
  ],
};
