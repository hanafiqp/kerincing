// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "signal-high", label: "Signal high", group: "Basic devices", story: "Three bars pop up", color: "#2FC274",
  body: "ui", size: 0.6,
  glass: { front: ["bar1", "bar2", "bar3"], back: ["bar4"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar1">
    <path class="sh" d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z" fill="#2FC274"/>
    </g>
    <g data-part="bar2">
    <path class="sh" d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z" fill="#2FC274"/>
    </g>
    <g data-part="bar3">
    <path class="sh" d="M28 15.2 H30.8 A3 3 0 0 1 33.8 18.2 V40.8 A3 3 0 0 1 30.8 43.8 H28 A3 3 0 0 1 25 40.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M28 15.2 H30.8 A3 3 0 0 1 33.8 18.2 V40.8 A3 3 0 0 1 30.8 43.8 H28 A3 3 0 0 1 25 40.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#2FC274"/>
    </g>
    <g data-part="bar4">
    <path class="sh" d="M38.2 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.4 A2.4 2.4 0 0 1 42.2 43.8 H38.2 A2.4 2.4 0 0 1 35.8 41.4 V40.8 A2.4 2.4 0 0 1 38.2 38.4 Z" fill="#8993a5" transform="translate(0 1.6)"/>
    <path d="M38.2 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.4 A2.4 2.4 0 0 1 42.2 43.8 H38.2 A2.4 2.4 0 0 1 35.8 41.4 V40.8 A2.4 2.4 0 0 1 38.2 38.4 Z" fill="#B4BFCE"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar1">
    <path class="gap" d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z"/>
    <path d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z"/>
    </g>
    <g data-part="bar2">
    <path class="gap" d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z"/>
    <path d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z"/>
    </g>
    <g data-part="bar3">
    <path class="gap" d="M28 15.2 H30.8 A3 3 0 0 1 33.8 18.2 V40.8 A3 3 0 0 1 30.8 43.8 H28 A3 3 0 0 1 25 40.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path d="M28 15.2 H30.8 A3 3 0 0 1 33.8 18.2 V40.8 A3 3 0 0 1 30.8 43.8 H28 A3 3 0 0 1 25 40.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    </g>
    <g data-part="bar4">
    <path class="gap" d="M38.2 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.4 A2.4 2.4 0 0 1 42.2 43.8 H38.2 A2.4 2.4 0 0 1 35.8 41.4 V40.8 A2.4 2.4 0 0 1 38.2 38.4 Z"/>
    <path d="M38.2 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.4 A2.4 2.4 0 0 1 42.2 43.8 H38.2 A2.4 2.4 0 0 1 35.8 41.4 V40.8 A2.4 2.4 0 0 1 38.2 38.4 Z"/>
    </g>`,
  line: `
    <g data-part="bar1">
    <path class="s" d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z"/>
    </g>
    <g data-part="bar2">
    <path class="s" d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z"/>
    </g>
    <g data-part="bar3">
    <path class="s" d="M28 15.2 H30.8 A3 3 0 0 1 33.8 18.2 V40.8 A3 3 0 0 1 30.8 43.8 H28 A3 3 0 0 1 25 40.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    </g>
    <g data-part="bar4">
    <path class="s lt" d="M38.2 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.4 A2.4 2.4 0 0 1 42.2 43.8 H38.2 A2.4 2.4 0 0 1 35.8 41.4 V40.8 A2.4 2.4 0 0 1 38.2 38.4 Z"/>
    </g>`,
  pen: { 1: [44.6, 5.6], 2: [9.2, 5.6] },
  parts: { bar1: null, bar2: null, bar3: null, bar4: null },
  motion: [
    { verb: "pop", part: "bar1", scale: 1.14, origin: "50% 100%", delay: 0, sfx: "level" },
    { verb: "pop", part: "bar2", scale: 1.14, origin: "50% 100%", delay: 100, sfx: "none" },
    { verb: "pop", part: "bar3", scale: 1.14, origin: "50% 100%", delay: 200, sfx: "none" },
  ],
};
