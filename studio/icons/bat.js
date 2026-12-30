// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bat", label: "Bat", group: "Wild animals", story: "Flutters out at dusk", color: "#6B5BB5",
  body: "creature", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bat">
    <path class="sh" d="M19 14 L20 8.4 L24 11.6 L28 8.4 L29 14 C35 9 41 9.6 46 14 C42 17 42 22 42.4 27 C38 24.6 35 26.4 33 30.4 C30 28.6 27 31 24 38 C21 31 18 28.6 15 30.4 C13 26.4 10 24.6 5.6 27 C6 22 6 17 2 14 C7 9.6 13 9 19 14 Z" fill="#534992" transform="translate(0 1.6)"/>
    <path d="M19 14 L20 8.4 L24 11.6 L28 8.4 L29 14 C35 9 41 9.6 46 14 C42 17 42 22 42.4 27 C38 24.6 35 26.4 33 30.4 C30 28.6 27 31 24 38 C21 31 18 28.6 15 30.4 C13 26.4 10 24.6 5.6 27 C6 22 6 17 2 14 C7 9.6 13 9 19 14 Z" fill="#6B5BB5"/>
    <circle cx="21.6" cy="17" r="1.6" fill="#fff"/>
    <circle cx="26.4" cy="17" r="1.6" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bat">
    <path class="gap" d="M19 14 L20 8.4 L24 11.6 L28 8.4 L29 14 C35 9 41 9.6 46 14 C42 17 42 22 42.4 27 C38 24.6 35 26.4 33 30.4 C30 28.6 27 31 24 38 C21 31 18 28.6 15 30.4 C13 26.4 10 24.6 5.6 27 C6 22 6 17 2 14 C7 9.6 13 9 19 14 Z"/>
    <path d="M19 14 L20 8.4 L24 11.6 L28 8.4 L29 14 C35 9 41 9.6 46 14 C42 17 42 22 42.4 27 C38 24.6 35 26.4 33 30.4 C30 28.6 27 31 24 38 C21 31 18 28.6 15 30.4 C13 26.4 10 24.6 5.6 27 C6 22 6 17 2 14 C7 9.6 13 9 19 14 Z"/>
    <circle class="ko" cx="21.6" cy="17" r="1.6"/>
    <circle class="ko" cx="26.4" cy="17" r="1.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bat">
    <path class="s" d="M19 14 L20 8.4 L24 11.6 L28 8.4 L29 14 C35 9 41 9.6 46 14 C42 17 42 22 42.4 27 C38 24.6 35 26.4 33 30.4 C30 28.6 27 31 24 38 C21 31 18 28.6 15 30.4 C13 26.4 10 24.6 5.6 27 C6 22 6 17 2 14 C7 9.6 13 9 19 14 Z"/>
    <circle class="dot" cx="21.6" cy="17" r="1.36"/>
    <circle class="dot" cx="26.4" cy="17" r="1.36"/>
    </g>
    </g>`,
  pen: { 0: [30.8, 7.4] },
  parts: { all: null, bat: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "squeak" },
    { verb: "pop", part: "all", scale: 0.94, sfx: "none", beats: 3, gap: 90 },
  ],
};
