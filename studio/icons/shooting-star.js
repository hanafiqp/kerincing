// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shooting-star", label: "Shooting star", group: "Space", story: "Streaks by: make a wish", color: "#FFB92E", accent: "#8B7BFF",
  body: "glass", size: 0.6,
  glass: { front: ["star"], back: ["trail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="trail">
    <path class="sh" d="M43.6 4 L13.6 17 L29 34 Z" fill="#6b60c9" transform="translate(0 1.6)"/>
    <path d="M43.6 4 L13.6 17 L29 34 Z" fill="#8B7BFF"/>
    </g>
    <g data-part="star">
    <path class="sh" d="M17.6 17.2 L21.83 25.78 L31.3 27.15 L24.45 33.82 L26.06 43.25 L17.6 38.8 L9.14 43.25 L10.75 33.82 L3.9 27.15 L13.37 25.78 Z" fill="#c18e2f" transform="translate(0 1.6)"/>
    <path d="M17.6 17.2 L21.83 25.78 L31.3 27.15 L24.45 33.82 L26.06 43.25 L17.6 38.8 L9.14 43.25 L10.75 33.82 L3.9 27.15 L13.37 25.78 Z" fill="#FFB92E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="trail">
    <path class="gap" d="M43.6 4 L13.6 17 L29 34 Z"/>
    <path d="M43.6 4 L13.6 17 L29 34 Z"/>
    </g>
    <g data-part="star">
    <path class="gap" d="M17.6 17.2 L21.83 25.78 L31.3 27.15 L24.45 33.82 L26.06 43.25 L17.6 38.8 L9.14 43.25 L10.75 33.82 L3.9 27.15 L13.37 25.78 Z"/>
    <path d="M17.6 17.2 L21.83 25.78 L31.3 27.15 L24.45 33.82 L26.06 43.25 L17.6 38.8 L9.14 43.25 L10.75 33.82 L3.9 27.15 L13.37 25.78 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="trail">
    <path class="s ac" d="M43.6 4 L13.6 17 L29 34 Z"/>
    </g>
    <g data-part="star">
    <path class="s" d="M17.6 17.2 L21.83 25.78 L31.3 27.15 L24.45 33.82 L26.06 43.25 L17.6 38.8 L9.14 43.25 L10.75 33.82 L3.9 27.15 L13.37 25.78 Z"/>
    </g>
    </g>`,
  pen: { 0: [74.6, 6.4] },
  parts: { all: null, trail: "all", star: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-4, 3.4], hold: 80, sfx: "sparkle" },
  ],
};
