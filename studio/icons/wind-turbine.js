// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wind-turbine", label: "Wind turbine", group: "Energy", story: "Blades sweep round", color: "#16B8C4", accent: "#7C8DB5",
  body: "metal", size: 6,
  glass: { front: ["blades"], back: ["pole", "hub"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M22 19 H26 L28 44.4 H20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 19 H26 L28 44.4 H20 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="blades">
    <path class="sh" d="M22 17 C19 11 20 5 24 2.4 C27.4 7 27.4 12 26 17 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M22 17 C19 11 20 5 24 2.4 C27.4 7 27.4 12 26 17 Z" fill="#16B8C4"/>
    <path class="sh" d="M25.87 16.77 C32.56 17.17 37.26 21.04 37.51 25.8 C31.83 26.44 27.5 23.94 23.87 20.23 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M25.87 16.77 C32.56 17.17 37.26 21.04 37.51 25.8 C31.83 26.44 27.5 23.94 23.87 20.23 Z" fill="#16B8C4"/>
    <path class="sh" d="M24.13 20.23 C20.44 25.83 14.74 27.96 10.49 25.8 C12.77 20.56 17.1 18.06 22.13 16.77 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M24.13 20.23 C20.44 25.83 14.74 27.96 10.49 25.8 C12.77 20.56 17.1 18.06 22.13 16.77 Z" fill="#16B8C4"/>
    </g>
    <g data-part="hub">
    <path class="sh" d="M19.8 18 A4.2 4.2 0 1 0 28.2 18 A4.2 4.2 0 1 0 19.8 18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19.8 18 A4.2 4.2 0 1 0 28.2 18 A4.2 4.2 0 1 0 19.8 18 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M22 19 H26 L28 44.4 H20 Z"/>
    <path d="M22 19 H26 L28 44.4 H20 Z"/>
    </g>
    <g data-part="blades">
    <path class="gap" d="M22 17 C19 11 20 5 24 2.4 C27.4 7 27.4 12 26 17 Z"/>
    <path d="M22 17 C19 11 20 5 24 2.4 C27.4 7 27.4 12 26 17 Z"/>
    <path class="gap" d="M25.87 16.77 C32.56 17.17 37.26 21.04 37.51 25.8 C31.83 26.44 27.5 23.94 23.87 20.23 Z"/>
    <path d="M25.87 16.77 C32.56 17.17 37.26 21.04 37.51 25.8 C31.83 26.44 27.5 23.94 23.87 20.23 Z"/>
    <path class="gap" d="M24.13 20.23 C20.44 25.83 14.74 27.96 10.49 25.8 C12.77 20.56 17.1 18.06 22.13 16.77 Z"/>
    <path d="M24.13 20.23 C20.44 25.83 14.74 27.96 10.49 25.8 C12.77 20.56 17.1 18.06 22.13 16.77 Z"/>
    </g>
    <g data-part="hub">
    <path class="gap" d="M19.8 18 A4.2 4.2 0 1 0 28.2 18 A4.2 4.2 0 1 0 19.8 18 Z"/>
    <path d="M19.8 18 A4.2 4.2 0 1 0 28.2 18 A4.2 4.2 0 1 0 19.8 18 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M22 19 H26 L28 44.4 H20 Z"/>
    </g>
    <g data-part="blades">
    <path class="s" d="M22 17 C19 11 20 5 24 2.4 C27.4 7 27.4 12 26 17 Z"/>
    <path class="s" d="M25.87 16.77 C32.56 17.17 37.26 21.04 37.51 25.8 C31.83 26.44 27.5 23.94 23.87 20.23 Z"/>
    <path class="s" d="M24.13 20.23 C20.44 25.83 14.74 27.96 10.49 25.8 C12.77 20.56 17.1 18.06 22.13 16.77 Z"/>
    </g>
    <g data-part="hub">
    <path class="s ac" d="M19.8 18 A4.2 4.2 0 1 0 28.2 18 A4.2 4.2 0 1 0 19.8 18 Z"/>
    </g>`,
  pen: { 0: [15.2, 5.6], 3: [18.2, 5.6] },
  parts: { pole: null, blades: null, hub: null },
  motion: [
    { verb: "spin", part: "blades", pivot: [24, 18], turns: 1, duration: 1300, sfx: "wind" },
  ],
};
