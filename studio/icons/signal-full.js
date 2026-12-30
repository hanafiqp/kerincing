// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "signal-full", label: "Signal full", group: "Basic devices", story: "All four bars pop up", color: "#16B8C4",
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar1">
    <path class="sh" d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6.4 32.4 H9.2 A3 3 0 0 1 12.2 35.4 V40.8 A3 3 0 0 1 9.2 43.8 H6.4 A3 3 0 0 1 3.4 40.8 V35.4 A3 3 0 0 1 6.4 32.4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="bar2">
    <path class="sh" d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M17.2 23.8 H20 A3 3 0 0 1 23 26.8 V40.8 A3 3 0 0 1 20 43.8 H17.2 A3 3 0 0 1 14.2 40.8 V26.8 A3 3 0 0 1 17.2 23.8 Z" fill="#16B8C4"/>
    </g>
    <g data-part="bar3">
    <path class="sh" d="M28 15.2 H30.8 A3 3 0 0 1 33.8 18.2 V40.8 A3 3 0 0 1 30.8 43.8 H28 A3 3 0 0 1 25 40.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28 15.2 H30.8 A3 3 0 0 1 33.8 18.2 V40.8 A3 3 0 0 1 30.8 43.8 H28 A3 3 0 0 1 25 40.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#16B8C4"/>
    </g>
    <g data-part="bar4">
    <path class="sh" d="M38.8 6.6 H41.6 A3 3 0 0 1 44.6 9.6 V40.8 A3 3 0 0 1 41.6 43.8 H38.8 A3 3 0 0 1 35.8 40.8 V9.6 A3 3 0 0 1 38.8 6.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M38.8 6.6 H41.6 A3 3 0 0 1 44.6 9.6 V40.8 A3 3 0 0 1 41.6 43.8 H38.8 A3 3 0 0 1 35.8 40.8 V9.6 A3 3 0 0 1 38.8 6.6 Z" fill="#16B8C4"/>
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
    <path class="gap" d="M38.8 6.6 H41.6 A3 3 0 0 1 44.6 9.6 V40.8 A3 3 0 0 1 41.6 43.8 H38.8 A3 3 0 0 1 35.8 40.8 V9.6 A3 3 0 0 1 38.8 6.6 Z"/>
    <path d="M38.8 6.6 H41.6 A3 3 0 0 1 44.6 9.6 V40.8 A3 3 0 0 1 41.6 43.8 H38.8 A3 3 0 0 1 35.8 40.8 V9.6 A3 3 0 0 1 38.8 6.6 Z"/>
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
    <path class="s" d="M38.8 6.6 H41.6 A3 3 0 0 1 44.6 9.6 V40.8 A3 3 0 0 1 41.6 43.8 H38.8 A3 3 0 0 1 35.8 40.8 V9.6 A3 3 0 0 1 38.8 6.6 Z"/>
    </g>`,
  pen: { 2: [62, 5.6], 3: [9.2, 6.3] },
  parts: { bar1: null, bar2: null, bar3: null, bar4: null },
  motion: [
    { verb: "pop", part: "bar1", scale: 1.14, origin: "50% 100%", delay: 0, sfx: "level" },
    { verb: "pop", part: "bar2", scale: 1.14, origin: "50% 100%", delay: 100, sfx: "none" },
    { verb: "pop", part: "bar3", scale: 1.14, origin: "50% 100%", delay: 200, sfx: "none" },
    { verb: "pop", part: "bar4", scale: 1.14, origin: "50% 100%", delay: 300, sfx: "none" },
  ],
};
