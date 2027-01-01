// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tweezers", label: "Tweezers", group: "Medicine", story: "Got the splinter", color: "#16B8C4", accent: "#FF5263",
  body: "metal", size: 0.3,
  glass: { front: ["arms"], back: ["splinter"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arms">
    <path class="sh" d="M15 9 A9 6.4 0 0 1 33 9 C35 17 33 25 26 36 L24.6 33 C29 25 29.4 18 27.6 12 H20.4 C18.6 18 19 25 23.4 33 L22 36 C15 25 13 17 15 9 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M15 9 A9 6.4 0 0 1 33 9 C35 17 33 25 26 36 L24.6 33 C29 25 29.4 18 27.6 12 H20.4 C18.6 18 19 25 23.4 33 L22 36 C15 25 13 17 15 9 Z" fill="#16B8C4"/>
    </g>
    <g data-part="splinter">
    <path class="sh" d="M22.3 37 A1.7 1.7 0 0 1 25.7 37 L25.7 44.4 A1.7 1.7 0 0 1 22.3 44.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22.3 37 A1.7 1.7 0 0 1 25.7 37 L25.7 44.4 A1.7 1.7 0 0 1 22.3 44.4 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arms">
    <path class="gap" d="M15 9 A9 6.4 0 0 1 33 9 C35 17 33 25 26 36 L24.6 33 C29 25 29.4 18 27.6 12 H20.4 C18.6 18 19 25 23.4 33 L22 36 C15 25 13 17 15 9 Z"/>
    <path d="M15 9 A9 6.4 0 0 1 33 9 C35 17 33 25 26 36 L24.6 33 C29 25 29.4 18 27.6 12 H20.4 C18.6 18 19 25 23.4 33 L22 36 C15 25 13 17 15 9 Z"/>
    </g>
    <g data-part="splinter">
    <path class="gap" d="M22.3 37 A1.7 1.7 0 0 1 25.7 37 L25.7 44.4 A1.7 1.7 0 0 1 22.3 44.4 Z"/>
    <path d="M22.3 37 A1.7 1.7 0 0 1 25.7 37 L25.7 44.4 A1.7 1.7 0 0 1 22.3 44.4 Z"/>
    </g>`,
  line: `
    <g data-part="arms">
    <path class="s" d="M15 9 A9 6.4 0 0 1 33 9 C35 17 33 25 26 36 L24.6 33 C29 25 29.4 18 27.6 12 H20.4 C18.6 18 19 25 23.4 33 L22 36 C15 25 13 17 15 9 Z"/>
    </g>
    <g data-part="splinter">
    <path class="s ac" d="M22.3 37 A1.7 1.7 0 0 1 25.7 37 L25.7 44.4 A1.7 1.7 0 0 1 22.3 44.4 Z"/>
    </g>`,
  pen: { 0: [20.6, 7.4], 1: "M24 36.8 L24 44.6" },
  parts: { arms: null, splinter: null },
  motion: [
    { verb: "pop", part: "arms", scale: 0.94, sfx: "snip" },
    { verb: "slide", part: "splinter", by: [0, -3], hold: 50, sfx: "none", delay: 120 },
  ],
};
