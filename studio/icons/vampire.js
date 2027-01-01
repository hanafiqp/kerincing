// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "vampire", label: "Vampire", group: "Tales & fantasy", story: "Invite me in", color: "#26315C", accent: "#FF5263",
  body: "creature", size: 2,
  glass: { front: ["face"], back: ["cape"], top: ["hair", "fangs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cape">
    <path class="sh" d="M24 45 C12 45 5 42 3 45 C4 34 6 27 4 20 L16 27 H32 L44 20 C42 27 44 34 45 45 C43 42 36 45 24 45 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 45 C12 45 5 42 3 45 C4 34 6 27 4 20 L16 27 H32 L44 20 C42 27 44 34 45 45 C43 42 36 45 24 45 Z" fill="#FF5263"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M24 9 C32 9 36 14 36 21 C36 30 31 37 24 37 C17 37 12 30 12 21 C12 14 16 9 24 9 Z" fill="#99a4ba" transform="translate(0 1.6)"/>
    <path d="M24 9 C32 9 36 14 36 21 C36 30 31 37 24 37 C17 37 12 30 12 21 C12 14 16 9 24 9 Z" fill="#C9D6EA"/>
    <path d="M19 28.6 L29 28.6" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19" cy="21" r="2" fill="#26315C"/>
    <circle cx="29" cy="21" r="2" fill="#26315C"/>
    </g>
    <g data-part="hair">
    <path class="sh" d="M11 21 C9 9 15 3 24 3 C33 3 39 9 37 21 C35 17 33 15 31 14 L24 19 L17 14 C15 15 13 17 11 21 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M11 21 C9 9 15 3 24 3 C33 3 39 9 37 21 C35 17 33 15 31 14 L24 19 L17 14 C15 15 13 17 11 21 Z" fill="#26315C"/>
    </g>
    <g data-part="fangs">
    <path class="sh" d="M20 29 L21.6 33 L23 29 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20 29 L21.6 33 L23 29 Z" fill="#FF5263"/>
    <path class="sh" d="M25 29 L26.4 33 L28 29 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25 29 L26.4 33 L28 29 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cape">
    <path class="gap" d="M24 45 C12 45 5 42 3 45 C4 34 6 27 4 20 L16 27 H32 L44 20 C42 27 44 34 45 45 C43 42 36 45 24 45 Z"/>
    <path d="M24 45 C12 45 5 42 3 45 C4 34 6 27 4 20 L16 27 H32 L44 20 C42 27 44 34 45 45 C43 42 36 45 24 45 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M24 9 C32 9 36 14 36 21 C36 30 31 37 24 37 C17 37 12 30 12 21 C12 14 16 9 24 9 Z"/>
    <path d="M24 9 C32 9 36 14 36 21 C36 30 31 37 24 37 C17 37 12 30 12 21 C12 14 16 9 24 9 Z"/>
    <path class="ko" d="M19 28.7 Q19 30 20.3 30 L27.7 30 Q29 30 29 28.7 L29 28.5 Q29 27.2 27.7 27.2 L20.3 27.2 Q19 27.2 19 28.5 Z"/>
    <circle class="ko" cx="19" cy="21" r="2"/>
    <circle class="ko" cx="29" cy="21" r="2"/>
    </g>
    <g data-part="hair">
    <path class="gap" d="M11 21 C9 9 15 3 24 3 C33 3 39 9 37 21 C35 17 33 15 31 14 L24 19 L17 14 C15 15 13 17 11 21 Z"/>
    <path d="M11 21 C9 9 15 3 24 3 C33 3 39 9 37 21 C35 17 33 15 31 14 L24 19 L17 14 C15 15 13 17 11 21 Z"/>
    </g>
    <g data-part="fangs">
    <path class="gap" d="M20 29 L21.6 33 L23 29 Z"/>
    <path d="M20 29 L21.6 33 L23 29 Z"/>
    <path class="gap" d="M25 29 L26.4 33 L28 29 Z"/>
    <path d="M25 29 L26.4 33 L28 29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cape">
    <path class="s ac" d="M24 45 C12 45 5 42 3 45 C4 34 6 27 4 20 L16 27 H32 L44 20 C42 27 44 34 45 45 C43 42 36 45 24 45 Z"/>
    </g>
    <g data-part="face">
    <path class="s ac" d="M24 9 C32 9 36 14 36 21 C36 30 31 37 24 37 C17 37 12 30 12 21 C12 14 16 9 24 9 Z"/>
    <path d="M19 28.6 L29 28.6"/>
    <circle class="dot" cx="19" cy="21" r="1.7"/>
    <circle class="dot" cx="29" cy="21" r="1.7"/>
    </g>
    <g data-part="hair">
    <path class="s" d="M11 21 C9 9 15 3 24 3 C33 3 39 9 37 21 C35 17 33 15 31 14 L24 19 L17 14 C15 15 13 17 11 21 Z"/>
    </g>
    <g data-part="fangs">
    <path class="s ac" d="M20 29 L21.6 33 L23 29 Z"/>
    <path class="s ac" d="M25 29 L26.4 33 L28 29 Z"/>
    </g>
    </g>`,
  pen: { 0: [92.6, 7.4], 1: [29.6, 6.2] },
  parts: { all: null, cape: "all", face: "all", hair: "all", fangs: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "swoosh" },
  ],
};
