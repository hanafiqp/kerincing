// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wagon", label: "Wagon", group: "Vehicles", story: "Pulled along", color: "#FF5263", accent: "#7A88B8",
  body: "metal", size: 1,
  glass: { front: ["box"], back: ["handle", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handle">
    <path class="sh" d="M36.09 25.04 Q38.02 25.87 38.85 23.94 L44.21 11.43 Q44.84 9.96 43.41 9.24 L38.86 6.97 Q36.98 6.03 36.04 7.91 L35.96 8.09 Q35.02 9.97 36.89 10.91 L37.73 11.32 Q39.16 12.04 38.53 13.51 L34.81 22.2 Q33.98 24.13 35.91 24.96 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36.09 25.04 Q38.02 25.87 38.85 23.94 L44.21 11.43 Q44.84 9.96 43.41 9.24 L38.86 6.97 Q36.98 6.03 36.04 7.91 L35.96 8.09 Q35.02 9.97 36.89 10.91 L37.73 11.32 Q39.16 12.04 38.53 13.51 L34.81 22.2 Q33.98 24.13 35.91 24.96 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M3.6 16 H37.4 V29 A3 3 0 0 1 34.4 32 H6.6 A3 3 0 0 1 3.6 29 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 16 H37.4 V29 A3 3 0 0 1 34.4 32 H6.6 A3 3 0 0 1 3.6 29 Z" fill="#FF5263"/>
    <path d="M9 23.6 L31 23.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M4.6 37 A6.4 6.4 0 1 0 17.4 37 A6.4 6.4 0 1 0 4.6 37 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M4.6 37 A6.4 6.4 0 1 0 17.4 37 A6.4 6.4 0 1 0 4.6 37 Z" fill="#7A88B8"/>
    <path class="sh" d="M23.6 37 A6.4 6.4 0 1 0 36.4 37 A6.4 6.4 0 1 0 23.6 37 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M23.6 37 A6.4 6.4 0 1 0 36.4 37 A6.4 6.4 0 1 0 23.6 37 Z" fill="#7A88B8"/>
    <circle cx="11" cy="37" r="2" fill="#fff"/>
    <circle cx="30" cy="37" r="2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handle">
    <path class="gap" d="M36.09 25.04 Q38.02 25.87 38.85 23.94 L44.21 11.43 Q44.84 9.96 43.41 9.24 L38.86 6.97 Q36.98 6.03 36.04 7.91 L35.96 8.09 Q35.02 9.97 36.89 10.91 L37.73 11.32 Q39.16 12.04 38.53 13.51 L34.81 22.2 Q33.98 24.13 35.91 24.96 Z"/>
    <path d="M36.09 25.04 Q38.02 25.87 38.85 23.94 L44.21 11.43 Q44.84 9.96 43.41 9.24 L38.86 6.97 Q36.98 6.03 36.04 7.91 L35.96 8.09 Q35.02 9.97 36.89 10.91 L37.73 11.32 Q39.16 12.04 38.53 13.51 L34.81 22.2 Q33.98 24.13 35.91 24.96 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M3.6 16 H37.4 V29 A3 3 0 0 1 34.4 32 H6.6 A3 3 0 0 1 3.6 29 Z"/>
    <path d="M3.6 16 H37.4 V29 A3 3 0 0 1 34.4 32 H6.6 A3 3 0 0 1 3.6 29 Z"/>
    <path class="ko" d="M9 23.7 Q9 25 10.3 25 L29.7 25 Q31 25 31 23.7 L31 23.5 Q31 22.2 29.7 22.2 L10.3 22.2 Q9 22.2 9 23.5 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M4.6 37 A6.4 6.4 0 1 0 17.4 37 A6.4 6.4 0 1 0 4.6 37 Z"/>
    <path d="M4.6 37 A6.4 6.4 0 1 0 17.4 37 A6.4 6.4 0 1 0 4.6 37 Z"/>
    <path class="gap" d="M23.6 37 A6.4 6.4 0 1 0 36.4 37 A6.4 6.4 0 1 0 23.6 37 Z"/>
    <path d="M23.6 37 A6.4 6.4 0 1 0 36.4 37 A6.4 6.4 0 1 0 23.6 37 Z"/>
    <circle class="ko" cx="11" cy="37" r="2"/>
    <circle class="ko" cx="30" cy="37" r="2"/>
    </g>`,
  line: `
    <g data-part="handle">
    <path class="s ac" d="M36.09 25.04 Q38.02 25.87 38.85 23.94 L44.21 11.43 Q44.84 9.96 43.41 9.24 L38.86 6.97 Q36.98 6.03 36.04 7.91 L35.96 8.09 Q35.02 9.97 36.89 10.91 L37.73 11.32 Q39.16 12.04 38.53 13.51 L34.81 22.2 Q33.98 24.13 35.91 24.96 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M3.6 16 H37.4 V29 A3 3 0 0 1 34.4 32 H6.6 A3 3 0 0 1 3.6 29 Z"/>
    <path d="M9 23.6 L31 23.6"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M4.6 37 A6.4 6.4 0 1 0 17.4 37 A6.4 6.4 0 1 0 4.6 37 Z"/>
    <path class="s ac" d="M23.6 37 A6.4 6.4 0 1 0 36.4 37 A6.4 6.4 0 1 0 23.6 37 Z"/>
    <circle class="dot" cx="11" cy="37" r="1.7"/>
    <circle class="dot" cx="30" cy="37" r="1.7"/>
    </g>`,
  pen: { 0: "M36 25 L40.98 13.39 Q42 11 39.67 9.84 L36 8", 1: [21.2, 6.9] },
  parts: { handle: null, box: null, wheels: null },
  motion: [
    { verb: "slide", part: "box", by: [3, 0], hold: 50, sfx: "rattle" },
    { verb: "slide", part: "wheels", by: [3, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "handle", by: [4, 0], hold: 50, sfx: "none" },
  ],
};
