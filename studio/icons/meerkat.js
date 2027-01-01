// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "meerkat", label: "Meerkat", group: "Wild animals", story: "Who goes there", color: "#D9A066", accent: "#A9683A",
  body: "creature", size: 0.7,
  glass: { front: ["head", "body"], back: ["ears"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M10.2 13 A3.8 3.8 0 1 0 17.8 13 A3.8 3.8 0 1 0 10.2 13 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M10.2 13 A3.8 3.8 0 1 0 17.8 13 A3.8 3.8 0 1 0 10.2 13 Z" fill="#A9683A"/>
    <path class="sh" d="M30.2 13 A3.8 3.8 0 1 0 37.8 13 A3.8 3.8 0 1 0 30.2 13 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M30.2 13 A3.8 3.8 0 1 0 37.8 13 A3.8 3.8 0 1 0 30.2 13 Z" fill="#A9683A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 5 C31 5 35 11 35 18 C35 25 30 32 24 32 C18 32 13 25 13 18 C13 11 17 5 24 5 Z" fill="#a57c58" transform="translate(0 1.6)"/>
    <path d="M24 5 C31 5 35 11 35 18 C35 25 30 32 24 32 C18 32 13 25 13 18 C13 11 17 5 24 5 Z" fill="#D9A066"/>
    <path d="M14.67 17.71 C14.36 14.3 20.23 13.05 21.06 16.96 C21.77 20.29 15.9 21.54 14.67 17.71 Z" fill="#26315C"/>
    <path d="M33.33 17.71 C33.64 14.3 27.77 13.05 26.94 16.96 C26.23 20.29 32.1 21.54 33.33 17.71 Z" fill="#26315C"/>
    <circle cx="24" cy="26" r="2.5" fill="#26315C"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M14 45 C14 37 18 33 24 33 C30 33 34 37 34 45 Z" fill="#a57c58" transform="translate(0 1.6)"/>
    <path d="M14 45 C14 37 18 33 24 33 C30 33 34 37 34 45 Z" fill="#D9A066"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M10.2 13 A3.8 3.8 0 1 0 17.8 13 A3.8 3.8 0 1 0 10.2 13 Z"/>
    <path d="M10.2 13 A3.8 3.8 0 1 0 17.8 13 A3.8 3.8 0 1 0 10.2 13 Z"/>
    <path class="gap" d="M30.2 13 A3.8 3.8 0 1 0 37.8 13 A3.8 3.8 0 1 0 30.2 13 Z"/>
    <path d="M30.2 13 A3.8 3.8 0 1 0 37.8 13 A3.8 3.8 0 1 0 30.2 13 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 5 C31 5 35 11 35 18 C35 25 30 32 24 32 C18 32 13 25 13 18 C13 11 17 5 24 5 Z"/>
    <path d="M24 5 C31 5 35 11 35 18 C35 25 30 32 24 32 C18 32 13 25 13 18 C13 11 17 5 24 5 Z"/>
    <path class="ko" d="M14.67 17.71 C14.36 14.3 20.23 13.05 21.06 16.96 C21.77 20.29 15.9 21.54 14.67 17.71 Z"/>
    <path class="ko" d="M33.33 17.71 C33.64 14.3 27.77 13.05 26.94 16.96 C26.23 20.29 32.1 21.54 33.33 17.71 Z"/>
    <circle class="ko" cx="24" cy="26" r="2.5"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M14 45 C14 37 18 33 24 33 C30 33 34 37 34 45 Z"/>
    <path d="M14 45 C14 37 18 33 24 33 C30 33 34 37 34 45 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M10.2 13 A3.8 3.8 0 1 0 17.8 13 A3.8 3.8 0 1 0 10.2 13 Z"/>
    <path class="s ac" d="M30.2 13 A3.8 3.8 0 1 0 37.8 13 A3.8 3.8 0 1 0 30.2 13 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 5 C31 5 35 11 35 18 C35 25 30 32 24 32 C18 32 13 25 13 18 C13 11 17 5 24 5 Z"/>
    <path class="dot" d="M14.67 17.71 C14.36 14.3 20.23 13.05 21.06 16.96 C21.77 20.29 15.9 21.54 14.67 17.71 Z"/>
    <path class="dot" d="M33.33 17.71 C33.64 14.3 27.77 13.05 26.94 16.96 C26.23 20.29 32.1 21.54 33.33 17.71 Z"/>
    <circle class="dot" cx="24" cy="26" r="2.13"/>
    </g>
    <g data-part="body">
    <path class="s" d="M14 45 C14 37 18 33 24 33 C30 33 34 37 34 45 Z"/>
    </g>
    </g>`,
  pen: { 2: [24.8, 6.2], 6: [27.2, 6.2] },
  parts: { all: null, ears: "all", head: "all", body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "squeak" },
  ],
};
