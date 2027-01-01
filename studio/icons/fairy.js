// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fairy", label: "Fairy", group: "Tales & fantasy", story: "Was that a moth", color: "#FF5C93", accent: "#16B8C4",
  body: "creature", size: 0.1,
  glass: { front: ["body", "star"], back: ["wings"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wings">
    <path class="sh" d="M21 22 C10 23 3 15 6 7 C15 5 21 12 23 20 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M21 22 C10 23 3 15 6 7 C15 5 21 12 23 20 Z" fill="#16B8C4"/>
    <path class="sh" d="M27 22 C38 23 45 15 42 7 C33 5 27 12 25 20 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M27 22 C38 23 45 15 42 7 C33 5 27 12 25 20 Z" fill="#16B8C4"/>
    <path class="sh" d="M21 25 C13 26 9 32 12 38 C18 37 22 32 23 26 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M21 25 C13 26 9 32 12 38 C18 37 22 32 23 26 Z" fill="#16B8C4"/>
    <path class="sh" d="M27 25 C35 26 39 32 36 38 C30 37 26 32 25 26 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M27 25 C35 26 39 32 36 38 C30 37 26 32 25 26 Z" fill="#16B8C4"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M17.6 12.6 A6.4 6.4 0 1 0 30.4 12.6 A6.4 6.4 0 1 0 17.6 12.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17.6 12.6 A6.4 6.4 0 1 0 30.4 12.6 A6.4 6.4 0 1 0 17.6 12.6 Z" fill="#FF5C93"/>
    <path class="sh" d="M24 19 C28 19 29 23 30 29 L33 41 H15 L18 29 C19 23 20 19 24 19 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 19 C28 19 29 23 30 29 L33 41 H15 L18 29 C19 23 20 19 24 19 Z" fill="#FF5C93"/>
    </g>
    <g data-part="star">
    <path class="sh" d="M38.6 36 C39.4 39.5 40.1 40.2 43.6 41 C40.1 41.8 39.4 42.5 38.6 46 C37.800000000000004 42.5 37.1 41.8 33.6 41 C37.1 40.2 37.800000000000004 39.5 38.6 36 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38.6 36 C39.4 39.5 40.1 40.2 43.6 41 C40.1 41.8 39.4 42.5 38.6 46 C37.800000000000004 42.5 37.1 41.8 33.6 41 C37.1 40.2 37.800000000000004 39.5 38.6 36 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wings">
    <path class="gap" d="M21 22 C10 23 3 15 6 7 C15 5 21 12 23 20 Z"/>
    <path d="M21 22 C10 23 3 15 6 7 C15 5 21 12 23 20 Z"/>
    <path class="gap" d="M27 22 C38 23 45 15 42 7 C33 5 27 12 25 20 Z"/>
    <path d="M27 22 C38 23 45 15 42 7 C33 5 27 12 25 20 Z"/>
    <path class="gap" d="M21 25 C13 26 9 32 12 38 C18 37 22 32 23 26 Z"/>
    <path d="M21 25 C13 26 9 32 12 38 C18 37 22 32 23 26 Z"/>
    <path class="gap" d="M27 25 C35 26 39 32 36 38 C30 37 26 32 25 26 Z"/>
    <path d="M27 25 C35 26 39 32 36 38 C30 37 26 32 25 26 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M17.6 12.6 A6.4 6.4 0 1 0 30.4 12.6 A6.4 6.4 0 1 0 17.6 12.6 Z"/>
    <path d="M17.6 12.6 A6.4 6.4 0 1 0 30.4 12.6 A6.4 6.4 0 1 0 17.6 12.6 Z"/>
    <path class="gap" d="M24 19 C28 19 29 23 30 29 L33 41 H15 L18 29 C19 23 20 19 24 19 Z"/>
    <path d="M24 19 C28 19 29 23 30 29 L33 41 H15 L18 29 C19 23 20 19 24 19 Z"/>
    </g>
    <g data-part="star">
    <path class="gap" d="M38.6 36 C39.4 39.5 40.1 40.2 43.6 41 C40.1 41.8 39.4 42.5 38.6 46 C37.800000000000004 42.5 37.1 41.8 33.6 41 C37.1 40.2 37.800000000000004 39.5 38.6 36 Z"/>
    <path d="M38.6 36 C39.4 39.5 40.1 40.2 43.6 41 C40.1 41.8 39.4 42.5 38.6 46 C37.800000000000004 42.5 37.1 41.8 33.6 41 C37.1 40.2 37.800000000000004 39.5 38.6 36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wings">
    <path class="s ac" d="M21 22 C10 23 3 15 6 7 C15 5 21 12 23 20 Z"/>
    <path class="s ac" d="M27 22 C38 23 45 15 42 7 C33 5 27 12 25 20 Z"/>
    <path class="s ac" d="M21 25 C13 26 9 32 12 38 C18 37 22 32 23 26 Z"/>
    <path class="s ac" d="M27 25 C35 26 39 32 36 38 C30 37 26 32 25 26 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M17.6 12.6 A6.4 6.4 0 1 0 30.4 12.6 A6.4 6.4 0 1 0 17.6 12.6 Z"/>
    <path class="s" d="M24 19 C28 19 29 23 30 29 L33 41 H15 L18 29 C19 23 20 19 24 19 Z"/>
    </g>
    <g data-part="star">
    <path class="s ac" d="M38.6 36 C39.4 39.5 40.1 40.2 43.6 41 C40.1 41.8 39.4 42.5 38.6 46 C37.800000000000004 42.5 37.1 41.8 33.6 41 C37.1 40.2 37.800000000000004 39.5 38.6 36 Z"/>
    </g>
    </g>`,
  pen: { 0: [27.2, 6.2], 2: "M21.64 26.45 L16 31.77 Q15.54 32.21 15.34 32.82 Q15.14 33.43 15.19 34.07 L15.34 36.48", 3: "M26.36 26.45 L32 31.77 Q32.46 32.21 32.66 32.82 Q32.86 33.43 32.81 34.07 L32.66 36.48", 5: [32, 6.2] },
  parts: { all: null, wings: "all", body: "all", star: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "sparkle" },
  ],
};
