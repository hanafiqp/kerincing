// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-bubble", label: "Chart bubble", group: "Charts", story: "Bubbles swell by size", color: "#FF5C93", accent: "#4B5BD6",
  body: "ui", size: 0.5,
  glass: { front: ["big"], back: ["axis", "mid", "low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="axis">
    <path class="sh" d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="big">
    <path class="sh" d="M19.4 16 A10.6 10.6 0 1 0 40.6 16 A10.6 10.6 0 1 0 19.4 16 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M19.4 16 A10.6 10.6 0 1 0 40.6 16 A10.6 10.6 0 1 0 19.4 16 Z" fill="#FF5C93"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M9.6 30 A6.4 6.4 0 1 0 22.4 30 A6.4 6.4 0 1 0 9.6 30 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9.6 30 A6.4 6.4 0 1 0 22.4 30 A6.4 6.4 0 1 0 9.6 30 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="low">
    <path class="sh" d="M30.4 33.4 A4.6 4.6 0 1 0 39.6 33.4 A4.6 4.6 0 1 0 30.4 33.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M30.4 33.4 A4.6 4.6 0 1 0 39.6 33.4 A4.6 4.6 0 1 0 30.4 33.4 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="axis">
    <path class="gap" d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z"/>
    <path d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z"/>
    </g>
    <g data-part="big">
    <path class="gap" d="M19.4 16 A10.6 10.6 0 1 0 40.6 16 A10.6 10.6 0 1 0 19.4 16 Z"/>
    <path d="M19.4 16 A10.6 10.6 0 1 0 40.6 16 A10.6 10.6 0 1 0 19.4 16 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M9.6 30 A6.4 6.4 0 1 0 22.4 30 A6.4 6.4 0 1 0 9.6 30 Z"/>
    <path d="M9.6 30 A6.4 6.4 0 1 0 22.4 30 A6.4 6.4 0 1 0 9.6 30 Z"/>
    </g>
    <g data-part="low">
    <path class="gap" d="M30.4 33.4 A4.6 4.6 0 1 0 39.6 33.4 A4.6 4.6 0 1 0 30.4 33.4 Z"/>
    <path d="M30.4 33.4 A4.6 4.6 0 1 0 39.6 33.4 A4.6 4.6 0 1 0 30.4 33.4 Z"/>
    </g>`,
  line: `
    <g data-part="axis">
    <path class="s ac" d="M5.2 4 Q3 4 3 6.2 L3 43.4 Q3 45 4.6 45 L41.8 45 Q44 45 44 42.8 L44 42.4 Q44 40.2 41.8 40.2 L9.4 40.2 Q7.8 40.2 7.8 38.6 L7.8 6.2 Q7.8 4 5.6 4 Z"/>
    </g>
    <g data-part="big">
    <path class="s" d="M19.4 16 A10.6 10.6 0 1 0 40.6 16 A10.6 10.6 0 1 0 19.4 16 Z"/>
    </g>
    <g data-part="mid">
    <path class="s ac" d="M9.6 30 A6.4 6.4 0 1 0 22.4 30 A6.4 6.4 0 1 0 9.6 30 Z"/>
    </g>
    <g data-part="low">
    <path class="s ac" d="M30.4 33.4 A4.6 4.6 0 1 0 39.6 33.4 A4.6 4.6 0 1 0 30.4 33.4 Z"/>
    </g>`,
  pen: { 0: "M5.4 4 L5.4 40 Q5.4 42.6 8 42.6 L44 42.6", 1: [36.2, 6.2] },
  parts: { axis: null, big: null, mid: null, low: null },
  motion: [
    { verb: "pop", part: "big", scale: 1.12, sfx: "bubble" },
    { verb: "pop", part: "mid", scale: 1.2, sfx: "none", delay: 90 },
    { verb: "pop", part: "low", scale: 1.24, sfx: "none", delay: 160 },
  ],
};
