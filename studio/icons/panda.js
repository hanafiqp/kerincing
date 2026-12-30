// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panda", label: "Panda", group: "Wild animals", story: "Munches bamboo", color: "#7C8DB5", accent: "#26315C",
  body: "creature", size: 3,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M3 10.4 A7 7 0 1 0 17 10.4 A7 7 0 1 0 3 10.4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M3 10.4 A7 7 0 1 0 17 10.4 A7 7 0 1 0 3 10.4 Z" fill="#26315C"/>
    <path class="sh" d="M31 10.4 A7 7 0 1 0 45 10.4 A7 7 0 1 0 31 10.4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M31 10.4 A7 7 0 1 0 45 10.4 A7 7 0 1 0 31 10.4 Z" fill="#26315C"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z" fill="#7C8DB5"/>
    <path d="M16.97 17.47 C20.27 18.29 21.04 21.78 20.03 25.03 C19.01 28.29 15.42 29.45 13.24 27.46 C10.91 25.23 13.28 16.55 16.97 17.47 Z" fill="#26315C"/>
    <path d="M31.03 17.47 C27.73 18.29 26.96 21.78 27.97 25.03 C28.99 28.29 32.58 29.45 34.76 27.46 C37.09 25.23 34.72 16.55 31.03 17.47 Z" fill="#26315C"/>
    <circle cx="24" cy="31" r="2.8" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M3 10.4 A7 7 0 1 0 17 10.4 A7 7 0 1 0 3 10.4 Z"/>
    <path d="M3 10.4 A7 7 0 1 0 17 10.4 A7 7 0 1 0 3 10.4 Z"/>
    <path class="gap" d="M31 10.4 A7 7 0 1 0 45 10.4 A7 7 0 1 0 31 10.4 Z"/>
    <path d="M31 10.4 A7 7 0 1 0 45 10.4 A7 7 0 1 0 31 10.4 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z"/>
    <path d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z"/>
    <path class="ko" d="M16.97 17.47 C20.27 18.29 21.04 21.78 20.03 25.03 C19.01 28.29 15.42 29.45 13.24 27.46 C10.91 25.23 13.28 16.55 16.97 17.47 Z"/>
    <path class="ko" d="M31.03 17.47 C27.73 18.29 26.96 21.78 27.97 25.03 C28.99 28.29 32.58 29.45 34.76 27.46 C37.09 25.23 34.72 16.55 31.03 17.47 Z"/>
    <circle class="ko" cx="24" cy="31" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M3 10.4 A7 7 0 1 0 17 10.4 A7 7 0 1 0 3 10.4 Z"/>
    <path class="s ac" d="M31 10.4 A7 7 0 1 0 45 10.4 A7 7 0 1 0 31 10.4 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M6.4 26 A17.6 17.6 0 1 0 41.6 26 A17.6 17.6 0 1 0 6.4 26 Z"/>
    <path class="dot" d="M16.97 17.47 C20.27 18.29 21.04 21.78 20.03 25.03 C19.01 28.29 15.42 29.45 13.24 27.46 C10.91 25.23 13.28 16.55 16.97 17.47 Z"/>
    <path class="dot" d="M31.03 17.47 C27.73 18.29 26.96 21.78 27.97 25.03 C28.99 28.29 32.58 29.45 34.76 27.46 C37.09 25.23 34.72 16.55 31.03 17.47 Z"/>
    <circle class="dot" cx="24" cy="31" r="2.38"/>
    </g>
    </g>`,
  pen: { 2: [50, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 9, cycles: 2, tone: "none", sfx: "crunch" },
  ],
};
