// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "villa", label: "Villa", group: "Sights", story: "Pool in front", color: "#FF8A3D", accent: "#38A8F0",
  body: "stone", size: 5,
  glass: { front: ["house"], back: ["pool", "roof"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pool">
    <path class="sh" d="M7.6 34.4 H40.4 A3.6 3.6 0 0 1 44 38 V40.8 A3.6 3.6 0 0 1 40.4 44.4 H7.6 A3.6 3.6 0 0 1 4 40.8 V38 A3.6 3.6 0 0 1 7.6 34.4 Z" fill="#2e82be" transform="translate(0 1.6)"/>
    <path d="M7.6 34.4 H40.4 A3.6 3.6 0 0 1 44 38 V40.8 A3.6 3.6 0 0 1 40.4 44.4 H7.6 A3.6 3.6 0 0 1 4 40.8 V38 A3.6 3.6 0 0 1 7.6 34.4 Z" fill="#38A8F0"/>
    <path d="M11 39.4 L18 39.4 M27 39.4 L37 39.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="roof">
    <path class="sh" d="M6 7 H42 A2.6 2.6 0 0 1 44.6 9.6 V11.4 A2.6 2.6 0 0 1 42 14 H6 A2.6 2.6 0 0 1 3.4 11.4 V9.6 A2.6 2.6 0 0 1 6 7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M6 7 H42 A2.6 2.6 0 0 1 44.6 9.6 V11.4 A2.6 2.6 0 0 1 42 14 H6 A2.6 2.6 0 0 1 3.4 11.4 V9.6 A2.6 2.6 0 0 1 6 7 Z" fill="#FF5263"/>
    </g>
    <g data-part="house">
    <path class="sh" d="M9 13 H39 A2 2 0 0 1 41 15 V31 A2 2 0 0 1 39 33 H9 A2 2 0 0 1 7 31 V15 A2 2 0 0 1 9 13 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9 13 H39 A2 2 0 0 1 41 15 V31 A2 2 0 0 1 39 33 H9 A2 2 0 0 1 7 31 V15 A2 2 0 0 1 9 13 Z" fill="#FF8A3D"/>
    <path d="M13.4 18 H20 A1.4 1.4 0 0 1 21.4 19.4 V31.6 A1.4 1.4 0 0 1 20 33 H13.4 A1.4 1.4 0 0 1 12 31.6 V19.4 A1.4 1.4 0 0 1 13.4 18 Z" fill="#ffe5d4"/>
    <path d="M27.4 18 H34.6 A1.4 1.4 0 0 1 36 19.4 V24.6 A1.4 1.4 0 0 1 34.6 26 H27.4 A1.4 1.4 0 0 1 26 24.6 V19.4 A1.4 1.4 0 0 1 27.4 18 Z" fill="#ffe5d4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pool">
    <path class="gap" d="M7.6 34.4 H40.4 A3.6 3.6 0 0 1 44 38 V40.8 A3.6 3.6 0 0 1 40.4 44.4 H7.6 A3.6 3.6 0 0 1 4 40.8 V38 A3.6 3.6 0 0 1 7.6 34.4 Z"/>
    <path d="M7.6 34.4 H40.4 A3.6 3.6 0 0 1 44 38 V40.8 A3.6 3.6 0 0 1 40.4 44.4 H7.6 A3.6 3.6 0 0 1 4 40.8 V38 A3.6 3.6 0 0 1 7.6 34.4 Z"/>
    <path class="ko" d="M11 39.5 Q11 40.8 12.3 40.8 L16.7 40.8 Q18 40.8 18 39.5 L18 39.3 Q18 38 16.7 38 L12.3 38 Q11 38 11 39.3 Z"/>
    <path class="ko" d="M27 39.5 Q27 40.8 28.3 40.8 L35.7 40.8 Q37 40.8 37 39.5 L37 39.3 Q37 38 35.7 38 L28.3 38 Q27 38 27 39.3 Z"/>
    </g>
    <g data-part="roof">
    <path class="gap" d="M6 7 H42 A2.6 2.6 0 0 1 44.6 9.6 V11.4 A2.6 2.6 0 0 1 42 14 H6 A2.6 2.6 0 0 1 3.4 11.4 V9.6 A2.6 2.6 0 0 1 6 7 Z"/>
    <path d="M6 7 H42 A2.6 2.6 0 0 1 44.6 9.6 V11.4 A2.6 2.6 0 0 1 42 14 H6 A2.6 2.6 0 0 1 3.4 11.4 V9.6 A2.6 2.6 0 0 1 6 7 Z"/>
    </g>
    <g data-part="house">
    <path class="gap" d="M9 13 H39 A2 2 0 0 1 41 15 V31 A2 2 0 0 1 39 33 H9 A2 2 0 0 1 7 31 V15 A2 2 0 0 1 9 13 Z"/>
    <path d="M9 13 H39 A2 2 0 0 1 41 15 V31 A2 2 0 0 1 39 33 H9 A2 2 0 0 1 7 31 V15 A2 2 0 0 1 9 13 Z"/>
    <path class="ko" d="M13.4 18 H20 A1.4 1.4 0 0 1 21.4 19.4 V31.6 A1.4 1.4 0 0 1 20 33 H13.4 A1.4 1.4 0 0 1 12 31.6 V19.4 A1.4 1.4 0 0 1 13.4 18 Z"/>
    <path class="ko" d="M27.4 18 H34.6 A1.4 1.4 0 0 1 36 19.4 V24.6 A1.4 1.4 0 0 1 34.6 26 H27.4 A1.4 1.4 0 0 1 26 24.6 V19.4 A1.4 1.4 0 0 1 27.4 18 Z"/>
    </g>`,
  line: `
    <g data-part="pool">
    <path class="s ac" d="M7.6 34.4 H40.4 A3.6 3.6 0 0 1 44 38 V40.8 A3.6 3.6 0 0 1 40.4 44.4 H7.6 A3.6 3.6 0 0 1 4 40.8 V38 A3.6 3.6 0 0 1 7.6 34.4 Z"/>
    <path d="M11 39.4 L18 39.4 M27 39.4 L37 39.4"/>
    </g>
    <g data-part="roof">
    <path class="s ac" d="M6 7 H42 A2.6 2.6 0 0 1 44.6 9.6 V11.4 A2.6 2.6 0 0 1 42 14 H6 A2.6 2.6 0 0 1 3.4 11.4 V9.6 A2.6 2.6 0 0 1 6 7 Z"/>
    </g>
    <g data-part="house">
    <path class="s" d="M9 13 H39 A2 2 0 0 1 41 15 V31 A2 2 0 0 1 39 33 H9 A2 2 0 0 1 7 31 V15 A2 2 0 0 1 9 13 Z"/>
    <path class="s lt" d="M13.4 18 H20 A1.4 1.4 0 0 1 21.4 19.4 V31.6 A1.4 1.4 0 0 1 20 33 H13.4 A1.4 1.4 0 0 1 12 31.6 V19.4 A1.4 1.4 0 0 1 13.4 18 Z"/>
    <path class="s lt" d="M27.4 18 H34.6 A1.4 1.4 0 0 1 36 19.4 V24.6 A1.4 1.4 0 0 1 34.6 26 H27.4 A1.4 1.4 0 0 1 26 24.6 V19.4 A1.4 1.4 0 0 1 27.4 18 Z"/>
    </g>`,
  pen: { 0: [48.8, 6.7], 2: "M4.7 10.5 L43.3 10.5", 3: [35, 7.2] },
  parts: { pool: null, roof: null, house: null },
  motion: [
    { verb: "slide", part: "pool", by: [2.4, 0], hold: 50, sfx: "water" },
    { verb: "press", part: "roof", depth: 1.2, sfx: "none" },
  ],
};
