// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "droplets", label: "Droplets", group: "Weather", story: "Drip, drop", color: "#2F9BFF", accent: "#16C1C8",
  body: "water", size: 0.5,
  glass: { front: ["big"], back: ["small"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="big">
    <path class="sh" d="M17.6 14.6 A2.4 2.4 0 0 1 19.4 15.4 C24.6 22 29.4 26.4 29.4 32.4 A11.8 11.8 0 0 1 5.8 32.4 C5.8 26.4 10.6 22 15.8 15.4 A2.4 2.4 0 0 1 17.6 14.6 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M17.6 14.6 A2.4 2.4 0 0 1 19.4 15.4 C24.6 22 29.4 26.4 29.4 32.4 A11.8 11.8 0 0 1 5.8 32.4 C5.8 26.4 10.6 22 15.8 15.4 A2.4 2.4 0 0 1 17.6 14.6 Z" fill="#2F9BFF"/>
    </g>
    <g data-part="small">
    <path class="sh" d="M34.4 4 A2 2 0 0 1 35.9 4.7 C39.6 9.4 43 12.4 43 16.8 A8.6 8.6 0 0 1 25.8 16.8 C25.8 12.4 29.2 9.4 32.9 4.7 A2 2 0 0 1 34.4 4 Z" fill="#1494a0" transform="translate(0 1.6)"/>
    <path d="M34.4 4 A2 2 0 0 1 35.9 4.7 C39.6 9.4 43 12.4 43 16.8 A8.6 8.6 0 0 1 25.8 16.8 C25.8 12.4 29.2 9.4 32.9 4.7 A2 2 0 0 1 34.4 4 Z" fill="#16C1C8"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="big">
    <path class="gap" d="M17.6 14.6 A2.4 2.4 0 0 1 19.4 15.4 C24.6 22 29.4 26.4 29.4 32.4 A11.8 11.8 0 0 1 5.8 32.4 C5.8 26.4 10.6 22 15.8 15.4 A2.4 2.4 0 0 1 17.6 14.6 Z"/>
    <path d="M17.6 14.6 A2.4 2.4 0 0 1 19.4 15.4 C24.6 22 29.4 26.4 29.4 32.4 A11.8 11.8 0 0 1 5.8 32.4 C5.8 26.4 10.6 22 15.8 15.4 A2.4 2.4 0 0 1 17.6 14.6 Z"/>
    </g>
    <g data-part="small">
    <path class="gap" d="M34.4 4 A2 2 0 0 1 35.9 4.7 C39.6 9.4 43 12.4 43 16.8 A8.6 8.6 0 0 1 25.8 16.8 C25.8 12.4 29.2 9.4 32.9 4.7 A2 2 0 0 1 34.4 4 Z"/>
    <path d="M34.4 4 A2 2 0 0 1 35.9 4.7 C39.6 9.4 43 12.4 43 16.8 A8.6 8.6 0 0 1 25.8 16.8 C25.8 12.4 29.2 9.4 32.9 4.7 A2 2 0 0 1 34.4 4 Z"/>
    </g>`,
  line: `
    <g data-part="big">
    <path class="s" d="M17.6 14.6 A2.4 2.4 0 0 1 19.4 15.4 C24.6 22 29.4 26.4 29.4 32.4 A11.8 11.8 0 0 1 5.8 32.4 C5.8 26.4 10.6 22 15.8 15.4 A2.4 2.4 0 0 1 17.6 14.6 Z"/>
    </g>
    <g data-part="small">
    <path class="s ac" d="M34.4 4 A2 2 0 0 1 35.9 4.7 C39.6 9.4 43 12.4 43 16.8 A8.6 8.6 0 0 1 25.8 16.8 C25.8 12.4 29.2 9.4 32.9 4.7 A2 2 0 0 1 34.4 4 Z"/>
    </g>`,
  pen: { 0: [21.8, 6.2], 1: [4.4, 6.2] },
  parts: { big: null, small: null },
  motion: [
    { verb: "slide", part: "small", by: [0, 3], hold: 50, sfx: "drop" },
    { verb: "slide", part: "big", by: [0, 3], hold: 50, sfx: "water", delay: 180 },
  ],
};
