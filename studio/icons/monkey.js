// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "monkey", label: "Monkey", group: "Wild animals", story: "Pulls a face", color: "#A56B43", accent: "#D9A074",
  body: "creature", size: 1.2,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M.8 24 A6.8 6.8 0 1 0 14.4 24 A6.8 6.8 0 1 0 .8 24 Z" fill="#a57c62" transform="translate(0 1.6)"/>
    <path d="M.8 24 A6.8 6.8 0 1 0 14.4 24 A6.8 6.8 0 1 0 .8 24 Z" fill="#D9A074"/>
    <path class="sh" d="M33.6 24 A6.8 6.8 0 1 0 47.2 24 A6.8 6.8 0 1 0 33.6 24 Z" fill="#a57c62" transform="translate(0 1.6)"/>
    <path d="M33.6 24 A6.8 6.8 0 1 0 47.2 24 A6.8 6.8 0 1 0 33.6 24 Z" fill="#D9A074"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M6.6 24 A17.4 17.4 0 1 0 41.4 24 A17.4 17.4 0 1 0 6.6 24 Z" fill="#7e543e" transform="translate(0 1.6)"/>
    <path d="M6.6 24 A17.4 17.4 0 1 0 41.4 24 A17.4 17.4 0 1 0 6.6 24 Z" fill="#A56B43"/>
    <path d="M24 17.4 C27 13 35 14.6 35 21.4 C35 25 34 26 34 29.6 C34 35.6 29.6 39 24 39 C18.4 39 14 35.6 14 29.6 C14 26 13 25 13 21.4 C13 14.6 21 13 24 17.4 Z" fill="#ebded6"/>
    <path d="M19.4 32 L22 34 L26 34 L28.6 32" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18.6" cy="23" r="2" fill="#26315C"/>
    <circle cx="29.4" cy="23" r="2" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M.8 24 A6.8 6.8 0 1 0 14.4 24 A6.8 6.8 0 1 0 .8 24 Z"/>
    <path d="M.8 24 A6.8 6.8 0 1 0 14.4 24 A6.8 6.8 0 1 0 .8 24 Z"/>
    <path class="gap" d="M33.6 24 A6.8 6.8 0 1 0 47.2 24 A6.8 6.8 0 1 0 33.6 24 Z"/>
    <path d="M33.6 24 A6.8 6.8 0 1 0 47.2 24 A6.8 6.8 0 1 0 33.6 24 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M6.6 24 A17.4 17.4 0 1 0 41.4 24 A17.4 17.4 0 1 0 6.6 24 Z"/>
    <path d="M6.6 24 A17.4 17.4 0 1 0 41.4 24 A17.4 17.4 0 1 0 6.6 24 Z"/>
    <path class="ko" d="M24 17.4 C27 13 35 14.6 35 21.4 C35 25 34 26 34 29.6 C34 35.6 29.6 39 24 39 C18.4 39 14 35.6 14 29.6 C14 26 13 25 13 21.4 C13 14.6 21 13 24 17.4 Z"/>
    <path class="ko" d="M19.34 32.08 Q18.54 33.11 19.57 33.91 L20.89 34.92 Q21.52 35.4 22.32 35.4 L25.68 35.4 Q26.48 35.4 27.11 34.92 L28.43 33.91 Q29.46 33.11 28.66 32.08 L28.54 31.92 Q27.74 30.89 26.71 31.68 L26.16 32.11 Q25.52 32.6 24.72 32.6 L23.28 32.6 Q22.48 32.6 21.84 32.11 L21.29 31.68 Q20.26 30.89 19.46 31.92 Z"/>
    <circle class="ko" cx="18.6" cy="23" r="2"/>
    <circle class="ko" cx="29.4" cy="23" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M.8 24 A6.8 6.8 0 1 0 14.4 24 A6.8 6.8 0 1 0 .8 24 Z"/>
    <path class="s ac" d="M33.6 24 A6.8 6.8 0 1 0 47.2 24 A6.8 6.8 0 1 0 33.6 24 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M6.6 24 A17.4 17.4 0 1 0 41.4 24 A17.4 17.4 0 1 0 6.6 24 Z"/>
    <path class="s lt" d="M24 17.4 C27 13 35 14.6 35 21.4 C35 25 34 26 34 29.6 C34 35.6 29.6 39 24 39 C18.4 39 14 35.6 14 29.6 C14 26 13 25 13 21.4 C13 14.6 21 13 24 17.4 Z"/>
    <path d="M19.4 32 L22 34 L26 34 L28.6 32"/>
    <circle class="dot" cx="18.6" cy="23" r="1.7"/>
    <circle class="dot" cx="29.4" cy="23" r="1.7"/>
    </g>
    </g>`,
  pen: { 2: [69.2, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 9, cycles: 3, tone: "none", sfx: "squeak" },
  ],
};
