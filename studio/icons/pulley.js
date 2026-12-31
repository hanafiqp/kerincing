// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pulley", label: "Pulley", group: "Lab & physics", story: "Light work of a heavy load", color: "#FFBE2E", accent: "#A9683A",
  body: "metal", size: 1.4,
  glass: { front: ["wheel", "load"], back: ["rope"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rope">
    <path class="sh" d="M8.8 14 A1.8 1.8 0 0 1 12.4 14 L12.4 32 A1.8 1.8 0 0 1 8.8 32 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M8.8 14 A1.8 1.8 0 0 1 12.4 14 L12.4 32 A1.8 1.8 0 0 1 8.8 32 Z" fill="#A9683A"/>
    <path class="sh" d="M35.6 14 A1.8 1.8 0 0 1 39.2 14 L39.2 40 A1.8 1.8 0 0 1 35.6 40 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M35.6 14 A1.8 1.8 0 0 1 39.2 14 L39.2 40 A1.8 1.8 0 0 1 35.6 40 Z" fill="#A9683A"/>
    </g>
    <g data-part="wheel">
    <path class="sh" d="M12 15 A12 12 0 1 0 36 15 A12 12 0 1 0 12 15 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12 15 A12 12 0 1 0 36 15 A12 12 0 1 0 12 15 Z" fill="#FFBE2E"/>
    <circle cx="24" cy="15" r="3.4" fill="#fff"/>
    </g>
    <g data-part="load">
    <path class="sh" d="M6 30 H15.2 A2.6 2.6 0 0 1 17.8 32.6 V41.4 A2.6 2.6 0 0 1 15.2 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V32.6 A2.6 2.6 0 0 1 6 30 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6 30 H15.2 A2.6 2.6 0 0 1 17.8 32.6 V41.4 A2.6 2.6 0 0 1 15.2 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V32.6 A2.6 2.6 0 0 1 6 30 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rope">
    <path class="gap" d="M8.8 14 A1.8 1.8 0 0 1 12.4 14 L12.4 32 A1.8 1.8 0 0 1 8.8 32 Z"/>
    <path d="M8.8 14 A1.8 1.8 0 0 1 12.4 14 L12.4 32 A1.8 1.8 0 0 1 8.8 32 Z"/>
    <path class="gap" d="M35.6 14 A1.8 1.8 0 0 1 39.2 14 L39.2 40 A1.8 1.8 0 0 1 35.6 40 Z"/>
    <path d="M35.6 14 A1.8 1.8 0 0 1 39.2 14 L39.2 40 A1.8 1.8 0 0 1 35.6 40 Z"/>
    </g>
    <g data-part="wheel">
    <path class="gap" d="M12 15 A12 12 0 1 0 36 15 A12 12 0 1 0 12 15 Z"/>
    <path d="M12 15 A12 12 0 1 0 36 15 A12 12 0 1 0 12 15 Z"/>
    <circle class="ko" cx="24" cy="15" r="3.4"/>
    </g>
    <g data-part="load">
    <path class="gap" d="M6 30 H15.2 A2.6 2.6 0 0 1 17.8 32.6 V41.4 A2.6 2.6 0 0 1 15.2 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V32.6 A2.6 2.6 0 0 1 6 30 Z"/>
    <path d="M6 30 H15.2 A2.6 2.6 0 0 1 17.8 32.6 V41.4 A2.6 2.6 0 0 1 15.2 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V32.6 A2.6 2.6 0 0 1 6 30 Z"/>
    </g>`,
  line: `
    <g data-part="rope">
    <path class="s ac" d="M8.8 14 A1.8 1.8 0 0 1 12.4 14 L12.4 32 A1.8 1.8 0 0 1 8.8 32 Z"/>
    <path class="s ac" d="M35.6 14 A1.8 1.8 0 0 1 39.2 14 L39.2 40 A1.8 1.8 0 0 1 35.6 40 Z"/>
    </g>
    <g data-part="wheel">
    <path class="s" d="M12 15 A12 12 0 1 0 36 15 A12 12 0 1 0 12 15 Z"/>
    <circle class="dot" cx="24" cy="15" r="2.89"/>
    </g>
    <g data-part="load">
    <path class="s" d="M6 30 H15.2 A2.6 2.6 0 0 1 17.8 32.6 V41.4 A2.6 2.6 0 0 1 15.2 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V32.6 A2.6 2.6 0 0 1 6 30 Z"/>
    </g>`,
  pen: { 0: "M10.6 13.7 L10.6 32.3", 1: "M37.4 13.7 L37.4 40.3", 2: [45.8, 6.2] },
  parts: { rope: null, wheel: null, load: null },
  motion: [
    { verb: "spin", part: "wheel", pivot: [24, 15], turns: 0.5, duration: 800, sfx: "squeak" },
    { verb: "slide", part: "load", by: [0, -3], hold: 50, sfx: "none" },
    { verb: "slide", part: "rope", by: [0, 2], hold: 50, sfx: "none" },
  ],
};
