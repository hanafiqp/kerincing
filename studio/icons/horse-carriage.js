// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "horse-carriage", label: "Horse carriage", group: "More vehicles", story: "Clip, clop, clip, clop", color: "#FF5C93", accent: "#C98A3A",
  body: "wood", size: 3,
  glass: { front: ["body"], back: ["pole", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M36 27.1 Q36 29 37.9 29 L41.93 29 Q43.13 29 43.75 27.97 L45.74 24.66 Q46.71 23.03 45.09 22.05 L44.91 21.95 Q43.29 20.97 42.31 22.6 L41.49 23.97 Q40.87 25 39.67 25 L37.9 25 Q36 25 36 26.9 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M36 27.1 Q36 29 37.9 29 L41.93 29 Q43.13 29 43.75 27.97 L45.74 24.66 Q46.71 23.03 45.09 22.05 L44.91 21.95 Q43.29 20.97 42.31 22.6 L41.49 23.97 Q40.87 25 39.67 25 L37.9 25 Q36 25 36 26.9 Z" fill="#C98A3A"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M7 11 C7 7 10 5 15 5 H26 C33 5 37 11 37 19 C37 26 33 31 27 31 H15 C9 31 6 26 5 20 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7 11 C7 7 10 5 15 5 H26 C33 5 37 11 37 19 C37 26 33 31 27 31 H15 C9 31 6 26 5 20 Z" fill="#FF5C93"/>
    <path d="M16 10 H26.2 A2.4 2.4 0 0 1 28.6 12.4 V16.6 A2.4 2.4 0 0 1 26.2 19 H16 A2.4 2.4 0 0 1 13.6 16.6 V12.4 A2.4 2.4 0 0 1 16 10 Z" fill="#ffdbe7"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M4.4 35.4 A8.6 8.6 0 1 0 21.6 35.4 A8.6 8.6 0 1 0 4.4 35.4 Z M13 31.4 A4 4 0 1 1 13 39.4 A4 4 0 1 1 13 31.4 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M4.4 35.4 A8.6 8.6 0 1 0 21.6 35.4 A8.6 8.6 0 1 0 4.4 35.4 Z M13 31.4 A4 4 0 1 1 13 39.4 A4 4 0 1 1 13 31.4 Z" fill="#C98A3A"/>
    <path class="sh" d="M23 35.4 A8.6 8.6 0 1 0 40.2 35.4 A8.6 8.6 0 1 0 23 35.4 Z M31.6 31.4 A4 4 0 1 1 31.6 39.4 A4 4 0 1 1 31.6 31.4 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M23 35.4 A8.6 8.6 0 1 0 40.2 35.4 A8.6 8.6 0 1 0 23 35.4 Z M31.6 31.4 A4 4 0 1 1 31.6 39.4 A4 4 0 1 1 31.6 31.4 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M36 27.1 Q36 29 37.9 29 L41.93 29 Q43.13 29 43.75 27.97 L45.74 24.66 Q46.71 23.03 45.09 22.05 L44.91 21.95 Q43.29 20.97 42.31 22.6 L41.49 23.97 Q40.87 25 39.67 25 L37.9 25 Q36 25 36 26.9 Z"/>
    <path d="M36 27.1 Q36 29 37.9 29 L41.93 29 Q43.13 29 43.75 27.97 L45.74 24.66 Q46.71 23.03 45.09 22.05 L44.91 21.95 Q43.29 20.97 42.31 22.6 L41.49 23.97 Q40.87 25 39.67 25 L37.9 25 Q36 25 36 26.9 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M7 11 C7 7 10 5 15 5 H26 C33 5 37 11 37 19 C37 26 33 31 27 31 H15 C9 31 6 26 5 20 Z"/>
    <path d="M7 11 C7 7 10 5 15 5 H26 C33 5 37 11 37 19 C37 26 33 31 27 31 H15 C9 31 6 26 5 20 Z"/>
    <path class="ko" d="M16 10 H26.2 A2.4 2.4 0 0 1 28.6 12.4 V16.6 A2.4 2.4 0 0 1 26.2 19 H16 A2.4 2.4 0 0 1 13.6 16.6 V12.4 A2.4 2.4 0 0 1 16 10 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M4.4 35.4 A8.6 8.6 0 1 0 21.6 35.4 A8.6 8.6 0 1 0 4.4 35.4 Z M13 31.4 A4 4 0 1 1 13 39.4 A4 4 0 1 1 13 31.4 Z"/>
    <path d="M4.4 35.4 A8.6 8.6 0 1 0 21.6 35.4 A8.6 8.6 0 1 0 4.4 35.4 Z M13 31.4 A4 4 0 1 1 13 39.4 A4 4 0 1 1 13 31.4 Z"/>
    <path class="gap" d="M23 35.4 A8.6 8.6 0 1 0 40.2 35.4 A8.6 8.6 0 1 0 23 35.4 Z M31.6 31.4 A4 4 0 1 1 31.6 39.4 A4 4 0 1 1 31.6 31.4 Z"/>
    <path d="M23 35.4 A8.6 8.6 0 1 0 40.2 35.4 A8.6 8.6 0 1 0 23 35.4 Z M31.6 31.4 A4 4 0 1 1 31.6 39.4 A4 4 0 1 1 31.6 31.4 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M36 27.1 Q36 29 37.9 29 L41.93 29 Q43.13 29 43.75 27.97 L45.74 24.66 Q46.71 23.03 45.09 22.05 L44.91 21.95 Q43.29 20.97 42.31 22.6 L41.49 23.97 Q40.87 25 39.67 25 L37.9 25 Q36 25 36 26.9 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M7 11 C7 7 10 5 15 5 H26 C33 5 37 11 37 19 C37 26 33 31 27 31 H15 C9 31 6 26 5 20 Z"/>
    <path class="s lt" d="M16 10 H26.2 A2.4 2.4 0 0 1 28.6 12.4 V16.6 A2.4 2.4 0 0 1 26.2 19 H16 A2.4 2.4 0 0 1 13.6 16.6 V12.4 A2.4 2.4 0 0 1 16 10 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M4.4 35.4 A8.6 8.6 0 1 0 21.6 35.4 A8.6 8.6 0 1 0 4.4 35.4 Z M13 31.4 A4 4 0 1 1 13 39.4 A4 4 0 1 1 13 31.4 Z"/>
    <path class="s ac" d="M23 35.4 A8.6 8.6 0 1 0 40.2 35.4 A8.6 8.6 0 1 0 23 35.4 Z M31.6 31.4 A4 4 0 1 1 31.6 39.4 A4 4 0 1 1 31.6 31.4 Z"/>
    </g>`,
  parts: { pole: null, body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [3, 0], hold: 50, sfx: "chop" },
    { verb: "slide", part: "wheels", by: [3, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "pole", by: [3, 0], hold: 50, sfx: "none" },
  ],
};
