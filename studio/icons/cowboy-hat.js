// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cowboy-hat", label: "Cowboy hat", group: "Jewelry & extras", story: "Tips to the lady", color: "#A9683A", accent: "#FFBE2E",
  body: "leather", size: 0.3,
  glass: { front: ["brim"], back: ["crown"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="brim">
    <path class="sh" d="M3 22 C5 18 9 19 11 24 C16 30 32 30 37 24 C39 19 43 18 45 22 C45 33 36 40 24 40 C12 40 3 33 3 22 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M3 22 C5 18 9 19 11 24 C16 30 32 30 37 24 C39 19 43 18 45 22 C45 33 36 40 24 40 C12 40 3 33 3 22 Z" fill="#A9683A"/>
    </g>
    <g data-part="crown">
    <path class="sh" d="M13 27 C13 17 14 8 19 8 C21 8 22 10 24 10 C26 10 27 8 29 8 C34 8 35 17 35 27 C30 30.4 18 30.4 13 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13 27 C13 17 14 8 19 8 C21 8 22 10 24 10 C26 10 27 8 29 8 C34 8 35 17 35 27 C30 30.4 18 30.4 13 27 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="brim">
    <path class="gap" d="M3 22 C5 18 9 19 11 24 C16 30 32 30 37 24 C39 19 43 18 45 22 C45 33 36 40 24 40 C12 40 3 33 3 22 Z"/>
    <path d="M3 22 C5 18 9 19 11 24 C16 30 32 30 37 24 C39 19 43 18 45 22 C45 33 36 40 24 40 C12 40 3 33 3 22 Z"/>
    </g>
    <g data-part="crown">
    <path class="gap" d="M13 27 C13 17 14 8 19 8 C21 8 22 10 24 10 C26 10 27 8 29 8 C34 8 35 17 35 27 C30 30.4 18 30.4 13 27 Z"/>
    <path d="M13 27 C13 17 14 8 19 8 C21 8 22 10 24 10 C26 10 27 8 29 8 C34 8 35 17 35 27 C30 30.4 18 30.4 13 27 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="brim">
    <path class="s" d="M3 22 C5 18 9 19 11 24 C16 30 32 30 37 24 C39 19 43 18 45 22 C45 33 36 40 24 40 C12 40 3 33 3 22 Z"/>
    </g>
    <g data-part="crown">
    <path class="s ac" d="M13 27 C13 17 14 8 19 8 C21 8 22 10 24 10 C26 10 27 8 29 8 C34 8 35 17 35 27 C30 30.4 18 30.4 13 27 Z"/>
    </g>
    </g>`,
  pen: { 0: [52.4, 7.4], 1: [36.8, 6.2] },
  parts: { all: null, brim: "all", crown: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], amp: -9, cycles: 2, tone: "none", sfx: "swoosh" },
  ],
};
