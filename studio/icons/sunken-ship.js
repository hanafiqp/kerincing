// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sunken-ship", label: "Sunken ship", group: "Sights", story: "Creaks on the sea floor", color: "#C98A3A", accent: "#F2C063",
  body: "wood", size: 7,
  glass: { front: ["hull"], back: ["mast", "sand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mast">
    <path class="sh" d="M25.38 5.17 A2 2 14 0 1 29.26 6.14 L23.94 27.48 A2 2 14 0 1 20.06 26.52 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M25.38 5.17 A2 2 14 0 1 29.26 6.14 L23.94 27.48 A2 2 14 0 1 20.06 26.52 Z" fill="#16B8C4"/>
    <path class="sh" d="M28.78 8.08 L37.76 21.65 L26.12 18.75 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28.78 8.08 L37.76 21.65 L26.12 18.75 Z" fill="#16B8C4"/>
    </g>
    <g data-part="hull">
    <path class="sh" d="M5.68 19.97 L42.85 27.87 C40 36.47 34.07 40.32 26.25 38.66 L13.53 35.95 C7.87 33.73 5.21 27.03 5.68 19.97 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5.68 19.97 L42.85 27.87 C40 36.47 34.07 40.32 26.25 38.66 L13.53 35.95 C7.87 33.73 5.21 27.03 5.68 19.97 Z" fill="#C98A3A"/>
    <circle cx="17" cy="30" r="2.4" fill="#fff"/>
    <circle cx="28" cy="32.4" r="2.4" fill="#fff"/>
    </g>
    <g data-part="sand">
    <path class="sh" d="M3 41 C12 36 34 45 45 39 V42 A3 3 0 0 1 42 45 H6 A3 3 0 0 1 3 42 Z" fill="#b79356" transform="translate(0 1.6)"/>
    <path d="M3 41 C12 36 34 45 45 39 V42 A3 3 0 0 1 42 45 H6 A3 3 0 0 1 3 42 Z" fill="#F2C063"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mast">
    <path class="gap" d="M25.38 5.17 A2 2 14 0 1 29.26 6.14 L23.94 27.48 A2 2 14 0 1 20.06 26.52 Z"/>
    <path d="M25.38 5.17 A2 2 14 0 1 29.26 6.14 L23.94 27.48 A2 2 14 0 1 20.06 26.52 Z"/>
    <path class="gap" d="M28.78 8.08 L37.76 21.65 L26.12 18.75 Z"/>
    <path d="M28.78 8.08 L37.76 21.65 L26.12 18.75 Z"/>
    </g>
    <g data-part="hull">
    <path class="gap" d="M5.68 19.97 L42.85 27.87 C40 36.47 34.07 40.32 26.25 38.66 L13.53 35.95 C7.87 33.73 5.21 27.03 5.68 19.97 Z"/>
    <path d="M5.68 19.97 L42.85 27.87 C40 36.47 34.07 40.32 26.25 38.66 L13.53 35.95 C7.87 33.73 5.21 27.03 5.68 19.97 Z"/>
    <circle class="ko" cx="17" cy="30" r="2.4"/>
    <circle class="ko" cx="28" cy="32.4" r="2.4"/>
    </g>
    <g data-part="sand">
    <path class="gap" d="M3 41 C12 36 34 45 45 39 V42 A3 3 0 0 1 42 45 H6 A3 3 0 0 1 3 42 Z"/>
    <path d="M3 41 C12 36 34 45 45 39 V42 A3 3 0 0 1 42 45 H6 A3 3 0 0 1 3 42 Z"/>
    </g>`,
  line: `
    <g data-part="mast">
    <path class="s ac" d="M25.38 5.17 A2 2 14 0 1 29.26 6.14 L23.94 27.48 A2 2 14 0 1 20.06 26.52 Z"/>
    <path class="s ac" d="M28.78 8.08 L37.76 21.65 L26.12 18.75 Z"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M5.68 19.97 L42.85 27.87 C40 36.47 34.07 40.32 26.25 38.66 L13.53 35.95 C7.87 33.73 5.21 27.03 5.68 19.97 Z"/>
    <circle class="dot" cx="17" cy="30" r="2.04"/>
    <circle class="dot" cx="28" cy="32.4" r="2.04"/>
    </g>
    <g data-part="sand">
    <path class="s ac" d="M3 41 C12 36 34 45 45 39 V42 A3 3 0 0 1 42 45 H6 A3 3 0 0 1 3 42 Z"/>
    </g>`,
  pen: { 0: "M27.44 5.17 L21.88 27.49", 2: [26, 6.6], 5: "M4.35 42.71 L8.06 42.46 Q11.78 42.21 15.5 42.37 L18.17 42.49 Q24.56 42.77 30.95 42.76 L40.15 42.73 Q41.57 42.73 42.97 42.42 L44.36 42.11" },
  parts: { mast: null, hull: null, sand: null },
  motion: [
    { verb: "ring", part: "hull", pivot: [24, 42], amp: 4, cycles: 2, tone: "none", sfx: "squeak" },
    { verb: "ring", part: "mast", pivot: [24, 42], amp: 4, cycles: 2, tone: "none", sfx: "none" },
  ],
};
