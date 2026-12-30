// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "prosthetic-leg", label: "Prosthetic leg", group: "Medicine", story: "Steps out", color: "#16B8C4", accent: "#7C8DB5",
  body: "metal", size: 1.2,
  glass: { front: ["leg"], back: ["rod"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="rod">
    <path class="sh" d="M20.3 22 A2.7 2.7 0 0 1 25.7 22 L25.7 37 A2.7 2.7 0 0 1 20.3 37 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20.3 22 A2.7 2.7 0 0 1 25.7 22 L25.7 37 A2.7 2.7 0 0 1 20.3 37 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="leg">
    <path class="sh" d="M12 3.6 H34 L30 22 A3 3 0 0 1 27 24.4 H19 A3 3 0 0 1 16 22 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M12 3.6 H34 L30 22 A3 3 0 0 1 27 24.4 H19 A3 3 0 0 1 16 22 Z" fill="#16B8C4"/>
    <path class="sh" d="M19 35 H27 C33 35 38 38 38 42 A2.4 2.4 0 0 1 35.6 44.4 H19 A2.4 2.4 0 0 1 16.6 42 V37.4 A2.4 2.4 0 0 1 19 35 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M19 35 H27 C33 35 38 38 38 42 A2.4 2.4 0 0 1 35.6 44.4 H19 A2.4 2.4 0 0 1 16.6 42 V37.4 A2.4 2.4 0 0 1 19 35 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="rod">
    <path class="gap" d="M20.3 22 A2.7 2.7 0 0 1 25.7 22 L25.7 37 A2.7 2.7 0 0 1 20.3 37 Z"/>
    <path d="M20.3 22 A2.7 2.7 0 0 1 25.7 22 L25.7 37 A2.7 2.7 0 0 1 20.3 37 Z"/>
    </g>
    <g data-part="leg">
    <path class="gap" d="M12 3.6 H34 L30 22 A3 3 0 0 1 27 24.4 H19 A3 3 0 0 1 16 22 Z"/>
    <path d="M12 3.6 H34 L30 22 A3 3 0 0 1 27 24.4 H19 A3 3 0 0 1 16 22 Z"/>
    <path class="gap" d="M19 35 H27 C33 35 38 38 38 42 A2.4 2.4 0 0 1 35.6 44.4 H19 A2.4 2.4 0 0 1 16.6 42 V37.4 A2.4 2.4 0 0 1 19 35 Z"/>
    <path d="M19 35 H27 C33 35 38 38 38 42 A2.4 2.4 0 0 1 35.6 44.4 H19 A2.4 2.4 0 0 1 16.6 42 V37.4 A2.4 2.4 0 0 1 19 35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="rod">
    <path class="s ac" d="M20.3 22 A2.7 2.7 0 0 1 25.7 22 L25.7 37 A2.7 2.7 0 0 1 20.3 37 Z"/>
    </g>
    <g data-part="leg">
    <path class="s" d="M12 3.6 H34 L30 22 A3 3 0 0 1 27 24.4 H19 A3 3 0 0 1 16 22 Z"/>
    <path class="s" d="M19 35 H27 C33 35 38 38 38 42 A2.4 2.4 0 0 1 35.6 44.4 H19 A2.4 2.4 0 0 1 16.6 42 V37.4 A2.4 2.4 0 0 1 19 35 Z"/>
    </g>
    </g>`,
  pen: { 0: "M23 20.8 L23 38.2", 1: [23.6, 6.2], 2: "M17.88 39.68 L27.67 39.79 Q28.93 39.8 30.17 40.04 Q31.41 40.29 32.54 40.86 L36.41 42.83" },
  parts: { all: null, rod: "all", leg: "all" },
  motion: [
    { verb: "slide", part: "all", by: [2, -2.4], hold: 50, sfx: "click" },
  ],
};
