// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ladybug", label: "Ladybug", group: "Insects & small animals", story: "Opens its wings", color: "#FF5263", accent: "#26315C",
  body: "creature", size: 0.1,
  glass: { front: ["wings"], back: ["head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M16.6 11 A7.4 7.4 0 1 0 31.4 11 A7.4 7.4 0 1 0 16.6 11 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M16.6 11 A7.4 7.4 0 1 0 31.4 11 A7.4 7.4 0 1 0 16.6 11 Z" fill="#26315C"/>
    </g>
    <g data-part="wings">
    <path class="sh" d="M7 27 A17 17 0 1 0 41 27 A17 17 0 1 0 7 27 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7 27 A17 17 0 1 0 41 27 A17 17 0 1 0 7 27 Z" fill="#FF5263"/>
    <path d="M24 11.4 L24 42" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="15.4" cy="21" r="2.7" fill="#c14256"/>
    <circle cx="32.6" cy="21" r="2.7" fill="#c14256"/>
    <circle cx="16" cy="32.4" r="2.7" fill="#c14256"/>
    <circle cx="32" cy="32.4" r="2.7" fill="#c14256"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M16.6 11 A7.4 7.4 0 1 0 31.4 11 A7.4 7.4 0 1 0 16.6 11 Z"/>
    <path d="M16.6 11 A7.4 7.4 0 1 0 31.4 11 A7.4 7.4 0 1 0 16.6 11 Z"/>
    </g>
    <g data-part="wings">
    <path class="gap" d="M7 27 A17 17 0 1 0 41 27 A17 17 0 1 0 7 27 Z"/>
    <path d="M7 27 A17 17 0 1 0 41 27 A17 17 0 1 0 7 27 Z"/>
    <path class="ko" d="M23.9 11.4 Q22.6 11.4 22.6 12.7 L22.6 40.7 Q22.6 42 23.9 42 L24.1 42 Q25.4 42 25.4 40.7 L25.4 12.7 Q25.4 11.4 24.1 11.4 Z"/>
    <circle class="ko" cx="15.4" cy="21" r="2.7"/>
    <circle class="ko" cx="32.6" cy="21" r="2.7"/>
    <circle class="ko" cx="16" cy="32.4" r="2.7"/>
    <circle class="ko" cx="32" cy="32.4" r="2.7"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s ac" d="M16.6 11 A7.4 7.4 0 1 0 31.4 11 A7.4 7.4 0 1 0 16.6 11 Z"/>
    </g>
    <g data-part="wings">
    <path class="s" d="M7 27 A17 17 0 1 0 41 27 A17 17 0 1 0 7 27 Z"/>
    <path d="M24 11.4 L24 42"/>
    <circle class="dot" cx="15.4" cy="21" r="2.29"/>
    <circle class="dot" cx="32.6" cy="21" r="2.29"/>
    <circle class="dot" cx="16" cy="32.4" r="2.29"/>
    <circle class="dot" cx="32" cy="32.4" r="2.29"/>
    </g>`,
  pen: { 1: [59.6, 7.3] },
  parts: { head: null, wings: null },
  motion: [
    { verb: "pop", part: "wings", scale: 1.08, sfx: "buzz", beats: 3, gap: 80 },
  ],
};
