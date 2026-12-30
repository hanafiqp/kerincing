// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "meteor", label: "Meteor", group: "Weather", story: "Streaks across the sky", color: "#FF7A2F", accent: "#FFBE1F",
  body: "stone", size: 2,
  glass: { front: ["rock"], back: ["tail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tail">
    <path class="sh" d="M42.6 3.4 L24 16 L33 25 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M42.6 3.4 L24 16 L33 25 Z" fill="#FFBE1F"/>
    <path class="sh" d="M26.86 4.21 A1.8 1.8 0 0 1 29.14 6.99 L18.14 15.99 A1.8 1.8 0 0 1 15.86 13.21 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M26.86 4.21 A1.8 1.8 0 0 1 29.14 6.99 L18.14 15.99 A1.8 1.8 0 0 1 15.86 13.21 Z" fill="#FFBE1F"/>
    <path class="sh" d="M41.01 18.86 A1.8 1.8 0 0 1 43.79 21.14 L34.79 32.14 A1.8 1.8 0 0 1 32.01 29.86 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M41.01 18.86 A1.8 1.8 0 0 1 43.79 21.14 L34.79 32.14 A1.8 1.8 0 0 1 32.01 29.86 Z" fill="#FFBE1F"/>
    </g>
    <g data-part="rock">
    <path class="sh" d="M4.6 30.4 A13 13 0 1 0 30.6 30.4 A13 13 0 1 0 4.6 30.4 Z" fill="#c15f2f" transform="translate(0 1.6)"/>
    <path d="M4.6 30.4 A13 13 0 1 0 30.6 30.4 A13 13 0 1 0 4.6 30.4 Z" fill="#FF7A2F"/>
    <circle cx="14" cy="27" r="2.6" fill="#c15f2f"/>
    <circle cx="21.4" cy="33.4" r="2.2" fill="#c15f2f"/>
    <circle cx="14.6" cy="36" r="1.6" fill="#c15f2f"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tail">
    <path class="gap" d="M42.6 3.4 L24 16 L33 25 Z"/>
    <path d="M42.6 3.4 L24 16 L33 25 Z"/>
    <path class="gap" d="M26.86 4.21 A1.8 1.8 0 0 1 29.14 6.99 L18.14 15.99 A1.8 1.8 0 0 1 15.86 13.21 Z"/>
    <path d="M26.86 4.21 A1.8 1.8 0 0 1 29.14 6.99 L18.14 15.99 A1.8 1.8 0 0 1 15.86 13.21 Z"/>
    <path class="gap" d="M41.01 18.86 A1.8 1.8 0 0 1 43.79 21.14 L34.79 32.14 A1.8 1.8 0 0 1 32.01 29.86 Z"/>
    <path d="M41.01 18.86 A1.8 1.8 0 0 1 43.79 21.14 L34.79 32.14 A1.8 1.8 0 0 1 32.01 29.86 Z"/>
    </g>
    <g data-part="rock">
    <path class="gap" d="M4.6 30.4 A13 13 0 1 0 30.6 30.4 A13 13 0 1 0 4.6 30.4 Z"/>
    <path d="M4.6 30.4 A13 13 0 1 0 30.6 30.4 A13 13 0 1 0 4.6 30.4 Z"/>
    <circle class="ko" cx="14" cy="27" r="2.6"/>
    <circle class="ko" cx="21.4" cy="33.4" r="2.2"/>
    <circle class="ko" cx="14.6" cy="36" r="1.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tail">
    <path class="s ac" d="M42.6 3.4 L24 16 L33 25 Z"/>
    <path class="s ac" d="M26.86 4.21 A1.8 1.8 0 0 1 29.14 6.99 L18.14 15.99 A1.8 1.8 0 0 1 15.86 13.21 Z"/>
    <path class="s ac" d="M41.01 18.86 A1.8 1.8 0 0 1 43.79 21.14 L34.79 32.14 A1.8 1.8 0 0 1 32.01 29.86 Z"/>
    </g>
    <g data-part="rock">
    <path class="s" d="M4.6 30.4 A13 13 0 1 0 30.6 30.4 A13 13 0 1 0 4.6 30.4 Z"/>
    <circle class="dot" cx="14" cy="27" r="2.21"/>
    <circle class="dot" cx="21.4" cy="33.4" r="1.87"/>
    <circle class="dot" cx="14.6" cy="36" r="1.36"/>
    </g>
    </g>`,
  pen: { 0: [50.6, 6.2], 1: "M28.23 5.41 L16.77 14.79", 2: "M42.59 19.77 L33.21 31.23", 3: [27.8, 6.2] },
  parts: { all: null, tail: "all", rock: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-3.4, 3.4], hold: 80, sfx: "jet" },
  ],
};
