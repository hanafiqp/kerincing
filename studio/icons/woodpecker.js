// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "woodpecker", label: "Woodpecker", group: "More animals", story: "Knock knock, all morning", color: "#FF5263", accent: "#A9683A",
  body: "creature", size: 0.4,
  glass: { front: ["tree", "beak", "body"], back: [], top: ["wing"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tree">
    <path class="sh" d="M38.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H38.6 A2.6 2.6 0 0 1 36 42.4 V5.6 A2.6 2.6 0 0 1 38.6 3 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M38.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H38.6 A2.6 2.6 0 0 1 36 42.4 V5.6 A2.6 2.6 0 0 1 38.6 3 Z" fill="#A9683A"/>
    </g>
    <g data-part="beak">
    <path class="sh" d="M25 10 Q25 9 25.94 9.34 L35.06 12.66 Q36 13 35.04 13.26 L25.96 15.74 Q25 16 25 15 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25 10 Q25 9 25.94 9.34 L35.06 12.66 Q36 13 35.04 13.26 L25.96 15.74 Q25 16 25 15 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9 4 C17 3 27 5 27 13 C27 18 25 21 27 26 C29 32 28 38 22 45 L16 38 C10 33 9 25 12 19 C14 15 13 10 9 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 4 C17 3 27 5 27 13 C27 18 25 21 27 26 C29 32 28 38 22 45 L16 38 C10 33 9 25 12 19 C14 15 13 10 9 4 Z" fill="#FF5263"/>
    <circle cx="21" cy="11.6" r="1.8" fill="#fff"/>
    </g>
    <g data-part="wing">
    <path class="sh" d="M14 23 C20 22 24 27 23 35 C17 34 13 30 14 23 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M14 23 C20 22 24 27 23 35 C17 34 13 30 14 23 Z" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tree">
    <path class="gap" d="M38.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H38.6 A2.6 2.6 0 0 1 36 42.4 V5.6 A2.6 2.6 0 0 1 38.6 3 Z"/>
    <path d="M38.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H38.6 A2.6 2.6 0 0 1 36 42.4 V5.6 A2.6 2.6 0 0 1 38.6 3 Z"/>
    </g>
    <g data-part="beak">
    <path class="gap" d="M25 10 Q25 9 25.94 9.34 L35.06 12.66 Q36 13 35.04 13.26 L25.96 15.74 Q25 16 25 15 Z"/>
    <path d="M25 10 Q25 9 25.94 9.34 L35.06 12.66 Q36 13 35.04 13.26 L25.96 15.74 Q25 16 25 15 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9 4 C17 3 27 5 27 13 C27 18 25 21 27 26 C29 32 28 38 22 45 L16 38 C10 33 9 25 12 19 C14 15 13 10 9 4 Z"/>
    <path d="M9 4 C17 3 27 5 27 13 C27 18 25 21 27 26 C29 32 28 38 22 45 L16 38 C10 33 9 25 12 19 C14 15 13 10 9 4 Z"/>
    <circle class="ko" cx="21" cy="11.6" r="1.8"/>
    </g>
    <g data-part="wing">
    <path class="gap" d="M14 23 C20 22 24 27 23 35 C17 34 13 30 14 23 Z"/>
    <path d="M14 23 C20 22 24 27 23 35 C17 34 13 30 14 23 Z"/>
    </g>`,
  line: `
    <g data-part="tree">
    <path class="s ac" d="M38.6 3 H42.4 A2.6 2.6 0 0 1 45 5.6 V42.4 A2.6 2.6 0 0 1 42.4 45 H38.6 A2.6 2.6 0 0 1 36 42.4 V5.6 A2.6 2.6 0 0 1 38.6 3 Z"/>
    </g>
    <g data-part="beak">
    <path class="s ac" d="M25 10 Q25 9 25.94 9.34 L35.06 12.66 Q36 13 35.04 13.26 L25.96 15.74 Q25 16 25 15 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9 4 C17 3 27 5 27 13 C27 18 25 21 27 26 C29 32 28 38 22 45 L16 38 C10 33 9 25 12 19 C14 15 13 10 9 4 Z"/>
    <circle class="dot" cx="21" cy="11.6" r="1.53"/>
    </g>
    <g data-part="wing">
    <path class="s ac" d="M14 23 C20 22 24 27 23 35 C17 34 13 30 14 23 Z"/>
    </g>`,
  pen: { 0: [9.8, 6.9], 2: [33.2, 7.1], 4: "M14.34 26.46 L17.72 27.46 L21.62 34.29" },
  parts: { tree: null, beak: null, body: null, wing: null },
  motion: [
    { verb: "ring", part: "body", pivot: [20, 44], amp: 12, cycles: 3, tone: "none", sfx: "knock" },
    { verb: "ring", part: "beak", pivot: [20, 44], amp: 12, cycles: 3, tone: "none", sfx: "none" },
    { verb: "ring", part: "wing", pivot: [20, 44], amp: 12, cycles: 3, tone: "none", sfx: "none" },
  ],
};
