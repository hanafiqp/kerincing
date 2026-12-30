// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "distribute-horizontal", label: "Distribute horizontal", group: "Align & arrange", story: "Spreads out evenly", color: "#FF6B5E", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["mid"], back: ["sides"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sides">
    <path class="sh" d="M5.4 4 H6.2 A2.4 2.4 0 0 1 8.6 6.4 V41.6 A2.4 2.4 0 0 1 6.2 44 H5.4 A2.4 2.4 0 0 1 3 41.6 V6.4 A2.4 2.4 0 0 1 5.4 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.4 4 H6.2 A2.4 2.4 0 0 1 8.6 6.4 V41.6 A2.4 2.4 0 0 1 6.2 44 H5.4 A2.4 2.4 0 0 1 3 41.6 V6.4 A2.4 2.4 0 0 1 5.4 4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M41.8 4 H42.6 A2.4 2.4 0 0 1 45 6.4 V41.6 A2.4 2.4 0 0 1 42.6 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V6.4 A2.4 2.4 0 0 1 41.8 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M41.8 4 H42.6 A2.4 2.4 0 0 1 45 6.4 V41.6 A2.4 2.4 0 0 1 42.6 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V6.4 A2.4 2.4 0 0 1 41.8 4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M20.6 11 H27.4 A3.6 3.6 0 0 1 31 14.6 V33.4 A3.6 3.6 0 0 1 27.4 37 H20.6 A3.6 3.6 0 0 1 17 33.4 V14.6 A3.6 3.6 0 0 1 20.6 11 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M20.6 11 H27.4 A3.6 3.6 0 0 1 31 14.6 V33.4 A3.6 3.6 0 0 1 27.4 37 H20.6 A3.6 3.6 0 0 1 17 33.4 V14.6 A3.6 3.6 0 0 1 20.6 11 Z" fill="#FF6B5E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sides">
    <path class="gap" d="M5.4 4 H6.2 A2.4 2.4 0 0 1 8.6 6.4 V41.6 A2.4 2.4 0 0 1 6.2 44 H5.4 A2.4 2.4 0 0 1 3 41.6 V6.4 A2.4 2.4 0 0 1 5.4 4 Z"/>
    <path d="M5.4 4 H6.2 A2.4 2.4 0 0 1 8.6 6.4 V41.6 A2.4 2.4 0 0 1 6.2 44 H5.4 A2.4 2.4 0 0 1 3 41.6 V6.4 A2.4 2.4 0 0 1 5.4 4 Z"/>
    <path class="gap" d="M41.8 4 H42.6 A2.4 2.4 0 0 1 45 6.4 V41.6 A2.4 2.4 0 0 1 42.6 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V6.4 A2.4 2.4 0 0 1 41.8 4 Z"/>
    <path d="M41.8 4 H42.6 A2.4 2.4 0 0 1 45 6.4 V41.6 A2.4 2.4 0 0 1 42.6 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V6.4 A2.4 2.4 0 0 1 41.8 4 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M20.6 11 H27.4 A3.6 3.6 0 0 1 31 14.6 V33.4 A3.6 3.6 0 0 1 27.4 37 H20.6 A3.6 3.6 0 0 1 17 33.4 V14.6 A3.6 3.6 0 0 1 20.6 11 Z"/>
    <path d="M20.6 11 H27.4 A3.6 3.6 0 0 1 31 14.6 V33.4 A3.6 3.6 0 0 1 27.4 37 H20.6 A3.6 3.6 0 0 1 17 33.4 V14.6 A3.6 3.6 0 0 1 20.6 11 Z"/>
    </g>`,
  line: `
    <g data-part="sides">
    <path class="s ac" d="M5.4 4 H6.2 A2.4 2.4 0 0 1 8.6 6.4 V41.6 A2.4 2.4 0 0 1 6.2 44 H5.4 A2.4 2.4 0 0 1 3 41.6 V6.4 A2.4 2.4 0 0 1 5.4 4 Z"/>
    <path class="s ac" d="M41.8 4 H42.6 A2.4 2.4 0 0 1 45 6.4 V41.6 A2.4 2.4 0 0 1 42.6 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V6.4 A2.4 2.4 0 0 1 41.8 4 Z"/>
    </g>
    <g data-part="mid">
    <path class="s" d="M20.6 11 H27.4 A3.6 3.6 0 0 1 31 14.6 V33.4 A3.6 3.6 0 0 1 27.4 37 H20.6 A3.6 3.6 0 0 1 17 33.4 V14.6 A3.6 3.6 0 0 1 20.6 11 Z"/>
    </g>`,
  pen: { 0: "M5.8 5.3 L5.8 42.7", 1: "M42.2 5.3 L42.2 42.7", 2: [14, 6.2] },
  parts: { sides: null, mid: null },
  motion: [
    { verb: "slide", part: "mid", by: [-3, 0], hold: 60, material: "leather", sfx: "dots" },
    { verb: "slide", part: "mid", by: [3, 0], hold: 60, sfx: "none", delay: 330 },
  ],
};
