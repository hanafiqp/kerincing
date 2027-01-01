// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "yeti", label: "Yeti", group: "Tales & fantasy", story: "Just wants to be left alone", color: "#9CC4E8", accent: "#FFE3B0",
  body: "creature", size: 6,
  glass: { front: ["face"], back: ["horns", "fur"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="horns">
    <path class="sh" d="M14 12 C8 11 5 6 6 2.6 C11 4 15 6 18 9 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M14 12 C8 11 5 6 6 2.6 C11 4 15 6 18 9 Z" fill="#FFE3B0"/>
    <path class="sh" d="M34 12 C40 11 43 6 42 2.6 C37 4 33 6 30 9 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M34 12 C40 11 43 6 42 2.6 C37 4 33 6 30 9 Z" fill="#FFE3B0"/>
    </g>
    <g data-part="fur">
    <path class="sh" d="M24 4 C34 4 40 10 41 18 L45 23 L41.6 26 L44 32 L39 33 L39 39 L33 38.6 L29 44.6 L24 41 L19 44.6 L15 38.6 L9 39 L9 33 L4 32 L6.4 26 L3 23 L7 18 C8 10 14 4 24 4 Z" fill="#7896b8" transform="translate(0 1.6)"/>
    <path d="M24 4 C34 4 40 10 41 18 L45 23 L41.6 26 L44 32 L39 33 L39 39 L33 38.6 L29 44.6 L24 41 L19 44.6 L15 38.6 L9 39 L9 33 L4 32 L6.4 26 L3 23 L7 18 C8 10 14 4 24 4 Z" fill="#9CC4E8"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M24 13 C31 13 35 17 35 23 C35 30 30 34 24 34 C18 34 13 30 13 23 C13 17 17 13 24 13 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M24 13 C31 13 35 17 35 23 C35 30 30 34 24 34 C18 34 13 30 13 23 C13 17 17 13 24 13 Z" fill="#FFE3B0"/>
    <path d="M20 28.4 L28 28.4" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19.4" cy="21.6" r="2" fill="#26315C"/>
    <circle cx="28.6" cy="21.6" r="2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="horns">
    <path class="gap" d="M14 12 C8 11 5 6 6 2.6 C11 4 15 6 18 9 Z"/>
    <path d="M14 12 C8 11 5 6 6 2.6 C11 4 15 6 18 9 Z"/>
    <path class="gap" d="M34 12 C40 11 43 6 42 2.6 C37 4 33 6 30 9 Z"/>
    <path d="M34 12 C40 11 43 6 42 2.6 C37 4 33 6 30 9 Z"/>
    </g>
    <g data-part="fur">
    <path class="gap" d="M24 4 C34 4 40 10 41 18 L45 23 L41.6 26 L44 32 L39 33 L39 39 L33 38.6 L29 44.6 L24 41 L19 44.6 L15 38.6 L9 39 L9 33 L4 32 L6.4 26 L3 23 L7 18 C8 10 14 4 24 4 Z"/>
    <path d="M24 4 C34 4 40 10 41 18 L45 23 L41.6 26 L44 32 L39 33 L39 39 L33 38.6 L29 44.6 L24 41 L19 44.6 L15 38.6 L9 39 L9 33 L4 32 L6.4 26 L3 23 L7 18 C8 10 14 4 24 4 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M24 13 C31 13 35 17 35 23 C35 30 30 34 24 34 C18 34 13 30 13 23 C13 17 17 13 24 13 Z"/>
    <path d="M24 13 C31 13 35 17 35 23 C35 30 30 34 24 34 C18 34 13 30 13 23 C13 17 17 13 24 13 Z"/>
    <path class="ko" d="M20 28.51 Q20 29.91 21.4 29.91 L26.6 29.91 Q28 29.91 28 28.51 L28 28.29 Q28 26.89 26.6 26.89 L21.4 26.89 Q20 26.89 20 28.29 Z"/>
    <circle class="ko" cx="19.4" cy="21.6" r="2"/>
    <circle class="ko" cx="28.6" cy="21.6" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="horns">
    <path class="s ac" d="M14 12 C8 11 5 6 6 2.6 C11 4 15 6 18 9 Z"/>
    <path class="s ac" d="M34 12 C40 11 43 6 42 2.6 C37 4 33 6 30 9 Z"/>
    </g>
    <g data-part="fur">
    <path class="s" d="M24 4 C34 4 40 10 41 18 L45 23 L41.6 26 L44 32 L39 33 L39 39 L33 38.6 L29 44.6 L24 41 L19 44.6 L15 38.6 L9 39 L9 33 L4 32 L6.4 26 L3 23 L7 18 C8 10 14 4 24 4 Z"/>
    </g>
    <g data-part="face">
    <path class="s ac" d="M24 13 C31 13 35 17 35 23 C35 30 30 34 24 34 C18 34 13 30 13 23 C13 17 17 13 24 13 Z"/>
    <path d="M20 28.4 L28 28.4"/>
    <circle class="dot" cx="19.4" cy="21.6" r="1.7"/>
    <circle class="dot" cx="28.6" cy="21.6" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: "M15.59 10.32 L6.42 4.34", 1: "M32.41 10.32 L41.58 4.34", 2: [20.6, 7.4] },
  parts: { all: null, horns: "all", fur: "all", face: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "boot" },
  ],
};
