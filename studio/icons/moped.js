// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moped", label: "Moped", group: "Vehicles", story: "Putters off", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 1,
  glass: { front: ["frame"], back: ["seat", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8 22 H20 A3 3 0 0 1 22.6 26 L22 31 H29 L31.4 16 H36 L40 32 L35 33.6 L33 24 L31 35.4 H12 L6 33 V24 A2 2 0 0 1 8 22 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 22 H20 A3 3 0 0 1 22.6 26 L22 31 H29 L31.4 16 H36 L40 32 L35 33.6 L33 24 L31 35.4 H12 L6 33 V24 A2 2 0 0 1 8 22 Z" fill="#16B8C4"/>
    <path class="sh" d="M27.91 10.91 A2.2 2.2 0 0 1 30.09 7.09 L37.09 11.09 A2.2 2.2 0 0 1 34.91 14.91 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M27.91 10.91 A2.2 2.2 0 0 1 30.09 7.09 L37.09 11.09 A2.2 2.2 0 0 1 34.91 14.91 Z" fill="#16B8C4"/>
    </g>
    <g data-part="seat">
    <path class="sh" d="M8.6 16.6 H19.4 A2.6 2.6 0 0 1 22 19.2 V19.6 A2.6 2.6 0 0 1 19.4 22.2 H8.6 A2.6 2.6 0 0 1 6 19.6 V19.2 A2.6 2.6 0 0 1 8.6 16.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.6 16.6 H19.4 A2.6 2.6 0 0 1 22 19.2 V19.6 A2.6 2.6 0 0 1 19.4 22.2 H8.6 A2.6 2.6 0 0 1 6 19.6 V19.2 A2.6 2.6 0 0 1 8.6 16.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M4.4 37 A6.6 6.6 0 1 0 17.6 37 A6.6 6.6 0 1 0 4.4 37 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M4.4 37 A6.6 6.6 0 1 0 17.6 37 A6.6 6.6 0 1 0 4.4 37 Z" fill="#7A88B8"/>
    <path class="sh" d="M31 37 A6.6 6.6 0 1 0 44.2 37 A6.6 6.6 0 1 0 31 37 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M31 37 A6.6 6.6 0 1 0 44.2 37 A6.6 6.6 0 1 0 31 37 Z" fill="#7A88B8"/>
    <circle cx="11" cy="37" r="2.2" fill="#fff"/>
    <circle cx="37.6" cy="37" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M8 22 H20 A3 3 0 0 1 22.6 26 L22 31 H29 L31.4 16 H36 L40 32 L35 33.6 L33 24 L31 35.4 H12 L6 33 V24 A2 2 0 0 1 8 22 Z"/>
    <path d="M8 22 H20 A3 3 0 0 1 22.6 26 L22 31 H29 L31.4 16 H36 L40 32 L35 33.6 L33 24 L31 35.4 H12 L6 33 V24 A2 2 0 0 1 8 22 Z"/>
    <path class="gap" d="M27.91 10.91 A2.2 2.2 0 0 1 30.09 7.09 L37.09 11.09 A2.2 2.2 0 0 1 34.91 14.91 Z"/>
    <path d="M27.91 10.91 A2.2 2.2 0 0 1 30.09 7.09 L37.09 11.09 A2.2 2.2 0 0 1 34.91 14.91 Z"/>
    </g>
    <g data-part="seat">
    <path class="gap" d="M8.6 16.6 H19.4 A2.6 2.6 0 0 1 22 19.2 V19.6 A2.6 2.6 0 0 1 19.4 22.2 H8.6 A2.6 2.6 0 0 1 6 19.6 V19.2 A2.6 2.6 0 0 1 8.6 16.6 Z"/>
    <path d="M8.6 16.6 H19.4 A2.6 2.6 0 0 1 22 19.2 V19.6 A2.6 2.6 0 0 1 19.4 22.2 H8.6 A2.6 2.6 0 0 1 6 19.6 V19.2 A2.6 2.6 0 0 1 8.6 16.6 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M4.4 37 A6.6 6.6 0 1 0 17.6 37 A6.6 6.6 0 1 0 4.4 37 Z"/>
    <path d="M4.4 37 A6.6 6.6 0 1 0 17.6 37 A6.6 6.6 0 1 0 4.4 37 Z"/>
    <path class="gap" d="M31 37 A6.6 6.6 0 1 0 44.2 37 A6.6 6.6 0 1 0 31 37 Z"/>
    <path d="M31 37 A6.6 6.6 0 1 0 44.2 37 A6.6 6.6 0 1 0 31 37 Z"/>
    <circle class="ko" cx="11" cy="37" r="2.2"/>
    <circle class="ko" cx="37.6" cy="37" r="2.2"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M8 22 H20 A3 3 0 0 1 22.6 26 L22 31 H29 L31.4 16 H36 L40 32 L35 33.6 L33 24 L31 35.4 H12 L6 33 V24 A2 2 0 0 1 8 22 Z"/>
    <path class="s" d="M27.91 10.91 A2.2 2.2 0 0 1 30.09 7.09 L37.09 11.09 A2.2 2.2 0 0 1 34.91 14.91 Z"/>
    </g>
    <g data-part="seat">
    <path class="s ac" d="M8.6 16.6 H19.4 A2.6 2.6 0 0 1 22 19.2 V19.6 A2.6 2.6 0 0 1 19.4 22.2 H8.6 A2.6 2.6 0 0 1 6 19.6 V19.2 A2.6 2.6 0 0 1 8.6 16.6 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M4.4 37 A6.6 6.6 0 1 0 17.6 37 A6.6 6.6 0 1 0 4.4 37 Z"/>
    <path class="s ac" d="M31 37 A6.6 6.6 0 1 0 44.2 37 A6.6 6.6 0 1 0 31 37 Z"/>
    <circle class="dot" cx="11" cy="37" r="1.87"/>
    <circle class="dot" cx="37.6" cy="37" r="1.87"/>
    </g>`,
  pen: { 0: [51.8, 7.4], 1: "M28.39 8.65 L36.61 13.35", 2: "M20.7 19.4 L7.3 19.4" },
  parts: { frame: null, seat: null, wheels: null },
  motion: [
    { verb: "slide", part: "frame", by: [4, 0], hold: 50, sfx: "motor" },
    { verb: "slide", part: "seat", by: [4, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "wheels", by: [4, 0], hold: 50, sfx: "none" },
  ],
};
