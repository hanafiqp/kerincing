// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "anteater", label: "Anteater", group: "Wild animals", story: "Lunch is two thousand ants", color: "#7C8DB5", accent: "#26315C",
  body: "creature", size: 3,
  glass: { front: ["body"], back: ["tail", "ants"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M14 20 C5 18 2 27 4 37 C9 37 15 33 17 28 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M14 20 C5 18 2 27 4 37 C9 37 15 33 17 28 Z" fill="#26315C"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M12 21 C18 14 29 14 34 19 C38 22 41 28 46 37 A1.8 1.8 0 0 1 43.6 39.4 C38 35 34 32 31 31 V43 H25 V33 H19 V43 H13 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 21 C18 14 29 14 34 19 C38 22 41 28 46 37 A1.8 1.8 0 0 1 43.6 39.4 C38 35 34 32 31 31 V43 H25 V33 H19 V43 H13 Z" fill="#7C8DB5"/>
    <circle cx="35" cy="25" r="1.7" fill="#fff"/>
    </g>
    <g data-part="ants">
    <path class="sh" d="M37 43 A2 2 0 1 0 41 43 A2 2 0 1 0 37 43 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M37 43 A2 2 0 1 0 41 43 A2 2 0 1 0 37 43 Z" fill="#FF5263"/>
    <path class="sh" d="M43.5 44.4 A1.5 1.5 0 1 0 46.5 44.4 A1.5 1.5 0 1 0 43.5 44.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M43.5 44.4 A1.5 1.5 0 1 0 46.5 44.4 A1.5 1.5 0 1 0 43.5 44.4 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M14 20 C5 18 2 27 4 37 C9 37 15 33 17 28 Z"/>
    <path d="M14 20 C5 18 2 27 4 37 C9 37 15 33 17 28 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M12 21 C18 14 29 14 34 19 C38 22 41 28 46 37 A1.8 1.8 0 0 1 43.6 39.4 C38 35 34 32 31 31 V43 H25 V33 H19 V43 H13 Z"/>
    <path d="M12 21 C18 14 29 14 34 19 C38 22 41 28 46 37 A1.8 1.8 0 0 1 43.6 39.4 C38 35 34 32 31 31 V43 H25 V33 H19 V43 H13 Z"/>
    <circle class="ko" cx="35" cy="25" r="1.7"/>
    </g>
    <g data-part="ants">
    <path class="gap" d="M37 43 A2 2 0 1 0 41 43 A2 2 0 1 0 37 43 Z"/>
    <path d="M37 43 A2 2 0 1 0 41 43 A2 2 0 1 0 37 43 Z"/>
    <path class="gap" d="M43.5 44.4 A1.5 1.5 0 1 0 46.5 44.4 A1.5 1.5 0 1 0 43.5 44.4 Z"/>
    <path d="M43.5 44.4 A1.5 1.5 0 1 0 46.5 44.4 A1.5 1.5 0 1 0 43.5 44.4 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M14 20 C5 18 2 27 4 37 C9 37 15 33 17 28 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M12 21 C18 14 29 14 34 19 C38 22 41 28 46 37 A1.8 1.8 0 0 1 43.6 39.4 C38 35 34 32 31 31 V43 H25 V33 H19 V43 H13 Z"/>
    <circle class="dot" cx="35" cy="25" r="1.44"/>
    </g>
    <g data-part="ants">
    <path class="s ac" d="M37 43 A2 2 0 1 0 41 43 A2 2 0 1 0 37 43 Z"/>
    <path class="s ac" d="M43.5 44.4 A1.5 1.5 0 1 0 46.5 44.4 A1.5 1.5 0 1 0 43.5 44.4 Z"/>
    </g>`,
  pen: { 1: [36.8, 7.4] },
  parts: { tail: null, body: null, ants: null },
  motion: [
    { verb: "slide", part: "body", by: [1, 2], hold: 50, sfx: "slurp" },
  ],
};
