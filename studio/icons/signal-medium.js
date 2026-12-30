// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "signal-medium", label: "Signal medium", group: "Basic devices", story: "Two bars pop up", color: "#FFB020",
  body: "ui", size: 0.6,
  glass: { front: ["bar1", "bar2"], back: ["bar3", "bar4"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar1">
    <path class="sh" d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z" fill="#FFB020"/>
    </g>
    <g data-part="bar2">
    <path class="sh" d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z" fill="#FFB020"/>
    </g>
    <g data-part="bar3">
    <path class="sh" d="M27.4 38.4 H31.4 A2.4 2.4 0 0 1 33.8 40.8 V41.4 A2.4 2.4 0 0 1 31.4 43.8 H27.4 A2.4 2.4 0 0 1 25 41.4 V40.8 A2.4 2.4 0 0 1 27.4 38.4 Z" fill="#8993a5" transform="translate(0 1.6)"/>
    <path d="M27.4 38.4 H31.4 A2.4 2.4 0 0 1 33.8 40.8 V41.4 A2.4 2.4 0 0 1 31.4 43.8 H27.4 A2.4 2.4 0 0 1 25 41.4 V40.8 A2.4 2.4 0 0 1 27.4 38.4 Z" fill="#B4BFCE"/>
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
    <path class="gap" d="M27.4 38.4 H31.4 A2.4 2.4 0 0 1 33.8 40.8 V41.4 A2.4 2.4 0 0 1 31.4 43.8 H27.4 A2.4 2.4 0 0 1 25 41.4 V40.8 A2.4 2.4 0 0 1 27.4 38.4 Z"/>
    <path d="M27.4 38.4 H31.4 A2.4 2.4 0 0 1 33.8 40.8 V41.4 A2.4 2.4 0 0 1 31.4 43.8 H27.4 A2.4 2.4 0 0 1 25 41.4 V40.8 A2.4 2.4 0 0 1 27.4 38.4 Z"/>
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
    <path class="s lt" d="M27.4 38.4 H31.4 A2.4 2.4 0 0 1 33.8 40.8 V41.4 A2.4 2.4 0 0 1 31.4 43.8 H27.4 A2.4 2.4 0 0 1 25 41.4 V40.8 A2.4 2.4 0 0 1 27.4 38.4 Z"/>
    </g>
    <g data-part="bar4">
    <path class="s lt" d="M38.2 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.4 A2.4 2.4 0 0 1 42.2 43.8 H38.2 A2.4 2.4 0 0 1 35.8 41.4 V40.8 A2.4 2.4 0 0 1 38.2 38.4 Z"/>
    </g>`,
  pen: { 0: [26.6, 6.2], 1: [6.8, 6.2] },
  parts: { bar1: null, bar2: null, bar3: null, bar4: null },
  motion: [
    { verb: "pop", part: "bar1", scale: 1.14, origin: "50% 100%", delay: 0, sfx: "level" },
    { verb: "pop", part: "bar2", scale: 1.14, origin: "50% 100%", delay: 100, sfx: "none" },
  ],
};
