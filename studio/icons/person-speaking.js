// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "person-speaking", label: "Person speaking", group: "People", story: "Speaks to the room", color: "#FF5263", accent: "#C98A3A",
  body: "creature", size: 1.4,
  glass: { front: ["person"], back: ["stand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stand">
    <path class="sh" d="M9 26 H39 L35.4 42 A2.6 2.6 0 0 1 32.8 44.2 H15.2 A2.6 2.6 0 0 1 12.6 42 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M9 26 H39 L35.4 42 A2.6 2.6 0 0 1 32.8 44.2 H15.2 A2.6 2.6 0 0 1 12.6 42 Z" fill="#C98A3A"/>
    <path d="M20 34.6 A4 4 0 1 0 28 34.6 A4 4 0 1 0 20 34.6 Z" fill="#f3e5d4"/>
    </g>
    <g data-part="person">
    <path class="sh" d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z" fill="#FF5263"/>
    <path class="sh" d="M12.6 24 C12.6 20 16.4 17.6 24 17.6 C31.6 17.6 35.4 20 35.4 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M12.6 24 C12.6 20 16.4 17.6 24 17.6 C31.6 17.6 35.4 20 35.4 24 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stand">
    <path class="gap" d="M9 26 H39 L35.4 42 A2.6 2.6 0 0 1 32.8 44.2 H15.2 A2.6 2.6 0 0 1 12.6 42 Z"/>
    <path d="M9 26 H39 L35.4 42 A2.6 2.6 0 0 1 32.8 44.2 H15.2 A2.6 2.6 0 0 1 12.6 42 Z"/>
    <path class="ko" d="M20 34.6 A4 4 0 1 0 28 34.6 A4 4 0 1 0 20 34.6 Z"/>
    </g>
    <g data-part="person">
    <path class="gap" d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z"/>
    <path d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z"/>
    <path class="gap" d="M12.6 24 C12.6 20 16.4 17.6 24 17.6 C31.6 17.6 35.4 20 35.4 24 Z"/>
    <path d="M12.6 24 C12.6 20 16.4 17.6 24 17.6 C31.6 17.6 35.4 20 35.4 24 Z"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s ac" d="M9 26 H39 L35.4 42 A2.6 2.6 0 0 1 32.8 44.2 H15.2 A2.6 2.6 0 0 1 12.6 42 Z"/>
    <path class="s lt" d="M20 34.6 A4 4 0 1 0 28 34.6 A4 4 0 1 0 20 34.6 Z"/>
    </g>
    <g data-part="person">
    <path class="s" d="M17.6 9.4 A6.4 6.4 0 1 0 30.4 9.4 A6.4 6.4 0 1 0 17.6 9.4 Z"/>
    <path class="s" d="M12.6 24 C12.6 20 16.4 17.6 24 17.6 C31.6 17.6 35.4 20 35.4 24 Z"/>
    </g>`,
  pen: { 0: [32, 6.4] },
  parts: { stand: null, person: null },
  motion: [
    { verb: "slide", part: "person", by: [0, -2.4], hold: 50, sfx: "reed" },
    { verb: "press", part: "stand", depth: 1.2, sfx: "none", delay: 90 },
  ],
};
