// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blueprint", label: "Blueprint", group: "Outdoors & workshop", story: "The bathroom goes here", color: "#4A90FF", accent: "#9CC4FF",
  body: "paper", size: 0.5,
  glass: { front: ["sheet"], back: ["roll"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M9 6 H43 A2 2 0 0 1 45 8 V36 A2 2 0 0 1 43 38 H9 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 6 H43 A2 2 0 0 1 45 8 V36 A2 2 0 0 1 43 38 H9 Z" fill="#4A90FF"/>
    <path d="M19 31.6 L19 12.6 L38.4 12.6 L38.4 31.6 L30 31.6 M19 22 L28 22" fill="none" stroke="#fff" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="roll">
    <path class="sh" d="M8 3 H9 A5 5 0 0 1 14 8 V40 A5 5 0 0 1 9 45 H8 A5 5 0 0 1 3 40 V8 A5 5 0 0 1 8 3 Z" fill="#7896c9" transform="translate(0 1.6)"/>
    <path d="M8 3 H9 A5 5 0 0 1 14 8 V40 A5 5 0 0 1 9 45 H8 A5 5 0 0 1 3 40 V8 A5 5 0 0 1 8 3 Z" fill="#9CC4FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="gap" d="M9 6 H43 A2 2 0 0 1 45 8 V36 A2 2 0 0 1 43 38 H9 Z"/>
    <path d="M9 6 H43 A2 2 0 0 1 45 8 V36 A2 2 0 0 1 43 38 H9 Z"/>
    <path class="ko" d="M19.12 31.6 Q20.57 31.6 20.57 30.15 L20.57 14.97 Q20.57 14.17 21.37 14.17 L36.03 14.17 Q36.83 14.17 36.83 14.97 L36.83 29.23 Q36.83 30.03 36.03 30.03 L31.45 30.03 Q30 30.03 30 31.48 L30 31.72 Q30 33.17 31.45 33.17 L39.17 33.17 Q39.97 33.17 39.97 32.37 L39.97 11.83 Q39.97 11.03 39.17 11.03 L18.23 11.03 Q17.43 11.03 17.43 11.83 L17.43 30.15 Q17.43 31.6 18.88 31.6 Z"/>
    <path class="ko" d="M19 22.12 Q19 23.57 20.45 23.57 L26.55 23.57 Q28 23.57 28 22.12 L28 21.88 Q28 20.43 26.55 20.43 L20.45 20.43 Q19 20.43 19 21.88 Z"/>
    </g>
    <g data-part="roll">
    <path class="gap" d="M8 3 H9 A5 5 0 0 1 14 8 V40 A5 5 0 0 1 9 45 H8 A5 5 0 0 1 3 40 V8 A5 5 0 0 1 8 3 Z"/>
    <path d="M8 3 H9 A5 5 0 0 1 14 8 V40 A5 5 0 0 1 9 45 H8 A5 5 0 0 1 3 40 V8 A5 5 0 0 1 8 3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="s" d="M9 6 H43 A2 2 0 0 1 45 8 V36 A2 2 0 0 1 43 38 H9 Z"/>
    <path d="M19 31.6 L19 12.6 L38.4 12.6 L38.4 31.6 L30 31.6 M19 22 L28 22"/>
    </g>
    <g data-part="roll">
    <path class="s ac" d="M8 3 H9 A5 5 0 0 1 14 8 V40 A5 5 0 0 1 9 45 H8 A5 5 0 0 1 3 40 V8 A5 5 0 0 1 8 3 Z"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4], 2: [13.4, 6.9] },
  parts: { all: null, sheet: "all", roll: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [8, 24], amp: 4, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
