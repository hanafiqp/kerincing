// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "planet-earth", label: "Planet earth", group: "Space", story: "Home turns once", color: "#2F8BFF", accent: "#35C46B",
  body: "water", size: 1.6,
  glass: { front: ["sea"], top: ["land"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sea">
    <path class="sh" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#276cc9" transform="translate(0 1.6)"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#2F8BFF"/>
    </g>
    <g data-part="land">
    <path class="sh" d="M9 14.4 C13 8.4 19 6 24.4 6.6 C26 10 21 11.6 21.4 14.6 C21.8 18 17.4 17 16.4 20.4 C15.6 23.4 10.4 22 7.4 20.4 C7.6 18 8 16 9 14.4 Z" fill="#2b965c" transform="translate(0 0)"/>
    <path d="M9 14.4 C13 8.4 19 6 24.4 6.6 C26 10 21 11.6 21.4 14.6 C21.8 18 17.4 17 16.4 20.4 C15.6 23.4 10.4 22 7.4 20.4 C7.6 18 8 16 9 14.4 Z" fill="#35C46B"/>
    <path class="sh" d="M27 19 C32 16.4 39.4 17 42.6 20.4 C44 27 41 34 36 38 C31.4 38.6 32.4 32 29.4 30 C25 27.6 23 21.6 27 19 Z" fill="#2b965c" transform="translate(0 0)"/>
    <path d="M27 19 C32 16.4 39.4 17 42.6 20.4 C44 27 41 34 36 38 C31.4 38.6 32.4 32 29.4 30 C25 27.6 23 21.6 27 19 Z" fill="#35C46B"/>
    <path class="sh" d="M13 29 C17 28 21 31 20.4 35 C20 38.6 17.4 40 15 40 C11 37.6 8.6 33.6 8 31 C9.4 29.6 11 29.4 13 29 Z" fill="#2b965c" transform="translate(0 0)"/>
    <path d="M13 29 C17 28 21 31 20.4 35 C20 38.6 17.4 40 15 40 C11 37.6 8.6 33.6 8 31 C9.4 29.6 11 29.4 13 29 Z" fill="#35C46B"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sea">
    <path class="gap" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    </g>
    <g data-part="land">
    <path class="gap" d="M9 14.4 C13 8.4 19 6 24.4 6.6 C26 10 21 11.6 21.4 14.6 C21.8 18 17.4 17 16.4 20.4 C15.6 23.4 10.4 22 7.4 20.4 C7.6 18 8 16 9 14.4 Z"/>
    <path d="M9 14.4 C13 8.4 19 6 24.4 6.6 C26 10 21 11.6 21.4 14.6 C21.8 18 17.4 17 16.4 20.4 C15.6 23.4 10.4 22 7.4 20.4 C7.6 18 8 16 9 14.4 Z"/>
    <path class="gap" d="M27 19 C32 16.4 39.4 17 42.6 20.4 C44 27 41 34 36 38 C31.4 38.6 32.4 32 29.4 30 C25 27.6 23 21.6 27 19 Z"/>
    <path d="M27 19 C32 16.4 39.4 17 42.6 20.4 C44 27 41 34 36 38 C31.4 38.6 32.4 32 29.4 30 C25 27.6 23 21.6 27 19 Z"/>
    <path class="gap" d="M13 29 C17 28 21 31 20.4 35 C20 38.6 17.4 40 15 40 C11 37.6 8.6 33.6 8 31 C9.4 29.6 11 29.4 13 29 Z"/>
    <path d="M13 29 C17 28 21 31 20.4 35 C20 38.6 17.4 40 15 40 C11 37.6 8.6 33.6 8 31 C9.4 29.6 11 29.4 13 29 Z"/>
    </g>`,
  line: `
    <g data-part="sea">
    <path class="s" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    </g>
    <g data-part="land">
    <path class="s ac" d="M9 14.4 C13 8.4 19 6 24.4 6.6 C26 10 21 11.6 21.4 14.6 C21.8 18 17.4 17 16.4 20.4 C15.6 23.4 10.4 22 7.4 20.4 C7.6 18 8 16 9 14.4 Z"/>
    <path class="s ac" d="M27 19 C32 16.4 39.4 17 42.6 20.4 C44 27 41 34 36 38 C31.4 38.6 32.4 32 29.4 30 C25 27.6 23 21.6 27 19 Z"/>
    <path class="s ac" d="M13 29 C17 28 21 31 20.4 35 C20 38.6 17.4 40 15 40 C11 37.6 8.6 33.6 8 31 C9.4 29.6 11 29.4 13 29 Z"/>
    </g>`,
  pen: { 0: [75.8, 7.4] },
  parts: { sea: null, land: null },
  motion: [
    { verb: "ring", part: "land", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "rain" },
  ],
};
