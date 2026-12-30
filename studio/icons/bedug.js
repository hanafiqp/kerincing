// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bedug", label: "Bedug", group: "Holidays", story: "Booms at dusk", color: "#FF5263", accent: "#C98A3A",
  body: "wood", size: 4,
  glass: { front: ["drum"], back: ["stand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stand">
    <path class="sh" d="M6.53 25.59 A2.5 2.5 0 0 1 11.47 26.41 L8.47 44.41 A2.5 2.5 0 0 1 3.53 43.59 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M6.53 25.59 A2.5 2.5 0 0 1 11.47 26.41 L8.47 44.41 A2.5 2.5 0 0 1 3.53 43.59 Z" fill="#C98A3A"/>
    <path class="sh" d="M36.53 26.41 A2.5 2.5 0 0 1 41.47 25.59 L44.47 43.59 A2.5 2.5 0 0 1 39.53 44.41 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M36.53 26.41 A2.5 2.5 0 0 1 41.47 25.59 L44.47 43.59 A2.5 2.5 0 0 1 39.53 44.41 Z" fill="#C98A3A"/>
    <path class="sh" d="M8 40.2 A2.2 2.2 0 0 1 8 35.8 L40 35.8 A2.2 2.2 0 0 1 40 40.2 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8 40.2 A2.2 2.2 0 0 1 8 35.8 L40 35.8 A2.2 2.2 0 0 1 40 40.2 Z" fill="#C98A3A"/>
    </g>
    <g data-part="drum">
    <path class="sh" d="M10 7 H38 C41 13 41 25 38 31 H10 C7 25 7 13 10 7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M10 7 H38 C41 13 41 25 38 31 H10 C7 25 7 13 10 7 Z" fill="#FF5263"/>
    <path d="M15.6 19 A8.4 8.4 0 1 0 32.4 19 A8.4 8.4 0 1 0 15.6 19 Z" fill="#ffd9dd"/>
    <circle cx="24" cy="19" r="2" fill="#c14256"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stand">
    <path class="gap" d="M6.53 25.59 A2.5 2.5 0 0 1 11.47 26.41 L8.47 44.41 A2.5 2.5 0 0 1 3.53 43.59 Z"/>
    <path d="M6.53 25.59 A2.5 2.5 0 0 1 11.47 26.41 L8.47 44.41 A2.5 2.5 0 0 1 3.53 43.59 Z"/>
    <path class="gap" d="M36.53 26.41 A2.5 2.5 0 0 1 41.47 25.59 L44.47 43.59 A2.5 2.5 0 0 1 39.53 44.41 Z"/>
    <path d="M36.53 26.41 A2.5 2.5 0 0 1 41.47 25.59 L44.47 43.59 A2.5 2.5 0 0 1 39.53 44.41 Z"/>
    <path class="gap" d="M8 40.2 A2.2 2.2 0 0 1 8 35.8 L40 35.8 A2.2 2.2 0 0 1 40 40.2 Z"/>
    <path d="M8 40.2 A2.2 2.2 0 0 1 8 35.8 L40 35.8 A2.2 2.2 0 0 1 40 40.2 Z"/>
    </g>
    <g data-part="drum">
    <path class="gap" d="M10 7 H38 C41 13 41 25 38 31 H10 C7 25 7 13 10 7 Z"/>
    <path d="M10 7 H38 C41 13 41 25 38 31 H10 C7 25 7 13 10 7 Z"/>
    <path class="ko" d="M15.6 19 A8.4 8.4 0 1 0 32.4 19 A8.4 8.4 0 1 0 15.6 19 Z"/>
    <circle class="ko" cx="24" cy="19" r="2"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s ac" d="M6.53 25.59 A2.5 2.5 0 0 1 11.47 26.41 L8.47 44.41 A2.5 2.5 0 0 1 3.53 43.59 Z"/>
    <path class="s ac" d="M36.53 26.41 A2.5 2.5 0 0 1 41.47 25.59 L44.47 43.59 A2.5 2.5 0 0 1 39.53 44.41 Z"/>
    <path class="s ac" d="M8 40.2 A2.2 2.2 0 0 1 8 35.8 L40 35.8 A2.2 2.2 0 0 1 40 40.2 Z"/>
    </g>
    <g data-part="drum">
    <path class="s" d="M10 7 H38 C41 13 41 25 38 31 H10 C7 25 7 13 10 7 Z"/>
    <path class="s lt" d="M15.6 19 A8.4 8.4 0 1 0 32.4 19 A8.4 8.4 0 1 0 15.6 19 Z"/>
    <circle class="dot" cx="24" cy="19" r="1.7"/>
    </g>`,
  pen: { 0: "M9.16 25.01 L5.84 44.99", 1: "M38.84 25.01 L42.16 44.99", 2: "M7.3 38 L40.7 38", 3: [29.6, 7.3] },
  parts: { stand: null, drum: null },
  motion: [
    { verb: "press", part: "drum", depth: 2.8, sfx: "boot" },
  ],
};
