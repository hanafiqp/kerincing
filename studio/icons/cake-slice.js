// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cake-slice", label: "Cake slice", group: "Food", story: "Slides onto a plate", color: "#FF5C93", accent: "#FF5263",
  body: "food", size: 0.6,
  glass: { front: ["cake"], back: ["plate", "cherry"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M5.6 45.2 A2.2 2.2 0 0 1 5.6 40.8 L42.4 40.8 A2.2 2.2 0 0 1 42.4 45.2 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M5.6 45.2 A2.2 2.2 0 0 1 5.6 40.8 L42.4 40.8 A2.2 2.2 0 0 1 42.4 45.2 Z" fill="#4A90FF"/>
    </g>
    <g data-part="cake">
    <path class="sh" d="M5 22 L34 10 C40 11 43.4 15.6 43.4 22 V37 A2.4 2.4 0 0 1 41 39.4 H7.4 A2.4 2.4 0 0 1 5 37 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M5 22 L34 10 C40 11 43.4 15.6 43.4 22 V37 A2.4 2.4 0 0 1 41 39.4 H7.4 A2.4 2.4 0 0 1 5 37 Z" fill="#FF5C93"/>
    <path d="M5 27.4 H43.4 V31.4 H5 Z" fill="#ffdbe7"/>
    </g>
    <g data-part="cherry">
    <path class="sh" d="M25.2 8.6 A4.8 4.8 0 1 0 34.8 8.6 A4.8 4.8 0 1 0 25.2 8.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25.2 8.6 A4.8 4.8 0 1 0 34.8 8.6 A4.8 4.8 0 1 0 25.2 8.6 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M5.6 45.2 A2.2 2.2 0 0 1 5.6 40.8 L42.4 40.8 A2.2 2.2 0 0 1 42.4 45.2 Z"/>
    <path d="M5.6 45.2 A2.2 2.2 0 0 1 5.6 40.8 L42.4 40.8 A2.2 2.2 0 0 1 42.4 45.2 Z"/>
    </g>
    <g data-part="cake">
    <path class="gap" d="M5 22 L34 10 C40 11 43.4 15.6 43.4 22 V37 A2.4 2.4 0 0 1 41 39.4 H7.4 A2.4 2.4 0 0 1 5 37 Z"/>
    <path d="M5 22 L34 10 C40 11 43.4 15.6 43.4 22 V37 A2.4 2.4 0 0 1 41 39.4 H7.4 A2.4 2.4 0 0 1 5 37 Z"/>
    <path class="ko" d="M5 27.4 H43.4 V31.4 H5 Z"/>
    </g>
    <g data-part="cherry">
    <path class="gap" d="M25.2 8.6 A4.8 4.8 0 1 0 34.8 8.6 A4.8 4.8 0 1 0 25.2 8.6 Z"/>
    <path d="M25.2 8.6 A4.8 4.8 0 1 0 34.8 8.6 A4.8 4.8 0 1 0 25.2 8.6 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M5.6 45.2 A2.2 2.2 0 0 1 5.6 40.8 L42.4 40.8 A2.2 2.2 0 0 1 42.4 45.2 Z"/>
    </g>
    <g data-part="cake">
    <path class="s" d="M5 22 L34 10 C40 11 43.4 15.6 43.4 22 V37 A2.4 2.4 0 0 1 41 39.4 H7.4 A2.4 2.4 0 0 1 5 37 Z"/>
    <path class="s lt" d="M5 27.4 H43.4 V31.4 H5 Z"/>
    </g>
    <g data-part="cherry">
    <path class="s ac" d="M25.2 8.6 A4.8 4.8 0 1 0 34.8 8.6 A4.8 4.8 0 1 0 25.2 8.6 Z"/>
    </g>`,
  pen: { 0: "M4.9 43 L43.1 43", 1: [39.8, 7.4], 2: "M6.3 29.4 L42.1 29.4" },
  parts: { plate: null, cake: null, cherry: null },
  motion: [
    { verb: "slide", part: "cake", by: [0, -3], hold: 50, sfx: "squish" },
    { verb: "slide", part: "cherry", by: [0, -5], hold: 50, sfx: "none", delay: 40 },
  ],
};
