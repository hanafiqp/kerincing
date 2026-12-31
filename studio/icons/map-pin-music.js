// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-music", label: "Map pin music", group: "Places on the map", story: "Pin hops, note dances", color: "#F04A50", accent: "#FF5C93", accent2: "#FFB547",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z" fill="#FFB547"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#C02E36" transform="translate(0 1.4)"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#F04A50"/>
    <circle cx="24" cy="18" r="5" fill="#FFE3E3"/>
    <path class="hl" d="M16.5 17 A7.5 7.5 0 0 1 21 10.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M33 37.4 V28 L42.6 26.6 V36 H40 V30.4 L35.4 31.2 V37.4 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M33 37.4 V28 L42.6 26.6 V36 H40 V30.4 L35.4 31.2 V37.4 Z" fill="#FF5C93"/>
    <path class="sh" d="M29.4 37.4 A2.6 2.6 0 1 0 34.6 37.4 A2.6 2.6 0 1 0 29.4 37.4 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M29.4 37.4 A2.6 2.6 0 1 0 34.6 37.4 A2.6 2.6 0 1 0 29.4 37.4 Z" fill="#FF5C93"/>
    <path class="sh" d="M37.4 36 A2.6 2.6 0 1 0 42.6 36 A2.6 2.6 0 1 0 37.4 36 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M37.4 36 A2.6 2.6 0 1 0 42.6 36 A2.6 2.6 0 1 0 37.4 36 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="ko" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M33 37.4 V28 L42.6 26.6 V36 H40 V30.4 L35.4 31.2 V37.4 Z"/>
    <path class="gap" d="M29.4 37.4 A2.6 2.6 0 1 0 34.6 37.4 A2.6 2.6 0 1 0 29.4 37.4 Z"/>
    <path class="gap" d="M37.4 36 A2.6 2.6 0 1 0 42.6 36 A2.6 2.6 0 1 0 37.4 36 Z"/>
    <path d="M33 37.4 V28 L42.6 26.6 V36 H40 V30.4 L35.4 31.2 V37.4 Z"/>
    <path d="M29.4 37.4 A2.6 2.6 0 1 0 34.6 37.4 A2.6 2.6 0 1 0 29.4 37.4 Z"/>
    <path d="M37.4 36 A2.6 2.6 0 1 0 42.6 36 A2.6 2.6 0 1 0 37.4 36 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="spot">
    <path class="s a2" d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="s lt" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <path d="M34.2 37.4 V29 L42.2 27.6 V36"/>
    <path class="s ac" d="M29.4 37.4 A2.6 2.6 0 1 0 34.6 37.4 A2.6 2.6 0 1 0 29.4 37.4 Z"/>
    <path class="s ac" d="M37.4 36 A2.6 2.6 0 1 0 42.6 36 A2.6 2.6 0 1 0 37.4 36 Z"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { verb: "ring", part: "mark", pivot: [36, 39], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
