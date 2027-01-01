// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moose", label: "Moose", group: "Wild animals", story: "Stands in the road", color: "#A9683A", accent: "#C98A3A",
  body: "creature", size: 5,
  glass: { front: ["head"], back: ["ears"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M17 15 C10 17 4 14 3 5 C6 8 7 8 8 4 C10 8 11 8 13 4 C13.6 9 17 11 19 12 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M17 15 C10 17 4 14 3 5 C6 8 7 8 8 4 C10 8 11 8 13 4 C13.6 9 17 11 19 12 Z" fill="#C98A3A"/>
    <path class="sh" d="M31 15 C38 17 44 14 45 5 C42 8 41 8 40 4 C38 8 37 8 35 4 C34.4 9 31 11 29 12 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M31 15 C38 17 44 14 45 5 C42 8 41 8 40 4 C38 8 37 8 35 4 C34.4 9 31 11 29 12 Z" fill="#C98A3A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 11 C30 11 33 15 33 20 C33 25 32 27 33 32 C35 38 31 44.6 24 44.6 C17 44.6 13 38 15 32 C16 27 15 25 15 20 C15 15 18 11 24 11 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M24 11 C30 11 33 15 33 20 C33 25 32 27 33 32 C35 38 31 44.6 24 44.6 C17 44.6 13 38 15 32 C16 27 15 25 15 20 C15 15 18 11 24 11 Z" fill="#A9683A"/>
    <circle cx="19" cy="21" r="2" fill="#26315C"/>
    <circle cx="29" cy="21" r="2" fill="#26315C"/>
    <circle cx="20.4" cy="37" r="1.8" fill="#26315C"/>
    <circle cx="27.6" cy="37" r="1.8" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M17 15 C10 17 4 14 3 5 C6 8 7 8 8 4 C10 8 11 8 13 4 C13.6 9 17 11 19 12 Z"/>
    <path d="M17 15 C10 17 4 14 3 5 C6 8 7 8 8 4 C10 8 11 8 13 4 C13.6 9 17 11 19 12 Z"/>
    <path class="gap" d="M31 15 C38 17 44 14 45 5 C42 8 41 8 40 4 C38 8 37 8 35 4 C34.4 9 31 11 29 12 Z"/>
    <path d="M31 15 C38 17 44 14 45 5 C42 8 41 8 40 4 C38 8 37 8 35 4 C34.4 9 31 11 29 12 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 11 C30 11 33 15 33 20 C33 25 32 27 33 32 C35 38 31 44.6 24 44.6 C17 44.6 13 38 15 32 C16 27 15 25 15 20 C15 15 18 11 24 11 Z"/>
    <path d="M24 11 C30 11 33 15 33 20 C33 25 32 27 33 32 C35 38 31 44.6 24 44.6 C17 44.6 13 38 15 32 C16 27 15 25 15 20 C15 15 18 11 24 11 Z"/>
    <circle class="ko" cx="19" cy="21" r="2"/>
    <circle class="ko" cx="29" cy="21" r="2"/>
    <circle class="ko" cx="20.4" cy="37" r="1.8"/>
    <circle class="ko" cx="27.6" cy="37" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M17 15 C10 17 4 14 3 5 C6 8 7 8 8 4 C10 8 11 8 13 4 C13.6 9 17 11 19 12 Z"/>
    <path class="s ac" d="M31 15 C38 17 44 14 45 5 C42 8 41 8 40 4 C38 8 37 8 35 4 C34.4 9 31 11 29 12 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 11 C30 11 33 15 33 20 C33 25 32 27 33 32 C35 38 31 44.6 24 44.6 C17 44.6 13 38 15 32 C16 27 15 25 15 20 C15 15 18 11 24 11 Z"/>
    <circle class="dot" cx="19" cy="21" r="1.7"/>
    <circle class="dot" cx="29" cy="21" r="1.7"/>
    <circle class="dot" cx="20.4" cy="37" r="1.53"/>
    <circle class="dot" cx="27.6" cy="37" r="1.53"/>
    </g>
    </g>`,
  pen: { 2: [21.8, 6.5] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 7, cycles: 2, tone: "none", sfx: "horn" },
  ],
};
