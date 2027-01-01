// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phoenix", label: "Phoenix", group: "Tales & fantasy", story: "Back again", color: "#FF8A3D", accent: "#FF5263",
  body: "creature", size: 2,
  glass: { front: ["wings", "body", "crest"], back: ["tail"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M20 30 C14 34 12 40 15 45 C19 43 22 38 23 32 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20 30 C14 34 12 40 15 45 C19 43 22 38 23 32 Z" fill="#FF5263"/>
    <path class="sh" d="M28 30 C34 34 36 40 33 45 C29 43 26 38 25 32 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M28 30 C34 34 36 40 33 45 C29 43 26 38 25 32 Z" fill="#FF5263"/>
    </g>
    <g data-part="wings">
    <path class="sh" d="M22 24 C12 27 4 20 3 7 C8 10 11 10 14 8 C15 14 19 18 23 19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22 24 C12 27 4 20 3 7 C8 10 11 10 14 8 C15 14 19 18 23 19 Z" fill="#FF5263"/>
    <path class="sh" d="M26 24 C36 27 44 20 45 7 C40 10 37 10 34 8 C33 14 29 18 25 19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M26 24 C36 27 44 20 45 7 C40 10 37 10 34 8 C33 14 29 18 25 19 Z" fill="#FF5263"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M24 6 C29 6 31 10 30 15 C29 19 31 23 30 28 C29 33 26 37 24 40 C22 37 19 33 18 28 C17 23 19 19 18 15 C17 10 19 6 24 6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 6 C29 6 31 10 30 15 C29 19 31 23 30 28 C29 33 26 37 24 40 C22 37 19 33 18 28 C17 23 19 19 18 15 C17 10 19 6 24 6 Z" fill="#FF8A3D"/>
    <circle cx="21.8" cy="12" r="1.5" fill="#26315C"/>
    <circle cx="26.2" cy="12" r="1.5" fill="#26315C"/>
    </g>
    <g data-part="crest">
    <path class="sh" d="M24.22 0.64 C25.8 2.08 27.24 3.88 27.24 5.68 C27.24 7.48 25.8 8.56 24 8.56 C22.2 8.56 20.76 7.48 20.76 5.68 C20.76 4.38 21.48 3.52 22.2 2.94 C22.42 3.88 22.92 4.24 23.35 4.1 C22.92 2.8 23.28 1.5 24.22 0.64 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24.22 0.64 C25.8 2.08 27.24 3.88 27.24 5.68 C27.24 7.48 25.8 8.56 24 8.56 C22.2 8.56 20.76 7.48 20.76 5.68 C20.76 4.38 21.48 3.52 22.2 2.94 C22.42 3.88 22.92 4.24 23.35 4.1 C22.92 2.8 23.28 1.5 24.22 0.64 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M20 30 C14 34 12 40 15 45 C19 43 22 38 23 32 Z"/>
    <path d="M20 30 C14 34 12 40 15 45 C19 43 22 38 23 32 Z"/>
    <path class="gap" d="M28 30 C34 34 36 40 33 45 C29 43 26 38 25 32 Z"/>
    <path d="M28 30 C34 34 36 40 33 45 C29 43 26 38 25 32 Z"/>
    </g>
    <g data-part="wings">
    <path class="gap" d="M22 24 C12 27 4 20 3 7 C8 10 11 10 14 8 C15 14 19 18 23 19 Z"/>
    <path d="M22 24 C12 27 4 20 3 7 C8 10 11 10 14 8 C15 14 19 18 23 19 Z"/>
    <path class="gap" d="M26 24 C36 27 44 20 45 7 C40 10 37 10 34 8 C33 14 29 18 25 19 Z"/>
    <path d="M26 24 C36 27 44 20 45 7 C40 10 37 10 34 8 C33 14 29 18 25 19 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M24 6 C29 6 31 10 30 15 C29 19 31 23 30 28 C29 33 26 37 24 40 C22 37 19 33 18 28 C17 23 19 19 18 15 C17 10 19 6 24 6 Z"/>
    <path d="M24 6 C29 6 31 10 30 15 C29 19 31 23 30 28 C29 33 26 37 24 40 C22 37 19 33 18 28 C17 23 19 19 18 15 C17 10 19 6 24 6 Z"/>
    <circle class="ko" cx="21.8" cy="12" r="1.5"/>
    <circle class="ko" cx="26.2" cy="12" r="1.5"/>
    </g>
    <g data-part="crest">
    <path class="gap" d="M24.22 0.64 C25.8 2.08 27.24 3.88 27.24 5.68 C27.24 7.48 25.8 8.56 24 8.56 C22.2 8.56 20.76 7.48 20.76 5.68 C20.76 4.38 21.48 3.52 22.2 2.94 C22.42 3.88 22.92 4.24 23.35 4.1 C22.92 2.8 23.28 1.5 24.22 0.64 Z"/>
    <path d="M24.22 0.64 C25.8 2.08 27.24 3.88 27.24 5.68 C27.24 7.48 25.8 8.56 24 8.56 C22.2 8.56 20.76 7.48 20.76 5.68 C20.76 4.38 21.48 3.52 22.2 2.94 C22.42 3.88 22.92 4.24 23.35 4.1 C22.92 2.8 23.28 1.5 24.22 0.64 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M20 30 C14 34 12 40 15 45 C19 43 22 38 23 32 Z"/>
    <path class="s ac" d="M28 30 C34 34 36 40 33 45 C29 43 26 38 25 32 Z"/>
    </g>
    <g data-part="wings">
    <path class="s ac" d="M22 24 C12 27 4 20 3 7 C8 10 11 10 14 8 C15 14 19 18 23 19 Z"/>
    <path class="s ac" d="M26 24 C36 27 44 20 45 7 C40 10 37 10 34 8 C33 14 29 18 25 19 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M24 6 C29 6 31 10 30 15 C29 19 31 23 30 28 C29 33 26 37 24 40 C22 37 19 33 18 28 C17 23 19 19 18 15 C17 10 19 6 24 6 Z"/>
    <circle class="dot" cx="21.8" cy="12" r="1.3"/>
    <circle class="dot" cx="26.2" cy="12" r="1.3"/>
    </g>
    <g data-part="crest">
    <path class="s ac" d="M24.22 0.64 C25.8 2.08 27.24 3.88 27.24 5.68 C27.24 7.48 25.8 8.56 24 8.56 C22.2 8.56 20.76 7.48 20.76 5.68 C20.76 4.38 21.48 3.52 22.2 2.94 C22.42 3.88 22.92 4.24 23.35 4.1 C22.92 2.8 23.28 1.5 24.22 0.64 Z"/>
    </g>`,
  pen: { 0: "M20.8 31.94 L19.06 35.04 Q17.5 37.79 16.61 40.82 L15.71 43.85", 1: "M27.2 31.94 L28.94 35.04 Q30.5 37.79 31.39 40.82 L32.29 43.85", 2: [32, 6.2], 3: [21.8, 6.2] },
  parts: { tail: null, wings: null, body: null, crest: null },
  motion: [
    { verb: "pop", part: "wings", scale: 1.08, sfx: "fire" },
    { verb: "slide", part: "body", by: [0, -3], hold: 50, sfx: "none" },
  ],
};
