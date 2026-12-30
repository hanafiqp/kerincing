// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-off", label: "User off", group: "Users", story: "Head turns, line strikes it out", color: "#12B5CB", accent: "#FF5263",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M10 43 A2.5 2.5 0 0 1 7.5 40.5 V38.4 A11.6 11.6 0 0 1 19.1 26.8 H28.9 A11.6 11.6 0 0 1 40.5 38.4 V40.5 A2.5 2.5 0 0 1 38 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M10 43 A2.5 2.5 0 0 1 7.5 40.5 V38.4 A11.6 11.6 0 0 1 19.1 26.8 H28.9 A11.6 11.6 0 0 1 40.5 38.4 V40.5 A2.5 2.5 0 0 1 38 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M15.4 14 A8.6 8.6 0 1 0 32.6 14 A8.6 8.6 0 1 0 15.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M15.4 14 A8.6 8.6 0 1 0 32.6 14 A8.6 8.6 0 1 0 15.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M10 43 A2.5 2.5 0 0 1 7.5 40.5 V38.4 A11.6 11.6 0 0 1 19.1 26.8 H28.9 A11.6 11.6 0 0 1 40.5 38.4 V40.5 A2.5 2.5 0 0 1 38 43 Z"/>
    <path d="M10 43 A2.5 2.5 0 0 1 7.5 40.5 V38.4 A11.6 11.6 0 0 1 19.1 26.8 H28.9 A11.6 11.6 0 0 1 40.5 38.4 V40.5 A2.5 2.5 0 0 1 38 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M15.4 14 A8.6 8.6 0 1 0 32.6 14 A8.6 8.6 0 1 0 15.4 14 Z"/>
    <path d="M15.4 14 A8.6 8.6 0 1 0 32.6 14 A8.6 8.6 0 1 0 15.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M10 43 A2.5 2.5 0 0 1 7.5 40.5 V38.4 A11.6 11.6 0 0 1 19.1 26.8 H28.9 A11.6 11.6 0 0 1 40.5 38.4 V40.5 A2.5 2.5 0 0 1 38 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M15.4 14 A8.6 8.6 0 1 0 32.6 14 A8.6 8.6 0 1 0 15.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [40.4, 6.3], 1: [29, 6.2], 2: "M6.45 5.42 L41.55 42.58" },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [24, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
