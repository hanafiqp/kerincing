// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jack-o-lantern", label: "Jack o lantern", group: "Holidays", story: "Grins in the dark", color: "#FF8A3D", accent: "#2FC274",
  body: "food", size: 1.4,
  glass: { front: ["pumpkin"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M21 12 V6.6 L28 3.6 L27.4 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M21 12 V6.6 L28 3.6 L27.4 12 Z" fill="#2FC274"/>
    </g>
    <g data-part="pumpkin">
    <path class="sh" d="M24 11 C28 8.6 35 9 38 13 C43 16 45 22 44.6 28 C44 37 37 43.4 30 42.4 C26 44 22 44 18 42.4 C11 43.4 4 37 3.4 28 C3 22 5 16 10 13 C13 9 20 8.6 24 11 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 11 C28 8.6 35 9 38 13 C43 16 45 22 44.6 28 C44 37 37 43.4 30 42.4 C26 44 22 44 18 42.4 C11 43.4 4 37 3.4 28 C3 22 5 16 10 13 C13 9 20 8.6 24 11 Z" fill="#FF8A3D"/>
    <path d="M12 25 L16.4 18.4 L20.4 25 Z" fill="#26315C"/>
    <path d="M27.6 25 L31.6 18.4 L36 25 Z" fill="#26315C"/>
    <path d="M11 30 L16 32 L19 30 L24 33 L29 30 L32 32 L37 30 C35 37 30 39.4 24 39.4 C18 39.4 13 37 11 30 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M21 12 V6.6 L28 3.6 L27.4 12 Z"/>
    <path d="M21 12 V6.6 L28 3.6 L27.4 12 Z"/>
    </g>
    <g data-part="pumpkin">
    <path class="gap" d="M24 11 C28 8.6 35 9 38 13 C43 16 45 22 44.6 28 C44 37 37 43.4 30 42.4 C26 44 22 44 18 42.4 C11 43.4 4 37 3.4 28 C3 22 5 16 10 13 C13 9 20 8.6 24 11 Z"/>
    <path d="M24 11 C28 8.6 35 9 38 13 C43 16 45 22 44.6 28 C44 37 37 43.4 30 42.4 C26 44 22 44 18 42.4 C11 43.4 4 37 3.4 28 C3 22 5 16 10 13 C13 9 20 8.6 24 11 Z"/>
    <path class="ko" d="M12 25 L16.4 18.4 L20.4 25 Z"/>
    <path class="ko" d="M27.6 25 L31.6 18.4 L36 25 Z"/>
    <path class="ko" d="M11 30 L16 32 L19 30 L24 33 L29 30 L32 32 L37 30 C35 37 30 39.4 24 39.4 C18 39.4 13 37 11 30 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M21 12 V6.6 L28 3.6 L27.4 12 Z"/>
    </g>
    <g data-part="pumpkin">
    <path class="s" d="M24 11 C28 8.6 35 9 38 13 C43 16 45 22 44.6 28 C44 37 37 43.4 30 42.4 C26 44 22 44 18 42.4 C11 43.4 4 37 3.4 28 C3 22 5 16 10 13 C13 9 20 8.6 24 11 Z"/>
    <path class="dot" d="M12 25 L16.4 18.4 L20.4 25 Z"/>
    <path class="dot" d="M27.6 25 L31.6 18.4 L36 25 Z"/>
    <path class="dot" d="M11 30 L16 32 L19 30 L24 33 L29 30 L32 32 L37 30 C35 37 30 39.4 24 39.4 C18 39.4 13 37 11 30 Z"/>
    </g>
    </g>`,
  pen: { 1: [17, 7.4] },
  parts: { all: null, stem: "all", pumpkin: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 43], amp: 8, cycles: 2, tone: "none", sfx: "fire" },
  ],
};
