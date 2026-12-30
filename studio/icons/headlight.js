// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "headlight", label: "Headlight", group: "Car parts", story: "Lights the road", color: "#FFBE2E", accent: "#7C8DB5",
  body: "glass", size: 1,
  glass: { front: ["beams"], back: ["lamp"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lamp">
    <path class="sh" d="M22 8 C32 8 34 15 34 24 C34 33 32 40 22 40 C26 30 26 18 22 8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 8 C32 8 34 15 34 24 C34 33 32 40 22 40 C26 30 26 18 22 8 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="beams">
    <path class="sh" d="M3.31 13.58 A2.5 2.5 8 0 1 4.01 8.63 L17.28 10.5 A2.5 2.5 8 0 1 16.58 15.45 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.31 13.58 A2.5 2.5 8 0 1 4.01 8.63 L17.28 10.5 A2.5 2.5 8 0 1 16.58 15.45 Z" fill="#FFBE2E"/>
    <path class="sh" d="M3.4 26.5 A2.5 2.5 0 0 1 3.4 21.5 L18.6 21.5 A2.5 2.5 0 0 1 18.6 26.5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.4 26.5 A2.5 2.5 0 0 1 3.4 21.5 L18.6 21.5 A2.5 2.5 0 0 1 18.6 26.5 Z" fill="#FFBE2E"/>
    <path class="sh" d="M4.01 39.37 A2.5 2.5 -8 0 1 3.31 34.42 L16.58 32.55 A2.5 2.5 -8 0 1 17.28 37.5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4.01 39.37 A2.5 2.5 -8 0 1 3.31 34.42 L16.58 32.55 A2.5 2.5 -8 0 1 17.28 37.5 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lamp">
    <path class="gap" d="M22 8 C32 8 34 15 34 24 C34 33 32 40 22 40 C26 30 26 18 22 8 Z"/>
    <path d="M22 8 C32 8 34 15 34 24 C34 33 32 40 22 40 C26 30 26 18 22 8 Z"/>
    </g>
    <g data-part="beams">
    <path class="gap" d="M3.31 13.58 A2.5 2.5 8 0 1 4.01 8.63 L17.28 10.5 A2.5 2.5 8 0 1 16.58 15.45 Z"/>
    <path d="M3.31 13.58 A2.5 2.5 8 0 1 4.01 8.63 L17.28 10.5 A2.5 2.5 8 0 1 16.58 15.45 Z"/>
    <path class="gap" d="M3.4 26.5 A2.5 2.5 0 0 1 3.4 21.5 L18.6 21.5 A2.5 2.5 0 0 1 18.6 26.5 Z"/>
    <path d="M3.4 26.5 A2.5 2.5 0 0 1 3.4 21.5 L18.6 21.5 A2.5 2.5 0 0 1 18.6 26.5 Z"/>
    <path class="gap" d="M4.01 39.37 A2.5 2.5 -8 0 1 3.31 34.42 L16.58 32.55 A2.5 2.5 -8 0 1 17.28 37.5 Z"/>
    <path d="M4.01 39.37 A2.5 2.5 -8 0 1 3.31 34.42 L16.58 32.55 A2.5 2.5 -8 0 1 17.28 37.5 Z"/>
    </g>`,
  line: `
    <g data-part="lamp">
    <path class="s ac" d="M22 8 C32 8 34 15 34 24 C34 33 32 40 22 40 C26 30 26 18 22 8 Z"/>
    </g>
    <g data-part="beams">
    <path class="s" d="M3.31 13.58 A2.5 2.5 8 0 1 4.01 8.63 L17.28 10.5 A2.5 2.5 8 0 1 16.58 15.45 Z"/>
    <path class="s" d="M3.4 26.5 A2.5 2.5 0 0 1 3.4 21.5 L18.6 21.5 A2.5 2.5 0 0 1 18.6 26.5 Z"/>
    <path class="s" d="M4.01 39.37 A2.5 2.5 -8 0 1 3.31 34.42 L16.58 32.55 A2.5 2.5 -8 0 1 17.28 37.5 Z"/>
    </g>`,
  pen: { 0: [11.6, 5.9], 1: "M2.67 10.97 L17.92 13.11", 2: "M2.4 24 L19.6 24", 3: "M2.67 37.03 L17.92 34.89" },
  parts: { lamp: null, beams: null },
  motion: [
    { verb: "slide", part: "beams", by: [-3, 0], hold: 50, sfx: "beep" },
  ],
};
