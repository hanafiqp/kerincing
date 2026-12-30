// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tornado", label: "Tornado", group: "Weather", story: "Twists and roars", color: "#6C7BA8",
  body: "cloth", size: 2.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="t1">
    <path class="sh" d="M8 14 A5 5 0 0 1 8 4 L40 4 A5 5 0 0 1 40 14 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M8 14 A5 5 0 0 1 8 4 L40 4 A5 5 0 0 1 40 14 Z" fill="#6C7BA8"/>
    </g>
    <g data-part="t2">
    <path class="sh" d="M14.6 25.1 A4.5 4.5 0 0 1 14.6 16.1 L37 16.1 A4.5 4.5 0 0 1 37 25.1 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M14.6 25.1 A4.5 4.5 0 0 1 14.6 16.1 L37 16.1 A4.5 4.5 0 0 1 37 25.1 Z" fill="#6C7BA8"/>
    </g>
    <g data-part="t3">
    <path class="sh" d="M18 35.2 A4 4 0 0 1 18 27.2 L29 27.2 A4 4 0 0 1 29 35.2 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M18 35.2 A4 4 0 0 1 18 27.2 L29 27.2 A4 4 0 0 1 29 35.2 Z" fill="#6C7BA8"/>
    </g>
    <g data-part="t4">
    <path class="sh" d="M25 44.1 A3.5 3.5 0 0 1 25 37.1 L27.4 37.1 A3.5 3.5 0 0 1 27.4 44.1 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M25 44.1 A3.5 3.5 0 0 1 25 37.1 L27.4 37.1 A3.5 3.5 0 0 1 27.4 44.1 Z" fill="#6C7BA8"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="t1">
    <path class="gap" d="M8 14 A5 5 0 0 1 8 4 L40 4 A5 5 0 0 1 40 14 Z"/>
    <path d="M8 14 A5 5 0 0 1 8 4 L40 4 A5 5 0 0 1 40 14 Z"/>
    </g>
    <g data-part="t2">
    <path class="gap" d="M14.6 25.1 A4.5 4.5 0 0 1 14.6 16.1 L37 16.1 A4.5 4.5 0 0 1 37 25.1 Z"/>
    <path d="M14.6 25.1 A4.5 4.5 0 0 1 14.6 16.1 L37 16.1 A4.5 4.5 0 0 1 37 25.1 Z"/>
    </g>
    <g data-part="t3">
    <path class="gap" d="M18 35.2 A4 4 0 0 1 18 27.2 L29 27.2 A4 4 0 0 1 29 35.2 Z"/>
    <path d="M18 35.2 A4 4 0 0 1 18 27.2 L29 27.2 A4 4 0 0 1 29 35.2 Z"/>
    </g>
    <g data-part="t4">
    <path class="gap" d="M25 44.1 A3.5 3.5 0 0 1 25 37.1 L27.4 37.1 A3.5 3.5 0 0 1 27.4 44.1 Z"/>
    <path d="M25 44.1 A3.5 3.5 0 0 1 25 37.1 L27.4 37.1 A3.5 3.5 0 0 1 27.4 44.1 Z"/>
    </g>`,
  line: `
    <g data-part="t1">
    <path class="s" d="M8 14 A5 5 0 0 1 8 4 L40 4 A5 5 0 0 1 40 14 Z"/>
    </g>
    <g data-part="t2">
    <path class="s" d="M14.6 25.1 A4.5 4.5 0 0 1 14.6 16.1 L37 16.1 A4.5 4.5 0 0 1 37 25.1 Z"/>
    </g>
    <g data-part="t3">
    <path class="s" d="M18 35.2 A4 4 0 0 1 18 27.2 L29 27.2 A4 4 0 0 1 29 35.2 Z"/>
    </g>
    <g data-part="t4">
    <path class="s" d="M25 44.1 A3.5 3.5 0 0 1 25 37.1 L27.4 37.1 A3.5 3.5 0 0 1 27.4 44.1 Z"/>
    </g>`,
  pen: { 0: [39.2, 6.8], 1: "M11.6 20.6 L40 20.6", 2: "M15.5 31.2 L31.5 31.2", 3: "M23 40.6 L29.4 40.6" },
  parts: { t1: null, t2: null, t3: null, t4: null },
  motion: [
    { verb: "slide", part: "t1", by: [3, 0], hold: 60, sfx: "wind", delay: 60 },
    { verb: "slide", part: "t2", by: [-3, 0], hold: 60, sfx: "none", delay: 120 },
    { verb: "slide", part: "t3", by: [3, 0], hold: 60, sfx: "none", delay: 180 },
    { verb: "slide", part: "t4", by: [-3, 0], hold: 60, sfx: "none", delay: 240 },
  ],
};
