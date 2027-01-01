// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "slug", label: "Slug", group: "Insects & small animals", story: "Left the house at home", color: "#9AB85A", accent: "#6E8C34",
  body: "creature", size: 0.1,
  glass: { front: ["body"], back: ["trail", "horns"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="trail">
    <path class="sh" d="M4 44.5 A1.9 1.9 0 0 1 4 40.7 L30 40.7 A1.9 1.9 0 0 1 30 44.5 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M4 44.5 A1.9 1.9 0 0 1 4 40.7 L30 40.7 A1.9 1.9 0 0 1 30 44.5 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="horns">
    <path class="sh" d="M35.1 19.99 Q36.59 19.87 36.47 18.37 L35.72 9.36 Q35.59 7.87 34.1 7.99 L33.9 8.01 Q32.41 8.13 32.53 9.63 L33.28 18.64 Q33.41 20.13 34.9 20.01 Z" fill="#566d33" transform="translate(0 1.6)"/>
    <path d="M35.1 19.99 Q36.59 19.87 36.47 18.37 L35.72 9.36 Q35.59 7.87 34.1 7.99 L33.9 8.01 Q32.41 8.13 32.53 9.63 L33.28 18.64 Q33.41 20.13 34.9 20.01 Z" fill="#6E8C34"/>
    <path class="sh" d="M40.1 20.03 Q41.54 20.42 41.94 18.97 L44.15 10.87 Q44.54 9.42 43.1 9.03 L42.9 8.97 Q41.46 8.58 41.06 10.03 L38.85 18.13 Q38.46 19.58 39.9 19.97 Z" fill="#566d33" transform="translate(0 1.6)"/>
    <path d="M40.1 20.03 Q41.54 20.42 41.94 18.97 L44.15 10.87 Q44.54 9.42 43.1 9.03 L42.9 8.97 Q41.46 8.58 41.06 10.03 L38.85 18.13 Q38.46 19.58 39.9 19.97 Z" fill="#6E8C34"/>
    <path class="sh" d="M31.2 7 A2.8 2.8 0 1 0 36.8 7 A2.8 2.8 0 1 0 31.2 7 Z" fill="#566d33" transform="translate(0 1.6)"/>
    <path d="M31.2 7 A2.8 2.8 0 1 0 36.8 7 A2.8 2.8 0 1 0 31.2 7 Z" fill="#6E8C34"/>
    <path class="sh" d="M40.6 8 A2.8 2.8 0 1 0 46.2 8 A2.8 2.8 0 1 0 40.6 8 Z" fill="#566d33" transform="translate(0 1.6)"/>
    <path d="M40.6 8 A2.8 2.8 0 1 0 46.2 8 A2.8 2.8 0 1 0 40.6 8 Z" fill="#6E8C34"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M3 38 C8 34 14 24 23 24 C28 24 29 22 31 19 C34 15 43 16 44.6 22 C46 30 41 38.6 33 38.6 H5 C3 39 2 38.6 3 38 Z" fill="#768d4f" transform="translate(0 1.6)"/>
    <path d="M3 38 C8 34 14 24 23 24 C28 24 29 22 31 19 C34 15 43 16 44.6 22 C46 30 41 38.6 33 38.6 H5 C3 39 2 38.6 3 38 Z" fill="#9AB85A"/>
    <circle cx="18" cy="31" r="1.8" fill="#fff"/>
    <circle cx="25" cy="30" r="1.8" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="trail">
    <path class="gap" d="M4 44.5 A1.9 1.9 0 0 1 4 40.7 L30 40.7 A1.9 1.9 0 0 1 30 44.5 Z"/>
    <path d="M4 44.5 A1.9 1.9 0 0 1 4 40.7 L30 40.7 A1.9 1.9 0 0 1 30 44.5 Z"/>
    </g>
    <g data-part="horns">
    <path class="gap" d="M35.1 19.99 Q36.59 19.87 36.47 18.37 L35.72 9.36 Q35.59 7.87 34.1 7.99 L33.9 8.01 Q32.41 8.13 32.53 9.63 L33.28 18.64 Q33.41 20.13 34.9 20.01 Z"/>
    <path d="M35.1 19.99 Q36.59 19.87 36.47 18.37 L35.72 9.36 Q35.59 7.87 34.1 7.99 L33.9 8.01 Q32.41 8.13 32.53 9.63 L33.28 18.64 Q33.41 20.13 34.9 20.01 Z"/>
    <path class="gap" d="M40.1 20.03 Q41.54 20.42 41.94 18.97 L44.15 10.87 Q44.54 9.42 43.1 9.03 L42.9 8.97 Q41.46 8.58 41.06 10.03 L38.85 18.13 Q38.46 19.58 39.9 19.97 Z"/>
    <path d="M40.1 20.03 Q41.54 20.42 41.94 18.97 L44.15 10.87 Q44.54 9.42 43.1 9.03 L42.9 8.97 Q41.46 8.58 41.06 10.03 L38.85 18.13 Q38.46 19.58 39.9 19.97 Z"/>
    <path class="gap" d="M31.2 7 A2.8 2.8 0 1 0 36.8 7 A2.8 2.8 0 1 0 31.2 7 Z"/>
    <path d="M31.2 7 A2.8 2.8 0 1 0 36.8 7 A2.8 2.8 0 1 0 31.2 7 Z"/>
    <path class="gap" d="M40.6 8 A2.8 2.8 0 1 0 46.2 8 A2.8 2.8 0 1 0 40.6 8 Z"/>
    <path d="M40.6 8 A2.8 2.8 0 1 0 46.2 8 A2.8 2.8 0 1 0 40.6 8 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M3 38 C8 34 14 24 23 24 C28 24 29 22 31 19 C34 15 43 16 44.6 22 C46 30 41 38.6 33 38.6 H5 C3 39 2 38.6 3 38 Z"/>
    <path d="M3 38 C8 34 14 24 23 24 C28 24 29 22 31 19 C34 15 43 16 44.6 22 C46 30 41 38.6 33 38.6 H5 C3 39 2 38.6 3 38 Z"/>
    <circle class="ko" cx="18" cy="31" r="1.8"/>
    <circle class="ko" cx="25" cy="30" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="trail">
    <path class="s ac" d="M4 44.5 A1.9 1.9 0 0 1 4 40.7 L30 40.7 A1.9 1.9 0 0 1 30 44.5 Z"/>
    </g>
    <g data-part="horns">
    <path class="s ac" d="M35.1 19.99 Q36.59 19.87 36.47 18.37 L35.72 9.36 Q35.59 7.87 34.1 7.99 L33.9 8.01 Q32.41 8.13 32.53 9.63 L33.28 18.64 Q33.41 20.13 34.9 20.01 Z"/>
    <path class="s ac" d="M40.1 20.03 Q41.54 20.42 41.94 18.97 L44.15 10.87 Q44.54 9.42 43.1 9.03 L42.9 8.97 Q41.46 8.58 41.06 10.03 L38.85 18.13 Q38.46 19.58 39.9 19.97 Z"/>
    <path class="s ac" d="M31.2 7 A2.8 2.8 0 1 0 36.8 7 A2.8 2.8 0 1 0 31.2 7 Z"/>
    <path class="s ac" d="M40.6 8 A2.8 2.8 0 1 0 46.2 8 A2.8 2.8 0 1 0 40.6 8 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M3 38 C8 34 14 24 23 24 C28 24 29 22 31 19 C34 15 43 16 44.6 22 C46 30 41 38.6 33 38.6 H5 C3 39 2 38.6 3 38 Z"/>
    <circle class="dot" cx="18" cy="31" r="1.53"/>
    <circle class="dot" cx="25" cy="30" r="1.53"/>
    </g>
    </g>`,
  pen: { 0: "M3.6 42.6 L30.4 42.6", 1: "M35 20 L34 8", 2: "M40 20 L43 9", 5: [54.2, 7.3] },
  parts: { all: null, trail: "all", horns: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3, 0], hold: 160, sfx: "squish" },
  ],
};
