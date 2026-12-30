// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sandbox", label: "Sandbox", group: "Developer", story: "Play without breaking things", color: "#FFBE2E", accent: "#FF5263",
  body: "wood", size: 1,
  glass: { front: ["sand", "box"], back: ["spade"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="spade">
    <path class="sh" d="M32.35 3.85 A2.2 2.2 20 0 1 36.49 5.36 L31.02 20.39 A2.2 2.2 20 0 1 26.88 18.89 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.35 3.85 A2.2 2.2 20 0 1 36.49 5.36 L31.02 20.39 A2.2 2.2 20 0 1 26.88 18.89 Z" fill="#FF5263"/>
    <path class="sh" d="M28.97 4.96 A2.2 2.2 20 0 1 30.47 .83 L39.87 4.25 A2.2 2.2 20 0 1 38.37 8.38 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M28.97 4.96 A2.2 2.2 20 0 1 30.47 .83 L39.87 4.25 A2.2 2.2 20 0 1 38.37 8.38 Z" fill="#FF5263"/>
    </g>
    <g data-part="sand">
    <path class="sh" d="M8 28 C12 18 20 22 24 17 C28 20 36 18 40 28 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 28 C12 18 20 22 24 17 C28 20 36 18 40 28 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M3.6 26 H44.4 V39 A3 3 0 0 1 41.4 42 H6.6 A3 3 0 0 1 3.6 39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.6 26 H44.4 V39 A3 3 0 0 1 41.4 42 H6.6 A3 3 0 0 1 3.6 39 Z" fill="#FF8A3D"/>
    <path d="M9 34 L39 34" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="spade">
    <path class="gap" d="M32.35 3.85 A2.2 2.2 20 0 1 36.49 5.36 L31.02 20.39 A2.2 2.2 20 0 1 26.88 18.89 Z"/>
    <path d="M32.35 3.85 A2.2 2.2 20 0 1 36.49 5.36 L31.02 20.39 A2.2 2.2 20 0 1 26.88 18.89 Z"/>
    <path class="gap" d="M28.97 4.96 A2.2 2.2 20 0 1 30.47 .83 L39.87 4.25 A2.2 2.2 20 0 1 38.37 8.38 Z"/>
    <path d="M28.97 4.96 A2.2 2.2 20 0 1 30.47 .83 L39.87 4.25 A2.2 2.2 20 0 1 38.37 8.38 Z"/>
    </g>
    <g data-part="sand">
    <path class="gap" d="M8 28 C12 18 20 22 24 17 C28 20 36 18 40 28 Z"/>
    <path d="M8 28 C12 18 20 22 24 17 C28 20 36 18 40 28 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M3.6 26 H44.4 V39 A3 3 0 0 1 41.4 42 H6.6 A3 3 0 0 1 3.6 39 Z"/>
    <path d="M3.6 26 H44.4 V39 A3 3 0 0 1 41.4 42 H6.6 A3 3 0 0 1 3.6 39 Z"/>
    <path class="ko" d="M9 34.1 Q9 35.4 10.3 35.4 L37.7 35.4 Q39 35.4 39 34.1 L39 33.9 Q39 32.6 37.7 32.6 L10.3 32.6 Q9 32.6 9 33.9 Z"/>
    </g>`,
  line: `
    <g data-part="spade">
    <path class="s ac" d="M32.35 3.85 A2.2 2.2 20 0 1 36.49 5.36 L31.02 20.39 A2.2 2.2 20 0 1 26.88 18.89 Z"/>
    <path class="s ac" d="M28.97 4.96 A2.2 2.2 20 0 1 30.47 .83 L39.87 4.25 A2.2 2.2 20 0 1 38.37 8.38 Z"/>
    </g>
    <g data-part="sand">
    <path class="s" d="M8 28 C12 18 20 22 24 17 C28 20 36 18 40 28 Z"/>
    </g>
    <g data-part="box">
    <path class="s ac" d="M3.6 26 H44.4 V39 A3 3 0 0 1 41.4 42 H6.6 A3 3 0 0 1 3.6 39 Z"/>
    <path d="M9 34 L39 34"/>
    </g>`,
  pen: { 0: "M34.66 3.95 L28.71 20.3", 1: "M29.06 2.65 L39.78 6.55", 2: [12.8, 5.6], 3: [42.8, 7.4] },
  parts: { spade: null, sand: null, box: null },
  motion: [
    { verb: "ring", part: "spade", pivot: [28, 22], amp: 9, cycles: 2, tone: "none", sfx: "crunch" },
  ],
};
