// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "generator", label: "Generator", group: "Energy", story: "The lights are back", color: "#FFBE2E", accent: "#26315C",
  body: "metal", size: 2,
  glass: { front: ["motor", "wheels"], back: ["tank"], top: ["bolt", "holes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tank">
    <path class="sh" d="M11 4 H31 A3 3 0 0 1 34 7 V12 A3 3 0 0 1 31 15 H11 A3 3 0 0 1 8 12 V7 A3 3 0 0 1 11 4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M11 4 H31 A3 3 0 0 1 34 7 V12 A3 3 0 0 1 31 15 H11 A3 3 0 0 1 8 12 V7 A3 3 0 0 1 11 4 Z" fill="#26315C"/>
    </g>
    <g data-part="motor">
    <path class="sh" d="M7.6 12 H40.4 A4.6 4.6 0 0 1 45 16.6 V30.4 A4.6 4.6 0 0 1 40.4 35 H7.6 A4.6 4.6 0 0 1 3 30.4 V16.6 A4.6 4.6 0 0 1 7.6 12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7.6 12 H40.4 A4.6 4.6 0 0 1 45 16.6 V30.4 A4.6 4.6 0 0 1 40.4 35 H7.6 A4.6 4.6 0 0 1 3 30.4 V16.6 A4.6 4.6 0 0 1 7.6 12 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bolt">
    <path class="sh" d="M17.98 16.94 Q18.4 15.6 17.52 16.69 L11.28 24.43 Q10.4 25.52 11.8 25.52 L14.12 25.52 Q15.52 25.52 15.1 26.86 L14.02 30.26 Q13.6 31.6 14.48 30.51 L20.72 22.77 Q21.6 21.68 20.2 21.68 L17.88 21.68 Q16.48 21.68 16.9 20.34 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M17.98 16.94 Q18.4 15.6 17.52 16.69 L11.28 24.43 Q10.4 25.52 11.8 25.52 L14.12 25.52 Q15.52 25.52 15.1 26.86 L14.02 30.26 Q13.6 31.6 14.48 30.51 L20.72 22.77 Q21.6 21.68 20.2 21.68 L17.88 21.68 Q16.48 21.68 16.9 20.34 Z" fill="#26315C"/>
    </g>
    <g data-part="holes">
    <circle cx="33" cy="20" r="1.9" fill="#fff"/>
    <circle cx="39" cy="20" r="1.9" fill="#fff"/>
    <circle cx="36" cy="27" r="1.9" fill="#fff"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M8 39.6 A5 5 0 1 0 18 39.6 A5 5 0 1 0 8 39.6 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M8 39.6 A5 5 0 1 0 18 39.6 A5 5 0 1 0 8 39.6 Z" fill="#26315C"/>
    <path class="sh" d="M30 39.6 A5 5 0 1 0 40 39.6 A5 5 0 1 0 30 39.6 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M30 39.6 A5 5 0 1 0 40 39.6 A5 5 0 1 0 30 39.6 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tank">
    <path class="gap" d="M11 4 H31 A3 3 0 0 1 34 7 V12 A3 3 0 0 1 31 15 H11 A3 3 0 0 1 8 12 V7 A3 3 0 0 1 11 4 Z"/>
    <path d="M11 4 H31 A3 3 0 0 1 34 7 V12 A3 3 0 0 1 31 15 H11 A3 3 0 0 1 8 12 V7 A3 3 0 0 1 11 4 Z"/>
    </g>
    <g data-part="motor">
    <path class="gap" d="M7.6 12 H40.4 A4.6 4.6 0 0 1 45 16.6 V30.4 A4.6 4.6 0 0 1 40.4 35 H7.6 A4.6 4.6 0 0 1 3 30.4 V16.6 A4.6 4.6 0 0 1 7.6 12 Z"/>
    <path d="M7.6 12 H40.4 A4.6 4.6 0 0 1 45 16.6 V30.4 A4.6 4.6 0 0 1 40.4 35 H7.6 A4.6 4.6 0 0 1 3 30.4 V16.6 A4.6 4.6 0 0 1 7.6 12 Z"/>
    </g>
    <g data-part="bolt">
    <path class="gap" d="M17.98 16.94 Q18.4 15.6 17.52 16.69 L11.28 24.43 Q10.4 25.52 11.8 25.52 L14.12 25.52 Q15.52 25.52 15.1 26.86 L14.02 30.26 Q13.6 31.6 14.48 30.51 L20.72 22.77 Q21.6 21.68 20.2 21.68 L17.88 21.68 Q16.48 21.68 16.9 20.34 Z"/>
    <path d="M17.98 16.94 Q18.4 15.6 17.52 16.69 L11.28 24.43 Q10.4 25.52 11.8 25.52 L14.12 25.52 Q15.52 25.52 15.1 26.86 L14.02 30.26 Q13.6 31.6 14.48 30.51 L20.72 22.77 Q21.6 21.68 20.2 21.68 L17.88 21.68 Q16.48 21.68 16.9 20.34 Z"/>
    </g>
    <g data-part="holes">
    <circle class="ko" cx="33" cy="20" r="1.9"/>
    <circle class="ko" cx="39" cy="20" r="1.9"/>
    <circle class="ko" cx="36" cy="27" r="1.9"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M8 39.6 A5 5 0 1 0 18 39.6 A5 5 0 1 0 8 39.6 Z"/>
    <path d="M8 39.6 A5 5 0 1 0 18 39.6 A5 5 0 1 0 8 39.6 Z"/>
    <path class="gap" d="M30 39.6 A5 5 0 1 0 40 39.6 A5 5 0 1 0 30 39.6 Z"/>
    <path d="M30 39.6 A5 5 0 1 0 40 39.6 A5 5 0 1 0 30 39.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tank">
    <path class="s ac" d="M11 4 H31 A3 3 0 0 1 34 7 V12 A3 3 0 0 1 31 15 H11 A3 3 0 0 1 8 12 V7 A3 3 0 0 1 11 4 Z"/>
    </g>
    <g data-part="motor">
    <path class="s" d="M7.6 12 H40.4 A4.6 4.6 0 0 1 45 16.6 V30.4 A4.6 4.6 0 0 1 40.4 35 H7.6 A4.6 4.6 0 0 1 3 30.4 V16.6 A4.6 4.6 0 0 1 7.6 12 Z"/>
    </g>
    <g data-part="bolt">
    <path class="s ac" d="M17.98 16.94 Q18.4 15.6 17.52 16.69 L11.28 24.43 Q10.4 25.52 11.8 25.52 L14.12 25.52 Q15.52 25.52 15.1 26.86 L14.02 30.26 Q13.6 31.6 14.48 30.51 L20.72 22.77 Q21.6 21.68 20.2 21.68 L17.88 21.68 Q16.48 21.68 16.9 20.34 Z"/>
    </g>
    <g data-part="holes">
    <circle class="dot" cx="33" cy="20" r="1.61"/>
    <circle class="dot" cx="39" cy="20" r="1.61"/>
    <circle class="dot" cx="36" cy="27" r="1.61"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M8 39.6 A5 5 0 1 0 18 39.6 A5 5 0 1 0 8 39.6 Z"/>
    <path class="s ac" d="M30 39.6 A5 5 0 1 0 40 39.6 A5 5 0 1 0 30 39.6 Z"/>
    </g>
    </g>`,
  pen: { 1: [41.6, 7.4] },
  parts: { all: null, tank: "all", motor: "all", bolt: "all", holes: "all", wheels: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "engine" },
  ],
};
