// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "astronaut", label: "Astronaut", group: "Space", story: "Floats and waves", color: "#6F8BD9", accent: "#FF8A3D",
  body: "cloth", size: 1.6,
  glass: { front: ["suit", "helmet"], back: ["pack"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pack">
    <path class="sh" d="M11.4 25 H36.6 A6 6 0 0 1 42.6 31 V38 A6 6 0 0 1 36.6 44 H11.4 A6 6 0 0 1 5.4 38 V31 A6 6 0 0 1 11.4 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11.4 25 H36.6 A6 6 0 0 1 42.6 31 V38 A6 6 0 0 1 36.6 44 H11.4 A6 6 0 0 1 5.4 38 V31 A6 6 0 0 1 11.4 25 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="suit">
    <path class="sh" d="M9 45 V41 A11 11 0 0 1 20 30 H28 A11 11 0 0 1 39 41 V45 Z" fill="#566cad" transform="translate(0 1.6)"/>
    <path d="M9 45 V41 A11 11 0 0 1 20 30 H28 A11 11 0 0 1 39 41 V45 Z" fill="#6F8BD9"/>
    <path d="M20.8 37 H27.2 A1.8 1.8 0 0 1 29 38.8 V40.6 A1.8 1.8 0 0 1 27.2 42.4 H20.8 A1.8 1.8 0 0 1 19 40.6 V38.8 A1.8 1.8 0 0 1 20.8 37 Z" fill="#dfe5f7"/>
    </g>
    <g data-part="helmet">
    <path class="sh" d="M9.4 18 A14.6 14.6 0 1 0 38.6 18 A14.6 14.6 0 1 0 9.4 18 Z" fill="#566cad" transform="translate(0 1.6)"/>
    <path d="M9.4 18 A14.6 14.6 0 1 0 38.6 18 A14.6 14.6 0 1 0 9.4 18 Z" fill="#6F8BD9"/>
    <path d="M19.6 12 H28.4 A6 6 0 0 1 34.4 18 V19 A6 6 0 0 1 28.4 25 H19.6 A6 6 0 0 1 13.6 19 V18 A6 6 0 0 1 19.6 12 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pack">
    <path class="gap" d="M11.4 25 H36.6 A6 6 0 0 1 42.6 31 V38 A6 6 0 0 1 36.6 44 H11.4 A6 6 0 0 1 5.4 38 V31 A6 6 0 0 1 11.4 25 Z"/>
    <path d="M11.4 25 H36.6 A6 6 0 0 1 42.6 31 V38 A6 6 0 0 1 36.6 44 H11.4 A6 6 0 0 1 5.4 38 V31 A6 6 0 0 1 11.4 25 Z"/>
    </g>
    <g data-part="suit">
    <path class="gap" d="M9 45 V41 A11 11 0 0 1 20 30 H28 A11 11 0 0 1 39 41 V45 Z"/>
    <path d="M9 45 V41 A11 11 0 0 1 20 30 H28 A11 11 0 0 1 39 41 V45 Z"/>
    <path class="ko" d="M20.8 37 H27.2 A1.8 1.8 0 0 1 29 38.8 V40.6 A1.8 1.8 0 0 1 27.2 42.4 H20.8 A1.8 1.8 0 0 1 19 40.6 V38.8 A1.8 1.8 0 0 1 20.8 37 Z"/>
    </g>
    <g data-part="helmet">
    <path class="gap" d="M9.4 18 A14.6 14.6 0 1 0 38.6 18 A14.6 14.6 0 1 0 9.4 18 Z"/>
    <path d="M9.4 18 A14.6 14.6 0 1 0 38.6 18 A14.6 14.6 0 1 0 9.4 18 Z"/>
    <path class="ko" d="M19.6 12 H28.4 A6 6 0 0 1 34.4 18 V19 A6 6 0 0 1 28.4 25 H19.6 A6 6 0 0 1 13.6 19 V18 A6 6 0 0 1 19.6 12 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pack">
    <path class="s ac" d="M11.4 25 H36.6 A6 6 0 0 1 42.6 31 V38 A6 6 0 0 1 36.6 44 H11.4 A6 6 0 0 1 5.4 38 V31 A6 6 0 0 1 11.4 25 Z"/>
    </g>
    <g data-part="suit">
    <path class="s" d="M9 45 V41 A11 11 0 0 1 20 30 H28 A11 11 0 0 1 39 41 V45 Z"/>
    <path class="s lt" d="M20.8 37 H27.2 A1.8 1.8 0 0 1 29 38.8 V40.6 A1.8 1.8 0 0 1 27.2 42.4 H20.8 A1.8 1.8 0 0 1 19 40.6 V38.8 A1.8 1.8 0 0 1 20.8 37 Z"/>
    </g>
    <g data-part="helmet">
    <path class="s" d="M9.4 18 A14.6 14.6 0 1 0 38.6 18 A14.6 14.6 0 1 0 9.4 18 Z"/>
    <path class="s lt" d="M19.6 12 H28.4 A6 6 0 0 1 34.4 18 V19 A6 6 0 0 1 28.4 25 H19.6 A6 6 0 0 1 13.6 19 V18 A6 6 0 0 1 19.6 12 Z"/>
    </g>
    </g>`,
  pen: { 0: [31.4, 7.1], 3: [51.2, 6.6] },
  parts: { all: null, pack: "all", suit: "all", helmet: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 320, sfx: "wind" },
    { verb: "ring", part: "all", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "none" },
  ],
};
