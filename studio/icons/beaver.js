// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beaver", label: "Beaver", group: "Wild animals", story: "Dam good work", color: "#A9683A", accent: "#5E3A22",
  body: "creature", size: 1,
  glass: { front: ["tail", "body"], back: [], top: ["log", "teeth"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M10.28 26.24 L16.03 28.56 A5.4 5.4 22 0 1 19.01 35.59 L18.56 36.7 A5.4 5.4 22 0 1 11.53 39.69 L5.79 37.36 A5.4 5.4 22 0 1 2.8 30.33 L3.25 29.22 A5.4 5.4 22 0 1 10.28 26.24 Z" fill="#4a3026" transform="translate(0 1.6)"/>
    <path d="M10.28 26.24 L16.03 28.56 A5.4 5.4 22 0 1 19.01 35.59 L18.56 36.7 A5.4 5.4 22 0 1 11.53 39.69 L5.79 37.36 A5.4 5.4 22 0 1 2.8 30.33 L3.25 29.22 A5.4 5.4 22 0 1 10.28 26.24 Z" fill="#5E3A22"/>
    <path d="M6.36 31.13 L14.71 34.5" fill="none" stroke="#FFE3B0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M15 43 C13 32 17 23 24 20 C22 12 27 5 35 5 C42 5 45.6 10 45 16 C44.6 20 41 22.6 38 23 C41 30 41 38 38 44.6 H17 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M15 43 C13 32 17 23 24 20 C22 12 27 5 35 5 C42 5 45.6 10 45 16 C44.6 20 41 22.6 38 23 C41 30 41 38 38 44.6 H17 Z" fill="#A9683A"/>
    <circle cx="35.6" cy="12.6" r="1.9" fill="#26315C"/>
    <circle cx="44" cy="14" r="1.6" fill="#26315C"/>
    </g>
    <g data-part="log">
    <path class="sh" d="M28 36 A3 3 0 0 1 28 30 L43 30 A3 3 0 0 1 43 36 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M28 36 A3 3 0 0 1 28 30 L43 30 A3 3 0 0 1 43 36 Z" fill="#C98A3A"/>
    </g>
    <g data-part="teeth">
    <path class="sh" d="M39.6 20 H42.2 A1.2 1.2 0 0 1 43.4 21.2 V24.8 A1.2 1.2 0 0 1 42.2 26 H39.6 A1.2 1.2 0 0 1 38.4 24.8 V21.2 A1.2 1.2 0 0 1 39.6 20 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M39.6 20 H42.2 A1.2 1.2 0 0 1 43.4 21.2 V24.8 A1.2 1.2 0 0 1 42.2 26 H39.6 A1.2 1.2 0 0 1 38.4 24.8 V21.2 A1.2 1.2 0 0 1 39.6 20 Z" fill="#FFE3B0"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M10.28 26.24 L16.03 28.56 A5.4 5.4 22 0 1 19.01 35.59 L18.56 36.7 A5.4 5.4 22 0 1 11.53 39.69 L5.79 37.36 A5.4 5.4 22 0 1 2.8 30.33 L3.25 29.22 A5.4 5.4 22 0 1 10.28 26.24 Z"/>
    <path d="M10.28 26.24 L16.03 28.56 A5.4 5.4 22 0 1 19.01 35.59 L18.56 36.7 A5.4 5.4 22 0 1 11.53 39.69 L5.79 37.36 A5.4 5.4 22 0 1 2.8 30.33 L3.25 29.22 A5.4 5.4 22 0 1 10.28 26.24 Z"/>
    <path class="ko" d="M6.33 31.22 Q5.88 32.33 6.99 32.78 L13.11 35.25 Q14.22 35.7 14.67 34.59 L14.74 34.41 Q15.19 33.3 14.08 32.85 L7.96 30.37 Q6.85 29.93 6.4 31.04 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M15 43 C13 32 17 23 24 20 C22 12 27 5 35 5 C42 5 45.6 10 45 16 C44.6 20 41 22.6 38 23 C41 30 41 38 38 44.6 H17 Z"/>
    <path d="M15 43 C13 32 17 23 24 20 C22 12 27 5 35 5 C42 5 45.6 10 45 16 C44.6 20 41 22.6 38 23 C41 30 41 38 38 44.6 H17 Z"/>
    <circle class="ko" cx="35.6" cy="12.6" r="1.9"/>
    <circle class="ko" cx="44" cy="14" r="1.6"/>
    </g>
    <g data-part="log">
    <path class="gap" d="M28 36 A3 3 0 0 1 28 30 L43 30 A3 3 0 0 1 43 36 Z"/>
    <path d="M28 36 A3 3 0 0 1 28 30 L43 30 A3 3 0 0 1 43 36 Z"/>
    </g>
    <g data-part="teeth">
    <path class="gap" d="M39.6 20 H42.2 A1.2 1.2 0 0 1 43.4 21.2 V24.8 A1.2 1.2 0 0 1 42.2 26 H39.6 A1.2 1.2 0 0 1 38.4 24.8 V21.2 A1.2 1.2 0 0 1 39.6 20 Z"/>
    <path d="M39.6 20 H42.2 A1.2 1.2 0 0 1 43.4 21.2 V24.8 A1.2 1.2 0 0 1 42.2 26 H39.6 A1.2 1.2 0 0 1 38.4 24.8 V21.2 A1.2 1.2 0 0 1 39.6 20 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M10.28 26.24 L16.03 28.56 A5.4 5.4 22 0 1 19.01 35.59 L18.56 36.7 A5.4 5.4 22 0 1 11.53 39.69 L5.79 37.36 A5.4 5.4 22 0 1 2.8 30.33 L3.25 29.22 A5.4 5.4 22 0 1 10.28 26.24 Z"/>
    <path d="M6.36 31.13 L14.71 34.5"/>
    </g>
    <g data-part="body">
    <path class="s" d="M15 43 C13 32 17 23 24 20 C22 12 27 5 35 5 C42 5 45.6 10 45 16 C44.6 20 41 22.6 38 23 C41 30 41 38 38 44.6 H17 Z"/>
    <circle class="dot" cx="35.6" cy="12.6" r="1.61"/>
    <circle class="dot" cx="44" cy="14" r="1.36"/>
    </g>
    <g data-part="log">
    <path class="s ac" d="M28 36 A3 3 0 0 1 28 30 L43 30 A3 3 0 0 1 43 36 Z"/>
    </g>
    <g data-part="teeth">
    <path class="s ac" d="M39.6 20 H42.2 A1.2 1.2 0 0 1 43.4 21.2 V24.8 A1.2 1.2 0 0 1 42.2 26 H39.6 A1.2 1.2 0 0 1 38.4 24.8 V21.2 A1.2 1.2 0 0 1 39.6 20 Z"/>
    </g>`,
  pen: { 2: [46.4, 7.4], 5: "M26.5 33 L44.5 33" },
  parts: { tail: null, body: null, log: null, teeth: null },
  motion: [
    { verb: "slide", part: "log", by: [2, 0], hold: 50, sfx: "crunch" },
    { verb: "ring", part: "tail", pivot: [18, 36], amp: 9, cycles: 2, tone: "none", sfx: "none" },
  ],
};
