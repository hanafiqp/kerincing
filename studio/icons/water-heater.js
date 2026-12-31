// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "water-heater", label: "Water heater", group: "Home things", story: "Hums, then hot", color: "#FF8A3D", accent: "#4A90FF",
  body: "metal", size: 2,
  glass: { front: ["tank"], back: ["pipes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pipes">
    <path class="sh" d="M15.8 36 A2.2 2.2 0 0 1 20.2 36 L20.2 44 A2.2 2.2 0 0 1 15.8 44 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M15.8 36 A2.2 2.2 0 0 1 20.2 36 L20.2 44 A2.2 2.2 0 0 1 15.8 44 Z" fill="#4A90FF"/>
    <path class="sh" d="M27.8 36 A2.2 2.2 0 0 1 32.2 36 L32.2 44 A2.2 2.2 0 0 1 27.8 44 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M27.8 36 A2.2 2.2 0 0 1 32.2 36 L32.2 44 A2.2 2.2 0 0 1 27.8 44 Z" fill="#4A90FF"/>
    </g>
    <g data-part="tank">
    <path class="sh" d="M17 3.4 H31 A8 8 0 0 1 39 11.4 V29.4 A8 8 0 0 1 31 37.4 H17 A8 8 0 0 1 9 29.4 V11.4 A8 8 0 0 1 17 3.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17 3.4 H31 A8 8 0 0 1 39 11.4 V29.4 A8 8 0 0 1 31 37.4 H17 A8 8 0 0 1 9 29.4 V11.4 A8 8 0 0 1 17 3.4 Z" fill="#FF8A3D"/>
    <path d="M17 17 A7 7 0 1 0 31 17 A7 7 0 1 0 17 17 Z" fill="#ffe5d4"/>
    <path d="M24 17 L27.4 14" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="30" r="2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pipes">
    <path class="gap" d="M15.8 36 A2.2 2.2 0 0 1 20.2 36 L20.2 44 A2.2 2.2 0 0 1 15.8 44 Z"/>
    <path d="M15.8 36 A2.2 2.2 0 0 1 20.2 36 L20.2 44 A2.2 2.2 0 0 1 15.8 44 Z"/>
    <path class="gap" d="M27.8 36 A2.2 2.2 0 0 1 32.2 36 L32.2 44 A2.2 2.2 0 0 1 27.8 44 Z"/>
    <path d="M27.8 36 A2.2 2.2 0 0 1 32.2 36 L32.2 44 A2.2 2.2 0 0 1 27.8 44 Z"/>
    </g>
    <g data-part="tank">
    <path class="gap" d="M17 3.4 H31 A8 8 0 0 1 39 11.4 V29.4 A8 8 0 0 1 31 37.4 H17 A8 8 0 0 1 9 29.4 V11.4 A8 8 0 0 1 17 3.4 Z"/>
    <path d="M17 3.4 H31 A8 8 0 0 1 39 11.4 V29.4 A8 8 0 0 1 31 37.4 H17 A8 8 0 0 1 9 29.4 V11.4 A8 8 0 0 1 17 3.4 Z"/>
    <path class="ko" d="M17 17 A7 7 0 1 0 31 17 A7 7 0 1 0 17 17 Z"/>
    <path class="ko" d="M24.07 17.08 Q24.93 18.05 25.9 17.19 L27.35 15.91 Q28.33 15.05 27.47 14.08 L27.33 13.92 Q26.47 12.95 25.5 13.81 L24.05 15.09 Q23.07 15.95 23.93 16.92 Z"/>
    <circle class="ko" cx="24" cy="30" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pipes">
    <path class="s ac" d="M15.8 36 A2.2 2.2 0 0 1 20.2 36 L20.2 44 A2.2 2.2 0 0 1 15.8 44 Z"/>
    <path class="s ac" d="M27.8 36 A2.2 2.2 0 0 1 32.2 36 L32.2 44 A2.2 2.2 0 0 1 27.8 44 Z"/>
    </g>
    <g data-part="tank">
    <path class="s" d="M17 3.4 H31 A8 8 0 0 1 39 11.4 V29.4 A8 8 0 0 1 31 37.4 H17 A8 8 0 0 1 9 29.4 V11.4 A8 8 0 0 1 17 3.4 Z"/>
    <path class="s lt" d="M17 17 A7 7 0 1 0 31 17 A7 7 0 1 0 17 17 Z"/>
    <path d="M24 17 L27.4 14"/>
    <circle class="dot" cx="24" cy="30" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: "M18 35.3 L18 44.7", 1: "M30 35.3 L30 44.7", 2: [27.8, 7.4] },
  parts: { all: null, pipes: "all", tank: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "hum" },
  ],
};
