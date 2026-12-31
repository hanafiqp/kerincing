// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "food-truck", label: "Food truck", group: "Street", story: "The hatch goes up", color: "#FF8A3D", accent: "#FF5263",
  body: "metal", size: 4,
  glass: { front: ["van"], back: ["awning", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="awning">
    <path class="sh" d="M9 6 H33 L36 14 A4 4 0 0 1 28.6 14.6 A4 4 0 0 1 21 14.6 A4 4 0 0 1 13.4 14.6 A4 4 0 0 1 6 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 6 H33 L36 14 A4 4 0 0 1 28.6 14.6 A4 4 0 0 1 21 14.6 A4 4 0 0 1 13.4 14.6 A4 4 0 0 1 6 14 Z" fill="#FF5263"/>
    </g>
    <g data-part="van">
    <path class="sh" d="M6 17 H34 V21 H39 L44.6 29 V38 H3.6 V19.4 A2.4 2.4 0 0 1 6 17 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 17 H34 V21 H39 L44.6 29 V38 H3.6 V19.4 A2.4 2.4 0 0 1 6 17 Z" fill="#FF8A3D"/>
    <path d="M10.4 20 H27.6 A1.4 1.4 0 0 1 29 21.4 V26.6 A1.4 1.4 0 0 1 27.6 28 H10.4 A1.4 1.4 0 0 1 9 26.6 V21.4 A1.4 1.4 0 0 1 10.4 20 Z" fill="#ffe5d4"/>
    <path d="M36.6 24 H38.4 L41.6 29 H36.6 Z" fill="#ffe5d4"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M7.6 38.6 A5.4 5.4 0 1 0 18.4 38.6 A5.4 5.4 0 1 0 7.6 38.6 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M7.6 38.6 A5.4 5.4 0 1 0 18.4 38.6 A5.4 5.4 0 1 0 7.6 38.6 Z" fill="#26315C"/>
    <path class="sh" d="M29.6 38.6 A5.4 5.4 0 1 0 40.4 38.6 A5.4 5.4 0 1 0 29.6 38.6 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M29.6 38.6 A5.4 5.4 0 1 0 40.4 38.6 A5.4 5.4 0 1 0 29.6 38.6 Z" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="awning">
    <path class="gap" d="M9 6 H33 L36 14 A4 4 0 0 1 28.6 14.6 A4 4 0 0 1 21 14.6 A4 4 0 0 1 13.4 14.6 A4 4 0 0 1 6 14 Z"/>
    <path d="M9 6 H33 L36 14 A4 4 0 0 1 28.6 14.6 A4 4 0 0 1 21 14.6 A4 4 0 0 1 13.4 14.6 A4 4 0 0 1 6 14 Z"/>
    </g>
    <g data-part="van">
    <path class="gap" d="M6 17 H34 V21 H39 L44.6 29 V38 H3.6 V19.4 A2.4 2.4 0 0 1 6 17 Z"/>
    <path d="M6 17 H34 V21 H39 L44.6 29 V38 H3.6 V19.4 A2.4 2.4 0 0 1 6 17 Z"/>
    <path class="ko" d="M10.4 20 H27.6 A1.4 1.4 0 0 1 29 21.4 V26.6 A1.4 1.4 0 0 1 27.6 28 H10.4 A1.4 1.4 0 0 1 9 26.6 V21.4 A1.4 1.4 0 0 1 10.4 20 Z"/>
    <path class="ko" d="M36.6 24 H38.4 L41.6 29 H36.6 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M7.6 38.6 A5.4 5.4 0 1 0 18.4 38.6 A5.4 5.4 0 1 0 7.6 38.6 Z"/>
    <path d="M7.6 38.6 A5.4 5.4 0 1 0 18.4 38.6 A5.4 5.4 0 1 0 7.6 38.6 Z"/>
    <path class="gap" d="M29.6 38.6 A5.4 5.4 0 1 0 40.4 38.6 A5.4 5.4 0 1 0 29.6 38.6 Z"/>
    <path d="M29.6 38.6 A5.4 5.4 0 1 0 40.4 38.6 A5.4 5.4 0 1 0 29.6 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="awning">
    <path class="s ac" d="M9 6 H33 L36 14 A4 4 0 0 1 28.6 14.6 A4 4 0 0 1 21 14.6 A4 4 0 0 1 13.4 14.6 A4 4 0 0 1 6 14 Z"/>
    </g>
    <g data-part="van">
    <path class="s" d="M6 17 H34 V21 H39 L44.6 29 V38 H3.6 V19.4 A2.4 2.4 0 0 1 6 17 Z"/>
    <path class="s lt" d="M10.4 20 H27.6 A1.4 1.4 0 0 1 29 21.4 V26.6 A1.4 1.4 0 0 1 27.6 28 H10.4 A1.4 1.4 0 0 1 9 26.6 V21.4 A1.4 1.4 0 0 1 10.4 20 Z"/>
    <path class="s lt" d="M36.6 24 H38.4 L41.6 29 H36.6 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M7.6 38.6 A5.4 5.4 0 1 0 18.4 38.6 A5.4 5.4 0 1 0 7.6 38.6 Z"/>
    <path class="s ac" d="M29.6 38.6 A5.4 5.4 0 1 0 40.4 38.6 A5.4 5.4 0 1 0 29.6 38.6 Z"/>
    </g>`,
  pen: { 1: [106.4, 7.4] },
  parts: { awning: null, van: null, wheels: null },
  motion: [
    { verb: "slide", part: "awning", by: [0, -3], hold: 160, sfx: "sizzle" },
    { verb: "slide", part: "van", by: [0, 1], hold: 50, sfx: "none" },
  ],
};
