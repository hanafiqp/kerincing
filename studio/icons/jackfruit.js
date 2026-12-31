// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jackfruit", label: "Jackfruit", group: "Fruit basket", story: "It takes two to carry", color: "#FFBE2E", accent: "#2FC274",
  body: "plant", size: 1,
  glass: { front: ["fruit"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M21.3 3 A2.7 2.7 0 0 1 26.7 3 L26.7 9 A2.7 2.7 0 0 1 21.3 9 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M21.3 3 A2.7 2.7 0 0 1 26.7 3 L26.7 9 A2.7 2.7 0 0 1 21.3 9 Z" fill="#2FC274"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M24 7 C35 7 41 16 41 27 C41 38 34 45 24 45 C14 45 7 38 7 27 C7 16 13 7 24 7 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 7 C35 7 41 16 41 27 C41 38 34 45 24 45 C14 45 7 38 7 27 C7 16 13 7 24 7 Z" fill="#FFBE2E"/>
    <circle cx="17" cy="17" r="1.9" fill="#A9683A"/>
    <circle cx="24" cy="14" r="1.9" fill="#A9683A"/>
    <circle cx="31" cy="17" r="1.9" fill="#A9683A"/>
    <circle cx="13.6" cy="25" r="1.9" fill="#A9683A"/>
    <circle cx="20.6" cy="23" r="1.9" fill="#A9683A"/>
    <circle cx="27.6" cy="23" r="1.9" fill="#A9683A"/>
    <circle cx="34.6" cy="25" r="1.9" fill="#A9683A"/>
    <circle cx="17" cy="32" r="1.9" fill="#A9683A"/>
    <circle cx="24" cy="31" r="1.9" fill="#A9683A"/>
    <circle cx="31" cy="32" r="1.9" fill="#A9683A"/>
    <circle cx="21" cy="39" r="1.9" fill="#A9683A"/>
    <circle cx="28" cy="39" r="1.9" fill="#A9683A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M21.3 3 A2.7 2.7 0 0 1 26.7 3 L26.7 9 A2.7 2.7 0 0 1 21.3 9 Z"/>
    <path d="M21.3 3 A2.7 2.7 0 0 1 26.7 3 L26.7 9 A2.7 2.7 0 0 1 21.3 9 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M24 7 C35 7 41 16 41 27 C41 38 34 45 24 45 C14 45 7 38 7 27 C7 16 13 7 24 7 Z"/>
    <path d="M24 7 C35 7 41 16 41 27 C41 38 34 45 24 45 C14 45 7 38 7 27 C7 16 13 7 24 7 Z"/>
    <circle class="ko" cx="17" cy="17" r="1.9"/>
    <circle class="ko" cx="24" cy="14" r="1.9"/>
    <circle class="ko" cx="31" cy="17" r="1.9"/>
    <circle class="ko" cx="13.6" cy="25" r="1.9"/>
    <circle class="ko" cx="20.6" cy="23" r="1.9"/>
    <circle class="ko" cx="27.6" cy="23" r="1.9"/>
    <circle class="ko" cx="34.6" cy="25" r="1.9"/>
    <circle class="ko" cx="17" cy="32" r="1.9"/>
    <circle class="ko" cx="24" cy="31" r="1.9"/>
    <circle class="ko" cx="31" cy="32" r="1.9"/>
    <circle class="ko" cx="21" cy="39" r="1.9"/>
    <circle class="ko" cx="28" cy="39" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M21.3 3 A2.7 2.7 0 0 1 26.7 3 L26.7 9 A2.7 2.7 0 0 1 21.3 9 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M24 7 C35 7 41 16 41 27 C41 38 34 45 24 45 C14 45 7 38 7 27 C7 16 13 7 24 7 Z"/>
    <circle class="dot" cx="17" cy="17" r="1.61"/>
    <circle class="dot" cx="24" cy="14" r="1.61"/>
    <circle class="dot" cx="31" cy="17" r="1.61"/>
    <circle class="dot" cx="13.6" cy="25" r="1.61"/>
    <circle class="dot" cx="20.6" cy="23" r="1.61"/>
    <circle class="dot" cx="27.6" cy="23" r="1.61"/>
    <circle class="dot" cx="34.6" cy="25" r="1.61"/>
    <circle class="dot" cx="17" cy="32" r="1.61"/>
    <circle class="dot" cx="24" cy="31" r="1.61"/>
    <circle class="dot" cx="31" cy="32" r="1.61"/>
    <circle class="dot" cx="21" cy="39" r="1.61"/>
    <circle class="dot" cx="28" cy="39" r="1.61"/>
    </g>
    </g>`,
  pen: { 0: "M24 1.8 L24 10.2", 1: [13.4, 7.4] },
  parts: { all: null, stem: "all", fruit: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "boot" },
  ],
};
