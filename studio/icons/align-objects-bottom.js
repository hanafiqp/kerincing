// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "align-objects-bottom", label: "Align objects bottom", group: "Align & arrange", story: "Blocks drop to the bottom", color: "#FF6FA5", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["a", "b"], back: ["guide"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="guide">
    <path class="sh" d="M5.6 38 H42.4 A2.6 2.6 0 0 1 45 40.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V40.6 A2.6 2.6 0 0 1 5.6 38 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.6 38 H42.4 A2.6 2.6 0 0 1 45 40.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V40.6 A2.6 2.6 0 0 1 5.6 38 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M12.4 5 H17.6 A3.4 3.4 0 0 1 21 8.4 V31.6 A3.4 3.4 0 0 1 17.6 35 H12.4 A3.4 3.4 0 0 1 9 31.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M12.4 5 H17.6 A3.4 3.4 0 0 1 21 8.4 V31.6 A3.4 3.4 0 0 1 17.6 35 H12.4 A3.4 3.4 0 0 1 9 31.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M30.4 17 H35.6 A3.4 3.4 0 0 1 39 20.4 V31.6 A3.4 3.4 0 0 1 35.6 35 H30.4 A3.4 3.4 0 0 1 27 31.6 V20.4 A3.4 3.4 0 0 1 30.4 17 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M30.4 17 H35.6 A3.4 3.4 0 0 1 39 20.4 V31.6 A3.4 3.4 0 0 1 35.6 35 H30.4 A3.4 3.4 0 0 1 27 31.6 V20.4 A3.4 3.4 0 0 1 30.4 17 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="guide">
    <path class="gap" d="M5.6 38 H42.4 A2.6 2.6 0 0 1 45 40.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V40.6 A2.6 2.6 0 0 1 5.6 38 Z"/>
    <path d="M5.6 38 H42.4 A2.6 2.6 0 0 1 45 40.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V40.6 A2.6 2.6 0 0 1 5.6 38 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M12.4 5 H17.6 A3.4 3.4 0 0 1 21 8.4 V31.6 A3.4 3.4 0 0 1 17.6 35 H12.4 A3.4 3.4 0 0 1 9 31.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z"/>
    <path d="M12.4 5 H17.6 A3.4 3.4 0 0 1 21 8.4 V31.6 A3.4 3.4 0 0 1 17.6 35 H12.4 A3.4 3.4 0 0 1 9 31.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M30.4 17 H35.6 A3.4 3.4 0 0 1 39 20.4 V31.6 A3.4 3.4 0 0 1 35.6 35 H30.4 A3.4 3.4 0 0 1 27 31.6 V20.4 A3.4 3.4 0 0 1 30.4 17 Z"/>
    <path d="M30.4 17 H35.6 A3.4 3.4 0 0 1 39 20.4 V31.6 A3.4 3.4 0 0 1 35.6 35 H30.4 A3.4 3.4 0 0 1 27 31.6 V20.4 A3.4 3.4 0 0 1 30.4 17 Z"/>
    </g>`,
  line: `
    <g data-part="guide">
    <path class="s ac" d="M5.6 38 H42.4 A2.6 2.6 0 0 1 45 40.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V40.6 A2.6 2.6 0 0 1 5.6 38 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M12.4 5 H17.6 A3.4 3.4 0 0 1 21 8.4 V31.6 A3.4 3.4 0 0 1 17.6 35 H12.4 A3.4 3.4 0 0 1 9 31.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M30.4 17 H35.6 A3.4 3.4 0 0 1 39 20.4 V31.6 A3.4 3.4 0 0 1 35.6 35 H30.4 A3.4 3.4 0 0 1 27 31.6 V20.4 A3.4 3.4 0 0 1 30.4 17 Z"/>
    </g>`,
  pen: { 0: "M43.7 41 L4.3 41", 1: [12.2, 6.2], 2: [12.2, 6.2] },
  parts: { guide: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [0, 2.4], hold: 40, sfx: "latch" },
    { verb: "slide", part: "b", by: [0, 2.4], hold: 40, sfx: "none", delay: 90 },
  ],
};
