// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "onigiri", label: "Onigiri", group: "Snacks & sweets", story: "Wrapped for the train", color: "#A3B1CC", accent: "#6674C8",
  body: "food", size: 0.3,
  glass: { front: ["rice"], back: [], top: ["wrap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="rice">
    <path class="sh" d="M20 6 C22 3.4 26 3.4 28 6 L43.4 33 C46 38 43 43 38 43 H10 C5 43 2 38 4.6 33 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M20 6 C22 3.4 26 3.4 28 6 L43.4 33 C46 38 43 43 38 43 H10 C5 43 2 38 4.6 33 Z" fill="#A3B1CC"/>
    <circle cx="24" cy="16" r="2" fill="#fff"/>
    <circle cx="17.6" cy="23.6" r="2" fill="#fff"/>
    <circle cx="30.4" cy="23.6" r="2" fill="#fff"/>
    </g>
    <g data-part="wrap">
    <path class="sh" d="M17.4 28 H30.6 A2.4 2.4 0 0 1 33 30.4 V42 A2.4 2.4 0 0 1 30.6 44.4 H17.4 A2.4 2.4 0 0 1 15 42 V30.4 A2.4 2.4 0 0 1 17.4 28 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M17.4 28 H30.6 A2.4 2.4 0 0 1 33 30.4 V42 A2.4 2.4 0 0 1 30.6 44.4 H17.4 A2.4 2.4 0 0 1 15 42 V30.4 A2.4 2.4 0 0 1 17.4 28 Z" fill="#6674C8"/>
    <path d="M20 36 L28 36" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="rice">
    <path class="gap" d="M20 6 C22 3.4 26 3.4 28 6 L43.4 33 C46 38 43 43 38 43 H10 C5 43 2 38 4.6 33 Z"/>
    <path d="M20 6 C22 3.4 26 3.4 28 6 L43.4 33 C46 38 43 43 38 43 H10 C5 43 2 38 4.6 33 Z"/>
    <circle class="ko" cx="24" cy="16" r="2"/>
    <circle class="ko" cx="17.6" cy="23.6" r="2"/>
    <circle class="ko" cx="30.4" cy="23.6" r="2"/>
    </g>
    <g data-part="wrap">
    <path class="gap" d="M17.4 28 H30.6 A2.4 2.4 0 0 1 33 30.4 V42 A2.4 2.4 0 0 1 30.6 44.4 H17.4 A2.4 2.4 0 0 1 15 42 V30.4 A2.4 2.4 0 0 1 17.4 28 Z"/>
    <path d="M17.4 28 H30.6 A2.4 2.4 0 0 1 33 30.4 V42 A2.4 2.4 0 0 1 30.6 44.4 H17.4 A2.4 2.4 0 0 1 15 42 V30.4 A2.4 2.4 0 0 1 17.4 28 Z"/>
    <path class="ko" d="M20 36.1 Q20 37.4 21.3 37.4 L26.7 37.4 Q28 37.4 28 36.1 L28 35.9 Q28 34.6 26.7 34.6 L21.3 34.6 Q20 34.6 20 35.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="rice">
    <path class="s" d="M20 6 C22 3.4 26 3.4 28 6 L43.4 33 C46 38 43 43 38 43 H10 C5 43 2 38 4.6 33 Z"/>
    <circle class="dot" cx="24" cy="16" r="1.7"/>
    <circle class="dot" cx="17.6" cy="23.6" r="1.7"/>
    <circle class="dot" cx="30.4" cy="23.6" r="1.7"/>
    </g>
    <g data-part="wrap">
    <path class="s ac" d="M17.4 28 H30.6 A2.4 2.4 0 0 1 33 30.4 V42 A2.4 2.4 0 0 1 30.6 44.4 H17.4 A2.4 2.4 0 0 1 15 42 V30.4 A2.4 2.4 0 0 1 17.4 28 Z"/>
    <path d="M20 36 L28 36"/>
    </g>
    </g>`,
  pen: { 0: [17.6, 7.4] },
  parts: { all: null, rice: "all", wrap: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
