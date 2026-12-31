// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "book-music", label: "Book music", group: "Reading & notes", story: "Cover lifts, note dances", color: "#7C5CFF", accent: "#FF5C93",
  body: "paper", size: 1.1,
  glass: { front: ["mark"], back: ["pages", "cover"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pages">
    <path class="sh" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z" fill="#6049c9" transform="translate(0 1.6)"/>
    <path d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z" fill="#7C5CFF"/>
    <path d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z" fill="#e2dbff"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z" fill="#6049c9" transform="translate(0 1.6)"/>
    <path d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z" fill="#7C5CFF"/>
    <path d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z" fill="#e2dbff"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z" fill="#FF5C93"/>
    <path class="sh" d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z" fill="#FF5C93"/>
    <path class="sh" d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pages">
    <path class="gap" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path class="ko" d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path class="ko" d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z"/>
    <path class="gap" d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z"/>
    <path class="gap" d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z"/>
    <path d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z"/>
    <path d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z"/>
    <path d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z"/>
    </g>`,
  line: `
    <g data-part="pages">
    <path class="s" d="M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z"/>
    <path class="s lt" d="M13.4 35 H37.6 A2.4 2.4 0 0 1 40 37.4 V37.6 A2.4 2.4 0 0 1 37.6 40 H13.4 A2.4 2.4 0 0 1 11 37.6 V37.4 A2.4 2.4 0 0 1 13.4 35 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z"/>
    <path class="s lt" d="M16.6 11.4 H30.4 A2.6 2.6 0 0 1 33 14 V17.4 A2.6 2.6 0 0 1 30.4 20 H16.6 A2.6 2.6 0 0 1 14 17.4 V14 A2.6 2.6 0 0 1 16.6 11.4 Z"/>
    </g>
    <g data-part="mark">
    <path d="M33.8 39 V30.6 L41.8 29.2 V37.6"/>
    <path class="s ac" d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z"/>
    <path class="s ac" d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z"/>
    </g>`,
  pen: { 1: "M38.7 37.5 L12.3 37.5", 2: [32.6, 7.4] },
  parts: { pages: null, cover: null, mark: null },
  motion: [
    { verb: "open", part: "cover", hinge: [7, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper" },
    { verb: "ring", part: "mark", pivot: [35.6, 40.6], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
