// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "theater-stage", label: "Theater stage", group: "Parks & fairs", story: "Curtains part", color: "#FF5263", accent: "#C98A3A",
  body: "cloth", size: 3,
  glass: { front: ["curtains"], back: ["floor", "top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="floor">
    <path class="sh" d="M6 37 H42 A2.4 2.4 0 0 1 44.4 39.4 V42 A2.4 2.4 0 0 1 42 44.4 H6 A2.4 2.4 0 0 1 3.6 42 V39.4 A2.4 2.4 0 0 1 6 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M6 37 H42 A2.4 2.4 0 0 1 44.4 39.4 V42 A2.4 2.4 0 0 1 42 44.4 H6 A2.4 2.4 0 0 1 3.6 42 V39.4 A2.4 2.4 0 0 1 6 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M3.6 4 H44.4 V11 A6.8 5 0 0 1 30.8 11 A6.8 5 0 0 1 17.2 11 A6.8 5 0 0 1 3.6 11 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.6 4 H44.4 V11 A6.8 5 0 0 1 30.8 11 A6.8 5 0 0 1 17.2 11 A6.8 5 0 0 1 3.6 11 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="curtains">
    <path class="sh" d="M4 15 H15.4 C15.4 24 11 31 4 34 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M4 15 H15.4 C15.4 24 11 31 4 34 Z" fill="#FF5263"/>
    <path class="sh" d="M44 15 H32.6 C32.6 24 37 31 44 34 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M44 15 H32.6 C32.6 24 37 31 44 34 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="floor">
    <path class="gap" d="M6 37 H42 A2.4 2.4 0 0 1 44.4 39.4 V42 A2.4 2.4 0 0 1 42 44.4 H6 A2.4 2.4 0 0 1 3.6 42 V39.4 A2.4 2.4 0 0 1 6 37 Z"/>
    <path d="M6 37 H42 A2.4 2.4 0 0 1 44.4 39.4 V42 A2.4 2.4 0 0 1 42 44.4 H6 A2.4 2.4 0 0 1 3.6 42 V39.4 A2.4 2.4 0 0 1 6 37 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M3.6 4 H44.4 V11 A6.8 5 0 0 1 30.8 11 A6.8 5 0 0 1 17.2 11 A6.8 5 0 0 1 3.6 11 Z"/>
    <path d="M3.6 4 H44.4 V11 A6.8 5 0 0 1 30.8 11 A6.8 5 0 0 1 17.2 11 A6.8 5 0 0 1 3.6 11 Z"/>
    </g>
    <g data-part="curtains">
    <path class="gap" d="M4 15 H15.4 C15.4 24 11 31 4 34 Z"/>
    <path d="M4 15 H15.4 C15.4 24 11 31 4 34 Z"/>
    <path class="gap" d="M44 15 H32.6 C32.6 24 37 31 44 34 Z"/>
    <path d="M44 15 H32.6 C32.6 24 37 31 44 34 Z"/>
    </g>`,
  line: `
    <g data-part="floor">
    <path class="s ac" d="M6 37 H42 A2.4 2.4 0 0 1 44.4 39.4 V42 A2.4 2.4 0 0 1 42 44.4 H6 A2.4 2.4 0 0 1 3.6 42 V39.4 A2.4 2.4 0 0 1 6 37 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M3.6 4 H44.4 V11 A6.8 5 0 0 1 30.8 11 A6.8 5 0 0 1 17.2 11 A6.8 5 0 0 1 3.6 11 Z"/>
    </g>
    <g data-part="curtains">
    <path class="s" d="M4 15 H15.4 C15.4 24 11 31 4 34 Z"/>
    <path class="s" d="M44 15 H32.6 C32.6 24 37 31 44 34 Z"/>
    </g>`,
  pen: { 0: "M4.9 40.7 L43.1 40.7", 1: [31.4, 7.4], 2: [17.6, 5.6] },
  parts: { floor: null, top: null, curtains: null },
  motion: [
    { verb: "slide", part: "curtains", by: [0, -3], hold: 50, sfx: "cheer" },
    { verb: "slide", part: "top", by: [0, -1.4], hold: 50, sfx: "none" },
  ],
};
