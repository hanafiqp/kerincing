// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "scarecrow", label: "Scarecrow", group: "Outdoors & workshop", story: "Crows, beware", color: "#FF8A3D", accent: "#A9683A",
  body: "cloth", size: 1.2,
  glass: { front: ["body"], back: ["hat", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hat">
    <path class="sh" d="M16 11 L20 2.6 H28 L32 11 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M16 11 L20 2.6 H28 L32 11 Z" fill="#A9683A"/>
    <path class="sh" d="M12 13 A2 2 0 0 1 12 9 L36 9 A2 2 0 0 1 36 13 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M12 13 A2 2 0 0 1 12 9 L36 9 A2 2 0 0 1 36 13 Z" fill="#A9683A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M17.6 18 A6.4 6.4 0 1 0 30.4 18 A6.4 6.4 0 1 0 17.6 18 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17.6 18 A6.4 6.4 0 1 0 30.4 18 A6.4 6.4 0 1 0 17.6 18 Z" fill="#FFBE2E"/>
    <circle cx="21.6" cy="17.6" r="1.2" fill="#26315C"/>
    <circle cx="26.4" cy="17.6" r="1.2" fill="#26315C"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M4 25 H44 V32 H33 L35 42 H13 L15 32 H4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M4 25 H44 V32 H33 L35 42 H13 L15 32 H4 Z" fill="#FF8A3D"/>
    <path d="M24 29 L24 38" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hat">
    <path class="gap" d="M16 11 L20 2.6 H28 L32 11 Z"/>
    <path d="M16 11 L20 2.6 H28 L32 11 Z"/>
    <path class="gap" d="M12 13 A2 2 0 0 1 12 9 L36 9 A2 2 0 0 1 36 13 Z"/>
    <path d="M12 13 A2 2 0 0 1 12 9 L36 9 A2 2 0 0 1 36 13 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M17.6 18 A6.4 6.4 0 1 0 30.4 18 A6.4 6.4 0 1 0 17.6 18 Z"/>
    <path d="M17.6 18 A6.4 6.4 0 1 0 30.4 18 A6.4 6.4 0 1 0 17.6 18 Z"/>
    <circle class="ko" cx="21.6" cy="17.6" r="1.2"/>
    <circle class="ko" cx="26.4" cy="17.6" r="1.2"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M4 25 H44 V32 H33 L35 42 H13 L15 32 H4 Z"/>
    <path d="M4 25 H44 V32 H33 L35 42 H13 L15 32 H4 Z"/>
    <path class="ko" d="M23.89 29 Q22.49 29 22.49 30.4 L22.49 36.6 Q22.49 38 23.89 38 L24.11 38 Q25.51 38 25.51 36.6 L25.51 30.4 Q25.51 29 24.11 29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hat">
    <path class="s ac" d="M16 11 L20 2.6 H28 L32 11 Z"/>
    <path class="s ac" d="M12 13 A2 2 0 0 1 12 9 L36 9 A2 2 0 0 1 36 13 Z"/>
    </g>
    <g data-part="head">
    <path class="s ac" d="M17.6 18 A6.4 6.4 0 1 0 30.4 18 A6.4 6.4 0 1 0 17.6 18 Z"/>
    <circle class="dot" cx="21.6" cy="17.6" r="1.3"/>
    <circle class="dot" cx="26.4" cy="17.6" r="1.3"/>
    </g>
    <g data-part="body">
    <path class="s" d="M4 25 H44 V32 H33 L35 42 H13 L15 32 H4 Z"/>
    <path d="M24 29 L24 38"/>
    </g>
    </g>`,
  pen: { 1: "M11.5 11 L36.5 11", 5: [48.8, 7.4] },
  parts: { all: null, hat: "all", head: "all", body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 6, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
