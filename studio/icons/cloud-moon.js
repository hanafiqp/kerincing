// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-moon", label: "Cloud moon", group: "Weather", story: "Moon slips behind a cloud", color: "#6C7BFF", accent: "#FFD35C",
  body: "water", size: 1,
  glass: { front: ["cloud"], back: ["moon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="moon">
    <path class="sh" d="M15.01 3.46 A11.6 11.6 0 1 0 27.37 17.32 A9.28 9.28 0 0 1 15.01 3.46 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M15.01 3.46 A11.6 11.6 0 1 0 27.37 17.32 A9.28 9.28 0 0 1 15.01 3.46 Z" fill="#FFD35C"/>
    </g>
    <g data-part="cloud">
    <path class="sh" d="M13.22 43 A8.48 8.48 0 0 1 12.8 26.05 A10.600000000000001 10.600000000000001 0 0 1 33.25 22.55 A10.600000000000001 10.600000000000001 0 1 1 37.18 43 Z" fill="#5460c9" transform="translate(0 1.6)"/>
    <path d="M13.22 43 A8.48 8.48 0 0 1 12.8 26.05 A10.600000000000001 10.600000000000001 0 0 1 33.25 22.55 A10.600000000000001 10.600000000000001 0 1 1 37.18 43 Z" fill="#6C7BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="moon">
    <path class="gap" d="M15.01 3.46 A11.6 11.6 0 1 0 27.37 17.32 A9.28 9.28 0 0 1 15.01 3.46 Z"/>
    <path d="M15.01 3.46 A11.6 11.6 0 1 0 27.37 17.32 A9.28 9.28 0 0 1 15.01 3.46 Z"/>
    </g>
    <g data-part="cloud">
    <path class="gap" d="M13.22 43 A8.48 8.48 0 0 1 12.8 26.05 A10.600000000000001 10.600000000000001 0 0 1 33.25 22.55 A10.600000000000001 10.600000000000001 0 1 1 37.18 43 Z"/>
    <path d="M13.22 43 A8.48 8.48 0 0 1 12.8 26.05 A10.600000000000001 10.600000000000001 0 0 1 33.25 22.55 A10.600000000000001 10.600000000000001 0 1 1 37.18 43 Z"/>
    </g>`,
  line: `
    <g data-part="moon">
    <path class="s ac" d="M15.01 3.46 A11.6 11.6 0 1 0 27.37 17.32 A9.28 9.28 0 0 1 15.01 3.46 Z"/>
    </g>
    <g data-part="cloud">
    <path class="s" d="M13.22 43 A8.48 8.48 0 0 1 12.8 26.05 A10.600000000000001 10.600000000000001 0 0 1 33.25 22.55 A10.600000000000001 10.600000000000001 0 1 1 37.18 43 Z"/>
    </g>`,
  pen: { 0: [2, 6.2], 1: [59.6, 7.4] },
  parts: { moon: null, cloud: null },
  motion: [
    { verb: "ring", part: "moon", pivot: [16, 15], amp: 10, cycles: 2, tone: "none", sfx: "wind" },
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 180, sfx: "none" },
  ],
};
