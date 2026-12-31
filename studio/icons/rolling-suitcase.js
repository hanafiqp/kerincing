// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rolling-suitcase", label: "Rolling suitcase", group: "Trips", story: "Wheels rattle over the tiles", color: "#FF8A3D", accent: "#7C8DB5",
  body: "plastic", size: 1.6,
  glass: { front: ["body"], back: ["handle", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M16.8 15 Q18.8 15 18.8 13 L18.8 8.8 Q18.8 6.8 20.8 6.8 L27.2 6.8 Q29.2 6.8 29.2 8.8 L29.2 13 Q29.2 15 31.2 15 L31.6 15 Q33.6 15 33.6 13 L33.6 4.4 Q33.6 2.4 31.6 2.4 L16.4 2.4 Q14.4 2.4 14.4 4.4 L14.4 13 Q14.4 15 16.4 15 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.8 15 Q18.8 15 18.8 13 L18.8 8.8 Q18.8 6.8 20.8 6.8 L27.2 6.8 Q29.2 6.8 29.2 8.8 L29.2 13 Q29.2 15 31.2 15 L31.6 15 Q33.6 15 33.6 13 L33.6 4.4 Q33.6 2.4 31.6 2.4 L16.4 2.4 Q14.4 2.4 14.4 4.4 L14.4 13 Q14.4 15 16.4 15 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M11.2 41.6 A3.8 3.8 0 1 0 18.8 41.6 A3.8 3.8 0 1 0 11.2 41.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11.2 41.6 A3.8 3.8 0 1 0 18.8 41.6 A3.8 3.8 0 1 0 11.2 41.6 Z" fill="#7C8DB5"/>
    <path class="sh" d="M29.2 41.6 A3.8 3.8 0 1 0 36.8 41.6 A3.8 3.8 0 1 0 29.2 41.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M29.2 41.6 A3.8 3.8 0 1 0 36.8 41.6 A3.8 3.8 0 1 0 29.2 41.6 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M13 12.4 H35 A5 5 0 0 1 40 17.4 V34.4 A5 5 0 0 1 35 39.4 H13 A5 5 0 0 1 8 34.4 V17.4 A5 5 0 0 1 13 12.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 12.4 H35 A5 5 0 0 1 40 17.4 V34.4 A5 5 0 0 1 35 39.4 H13 A5 5 0 0 1 8 34.4 V17.4 A5 5 0 0 1 13 12.4 Z" fill="#FF8A3D"/>
    <path d="M17 19 L17 33 M24 19 L24 33 M31 19 L31 33" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M16.8 15 Q18.8 15 18.8 13 L18.8 8.8 Q18.8 6.8 20.8 6.8 L27.2 6.8 Q29.2 6.8 29.2 8.8 L29.2 13 Q29.2 15 31.2 15 L31.6 15 Q33.6 15 33.6 13 L33.6 4.4 Q33.6 2.4 31.6 2.4 L16.4 2.4 Q14.4 2.4 14.4 4.4 L14.4 13 Q14.4 15 16.4 15 Z"/>
    <path d="M16.8 15 Q18.8 15 18.8 13 L18.8 8.8 Q18.8 6.8 20.8 6.8 L27.2 6.8 Q29.2 6.8 29.2 8.8 L29.2 13 Q29.2 15 31.2 15 L31.6 15 Q33.6 15 33.6 13 L33.6 4.4 Q33.6 2.4 31.6 2.4 L16.4 2.4 Q14.4 2.4 14.4 4.4 L14.4 13 Q14.4 15 16.4 15 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M11.2 41.6 A3.8 3.8 0 1 0 18.8 41.6 A3.8 3.8 0 1 0 11.2 41.6 Z"/>
    <path d="M11.2 41.6 A3.8 3.8 0 1 0 18.8 41.6 A3.8 3.8 0 1 0 11.2 41.6 Z"/>
    <path class="gap" d="M29.2 41.6 A3.8 3.8 0 1 0 36.8 41.6 A3.8 3.8 0 1 0 29.2 41.6 Z"/>
    <path d="M29.2 41.6 A3.8 3.8 0 1 0 36.8 41.6 A3.8 3.8 0 1 0 29.2 41.6 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M13 12.4 H35 A5 5 0 0 1 40 17.4 V34.4 A5 5 0 0 1 35 39.4 H13 A5 5 0 0 1 8 34.4 V17.4 A5 5 0 0 1 13 12.4 Z"/>
    <path d="M13 12.4 H35 A5 5 0 0 1 40 17.4 V34.4 A5 5 0 0 1 35 39.4 H13 A5 5 0 0 1 8 34.4 V17.4 A5 5 0 0 1 13 12.4 Z"/>
    <path class="ko" d="M16.88 19 Q15.38 19 15.38 20.5 L15.38 31.5 Q15.38 33 16.88 33 L17.12 33 Q18.62 33 18.62 31.5 L18.62 20.5 Q18.62 19 17.12 19 Z"/>
    <path class="ko" d="M23.88 19 Q22.38 19 22.38 20.5 L22.38 31.5 Q22.38 33 23.88 33 L24.12 33 Q25.62 33 25.62 31.5 L25.62 20.5 Q25.62 19 24.12 19 Z"/>
    <path class="ko" d="M30.88 19 Q29.38 19 29.38 20.5 L29.38 31.5 Q29.38 33 30.88 33 L31.12 33 Q32.62 33 32.62 31.5 L32.62 20.5 Q32.62 19 31.12 19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M16.8 15 Q18.8 15 18.8 13 L18.8 8.8 Q18.8 6.8 20.8 6.8 L27.2 6.8 Q29.2 6.8 29.2 8.8 L29.2 13 Q29.2 15 31.2 15 L31.6 15 Q33.6 15 33.6 13 L33.6 4.4 Q33.6 2.4 31.6 2.4 L16.4 2.4 Q14.4 2.4 14.4 4.4 L14.4 13 Q14.4 15 16.4 15 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M11.2 41.6 A3.8 3.8 0 1 0 18.8 41.6 A3.8 3.8 0 1 0 11.2 41.6 Z"/>
    <path class="s ac" d="M29.2 41.6 A3.8 3.8 0 1 0 36.8 41.6 A3.8 3.8 0 1 0 29.2 41.6 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M13 12.4 H35 A5 5 0 0 1 40 17.4 V34.4 A5 5 0 0 1 35 39.4 H13 A5 5 0 0 1 8 34.4 V17.4 A5 5 0 0 1 13 12.4 Z"/>
    <path d="M17 19 L17 33 M24 19 L24 33 M31 19 L31 33"/>
    </g>
    </g>`,
  pen: { 0: "M16.6 15 L16.6 7.6 Q16.6 4.6 19.6 4.6 L28.4 4.6 Q31.4 4.6 31.4 7.6 L31.4 15", 3: [31.4, 7.4] },
  parts: { all: null, handle: "all", wheels: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [5, 0], hold: 80, sfx: "skate" },
  ],
};
