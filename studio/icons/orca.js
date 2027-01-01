// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "orca", label: "Orca", group: "Sea animals", story: "Not a whale, a dolphin", color: "#26315C", accent: "#A3B1CC",
  body: "creature", size: 6,
  glass: { front: ["body"], back: [], top: ["belly", "patch"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M3 27 C4 17 13 12 22 13 L27 4 C30 7 31 12 31 16 C37 19 40 24 41 29 C43 27 45 27 46 28 C46 33 44 37 40 38 C38 36 37 34 37 32 C30 37 20 38 13 36 C7 35 3 32 3 27 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M3 27 C4 17 13 12 22 13 L27 4 C30 7 31 12 31 16 C37 19 40 24 41 29 C43 27 45 27 46 28 C46 33 44 37 40 38 C38 36 37 34 37 32 C30 37 20 38 13 36 C7 35 3 32 3 27 Z" fill="#26315C"/>
    </g>
    <g data-part="belly">
    <path class="sh" d="M4 30 C12 32 19 30 25 34 C20 37 10 37 4 30 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M4 30 C12 32 19 30 25 34 C20 37 10 37 4 30 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="patch">
    <path class="sh" d="M11.03 22.42 C13.67 19.62 17.68 19.46 17.96 21.44 C18.24 23.42 13.43 25.11 11.03 22.42 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M11.03 22.42 C13.67 19.62 17.68 19.46 17.96 21.44 C18.24 23.42 13.43 25.11 11.03 22.42 Z" fill="#A3B1CC"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M3 27 C4 17 13 12 22 13 L27 4 C30 7 31 12 31 16 C37 19 40 24 41 29 C43 27 45 27 46 28 C46 33 44 37 40 38 C38 36 37 34 37 32 C30 37 20 38 13 36 C7 35 3 32 3 27 Z"/>
    <path d="M3 27 C4 17 13 12 22 13 L27 4 C30 7 31 12 31 16 C37 19 40 24 41 29 C43 27 45 27 46 28 C46 33 44 37 40 38 C38 36 37 34 37 32 C30 37 20 38 13 36 C7 35 3 32 3 27 Z"/>
    </g>
    <g data-part="belly">
    <path class="gap" d="M4 30 C12 32 19 30 25 34 C20 37 10 37 4 30 Z"/>
    <path d="M4 30 C12 32 19 30 25 34 C20 37 10 37 4 30 Z"/>
    </g>
    <g data-part="patch">
    <path class="gap" d="M11.03 22.42 C13.67 19.62 17.68 19.46 17.96 21.44 C18.24 23.42 13.43 25.11 11.03 22.42 Z"/>
    <path d="M11.03 22.42 C13.67 19.62 17.68 19.46 17.96 21.44 C18.24 23.42 13.43 25.11 11.03 22.42 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M3 27 C4 17 13 12 22 13 L27 4 C30 7 31 12 31 16 C37 19 40 24 41 29 C43 27 45 27 46 28 C46 33 44 37 40 38 C38 36 37 34 37 32 C30 37 20 38 13 36 C7 35 3 32 3 27 Z"/>
    </g>
    <g data-part="belly">
    <path class="s ac" d="M4 30 C12 32 19 30 25 34 C20 37 10 37 4 30 Z"/>
    </g>
    <g data-part="patch">
    <path class="s ac" d="M11.03 22.42 C13.67 19.62 17.68 19.46 17.96 21.44 C18.24 23.42 13.43 25.11 11.03 22.42 Z"/>
    </g>
    </g>`,
  pen: { 0: [51.8, 7.4], 1: "M23.67 34.22 L5.07 32.41", 2: "M16.64 21.49 L12.35 22.38" },
  parts: { all: null, body: "all", belly: "all", patch: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 26], amp: 8, cycles: 2, tone: "none", sfx: "water" },
  ],
};
