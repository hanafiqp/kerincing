// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "goose", label: "Goose", group: "More animals", story: "Chases you out of the park", color: "#A3B1CC", accent: "#FF8A3D",
  body: "creature", size: 1,
  glass: { front: ["body"], back: ["feet", "beak"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="feet">
    <path class="sh" d="M19.3 38 A1.7 1.7 0 0 1 22.7 38 L22.7 44 A1.7 1.7 0 0 1 19.3 44 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19.3 38 A1.7 1.7 0 0 1 22.7 38 L22.7 44 A1.7 1.7 0 0 1 19.3 44 Z" fill="#FF8A3D"/>
    <path class="sh" d="M28.3 38 A1.7 1.7 0 0 1 31.7 38 L31.7 44 A1.7 1.7 0 0 1 28.3 44 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M28.3 38 A1.7 1.7 0 0 1 31.7 38 L31.7 44 A1.7 1.7 0 0 1 28.3 44 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="beak">
    <path class="sh" d="M10 9 L2.6 13.6 L11 15.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10 9 L2.6 13.6 L11 15.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9 11 A6.4 6.4 0 0 1 21.6 10 C22 18 20 21 23 24 C29 19 38 20 45 18 C45 31 38 39.6 27 39.6 C17 39.6 11 34 12 26 C13 21 14.6 20 14 16.4 C11.6 16 9.4 14 9 11 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M9 11 A6.4 6.4 0 0 1 21.6 10 C22 18 20 21 23 24 C29 19 38 20 45 18 C45 31 38 39.6 27 39.6 C17 39.6 11 34 12 26 C13 21 14.6 20 14 16.4 C11.6 16 9.4 14 9 11 Z" fill="#A3B1CC"/>
    <path d="M27 28 L36 27.4" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="15" cy="9.8" r="1.6" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="feet">
    <path class="gap" d="M19.3 38 A1.7 1.7 0 0 1 22.7 38 L22.7 44 A1.7 1.7 0 0 1 19.3 44 Z"/>
    <path d="M19.3 38 A1.7 1.7 0 0 1 22.7 38 L22.7 44 A1.7 1.7 0 0 1 19.3 44 Z"/>
    <path class="gap" d="M28.3 38 A1.7 1.7 0 0 1 31.7 38 L31.7 44 A1.7 1.7 0 0 1 28.3 44 Z"/>
    <path d="M28.3 38 A1.7 1.7 0 0 1 31.7 38 L31.7 44 A1.7 1.7 0 0 1 28.3 44 Z"/>
    </g>
    <g data-part="beak">
    <path class="gap" d="M10 9 L2.6 13.6 L11 15.4 Z"/>
    <path d="M10 9 L2.6 13.6 L11 15.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9 11 A6.4 6.4 0 0 1 21.6 10 C22 18 20 21 23 24 C29 19 38 20 45 18 C45 31 38 39.6 27 39.6 C17 39.6 11 34 12 26 C13 21 14.6 20 14 16.4 C11.6 16 9.4 14 9 11 Z"/>
    <path d="M9 11 A6.4 6.4 0 0 1 21.6 10 C22 18 20 21 23 24 C29 19 38 20 45 18 C45 31 38 39.6 27 39.6 C17 39.6 11 34 12 26 C13 21 14.6 20 14 16.4 C11.6 16 9.4 14 9 11 Z"/>
    <path class="ko" d="M27.01 28.11 Q27.1 29.51 28.5 29.42 L34.7 29 Q36.1 28.91 36.01 27.51 L35.99 27.29 Q35.9 25.89 34.5 25.98 L28.3 26.4 Q26.9 26.49 26.99 27.89 Z"/>
    <circle class="ko" cx="15" cy="9.8" r="1.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="feet">
    <path class="s ac" d="M19.3 38 A1.7 1.7 0 0 1 22.7 38 L22.7 44 A1.7 1.7 0 0 1 19.3 44 Z"/>
    <path class="s ac" d="M28.3 38 A1.7 1.7 0 0 1 31.7 38 L31.7 44 A1.7 1.7 0 0 1 28.3 44 Z"/>
    </g>
    <g data-part="beak">
    <path class="s ac" d="M10 9 L2.6 13.6 L11 15.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9 11 A6.4 6.4 0 0 1 21.6 10 C22 18 20 21 23 24 C29 19 38 20 45 18 C45 31 38 39.6 27 39.6 C17 39.6 11 34 12 26 C13 21 14.6 20 14 16.4 C11.6 16 9.4 14 9 11 Z"/>
    <path d="M27 28 L36 27.4"/>
    <circle class="dot" cx="15" cy="9.8" r="1.36"/>
    </g>
    </g>`,
  pen: { 0: "M21 37.8 L21 44.2", 1: "M30 37.8 L30 44.2", 3: [37.4, 7.4] },
  parts: { all: null, feet: "all", beak: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-3, 0], hold: 50, sfx: "horn" },
  ],
};
