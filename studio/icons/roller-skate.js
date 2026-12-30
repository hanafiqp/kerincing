// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "roller-skate", label: "Roller skate", group: "Sports", story: "Rolls away", color: "#FF5C93", accent: "#FF8A3D",
  body: "leather", size: 0.8,
  glass: { front: ["boot"], back: ["wheels", "plate"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wheels">
    <path class="sh" d="M6.6 39 A5.4 5.4 0 1 0 17.4 39 A5.4 5.4 0 1 0 6.6 39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6.6 39 A5.4 5.4 0 1 0 17.4 39 A5.4 5.4 0 1 0 6.6 39 Z" fill="#FF8A3D"/>
    <path class="sh" d="M29.6 39 A5.4 5.4 0 1 0 40.4 39 A5.4 5.4 0 1 0 29.6 39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29.6 39 A5.4 5.4 0 1 0 40.4 39 A5.4 5.4 0 1 0 29.6 39 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="plate">
    <path class="sh" d="M6 30.4 H42 A2 2 0 0 1 44 32.4 V33.4 A2 2 0 0 1 42 35.4 H6 A2 2 0 0 1 4 33.4 V32.4 A2 2 0 0 1 6 30.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 30.4 H42 A2 2 0 0 1 44 32.4 V33.4 A2 2 0 0 1 42 35.4 H6 A2 2 0 0 1 4 33.4 V32.4 A2 2 0 0 1 6 30.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="boot">
    <path class="sh" d="M9 4 H24 V15 C31 16 42 18 42 26 V31 H6 V22 C8 16 9 11 9 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M9 4 H24 V15 C31 16 42 18 42 26 V31 H6 V22 C8 16 9 11 9 4 Z" fill="#FF5C93"/>
    <path d="M18 10.6 L24 10.6 M18 16.6 L25 16.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wheels">
    <path class="gap" d="M6.6 39 A5.4 5.4 0 1 0 17.4 39 A5.4 5.4 0 1 0 6.6 39 Z"/>
    <path d="M6.6 39 A5.4 5.4 0 1 0 17.4 39 A5.4 5.4 0 1 0 6.6 39 Z"/>
    <path class="gap" d="M29.6 39 A5.4 5.4 0 1 0 40.4 39 A5.4 5.4 0 1 0 29.6 39 Z"/>
    <path d="M29.6 39 A5.4 5.4 0 1 0 40.4 39 A5.4 5.4 0 1 0 29.6 39 Z"/>
    </g>
    <g data-part="plate">
    <path class="gap" d="M6 30.4 H42 A2 2 0 0 1 44 32.4 V33.4 A2 2 0 0 1 42 35.4 H6 A2 2 0 0 1 4 33.4 V32.4 A2 2 0 0 1 6 30.4 Z"/>
    <path d="M6 30.4 H42 A2 2 0 0 1 44 32.4 V33.4 A2 2 0 0 1 42 35.4 H6 A2 2 0 0 1 4 33.4 V32.4 A2 2 0 0 1 6 30.4 Z"/>
    </g>
    <g data-part="boot">
    <path class="gap" d="M9 4 H24 V15 C31 16 42 18 42 26 V31 H6 V22 C8 16 9 11 9 4 Z"/>
    <path d="M9 4 H24 V15 C31 16 42 18 42 26 V31 H6 V22 C8 16 9 11 9 4 Z"/>
    <path class="ko" d="M18 10.72 Q18 12.22 19.5 12.22 L22.5 12.22 Q24 12.22 24 10.72 L24 10.48 Q24 8.98 22.5 8.98 L19.5 8.98 Q18 8.98 18 10.48 Z"/>
    <path class="ko" d="M18 16.72 Q18 18.22 19.5 18.22 L23.5 18.22 Q25 18.22 25 16.72 L25 16.48 Q25 14.98 23.5 14.98 L19.5 14.98 Q18 14.98 18 16.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wheels">
    <path class="s ac" d="M6.6 39 A5.4 5.4 0 1 0 17.4 39 A5.4 5.4 0 1 0 6.6 39 Z"/>
    <path class="s ac" d="M29.6 39 A5.4 5.4 0 1 0 40.4 39 A5.4 5.4 0 1 0 29.6 39 Z"/>
    </g>
    <g data-part="plate">
    <path class="s ac" d="M6 30.4 H42 A2 2 0 0 1 44 32.4 V33.4 A2 2 0 0 1 42 35.4 H6 A2 2 0 0 1 4 33.4 V32.4 A2 2 0 0 1 6 30.4 Z"/>
    </g>
    <g data-part="boot">
    <path class="s" d="M9 4 H24 V15 C31 16 42 18 42 26 V31 H6 V22 C8 16 9 11 9 4 Z"/>
    <path d="M18 10.6 L24 10.6 M18 16.6 L25 16.6"/>
    </g>
    </g>`,
  pen: { 2: "M5.3 32.9 L42.7 32.9", 3: [34.4, 7.4] },
  parts: { all: null, wheels: "all", plate: "all", boot: "all" },
  motion: [
    { verb: "slide", part: "all", by: [5, 0], hold: 50, sfx: "skate" },
  ],
};
