// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "llama", label: "Llama", group: "More animals", story: "No spitting today", color: "#EDB75A", accent: "#FF5263",
  body: "creature", size: 0.8,
  glass: { front: ["llama"], back: ["scarf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="scarf">
    <path class="sh" d="M15.6 32 H32.4 A2.6 2.6 0 0 1 35 34.6 V36.4 A2.6 2.6 0 0 1 32.4 39 H15.6 A2.6 2.6 0 0 1 13 36.4 V34.6 A2.6 2.6 0 0 1 15.6 32 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15.6 32 H32.4 A2.6 2.6 0 0 1 35 34.6 V36.4 A2.6 2.6 0 0 1 32.4 39 H15.6 A2.6 2.6 0 0 1 13 36.4 V34.6 A2.6 2.6 0 0 1 15.6 32 Z" fill="#FF5263"/>
    </g>
    <g data-part="llama">
    <path class="sh" d="M14 12 C13 7 13 4 15 3 C18 3 19 7 20 9 H28 C29 7 30 3 33 3 C35 4 35 7 34 12 C37 15 37 20 35 24 V31 H13 V24 C11 20 11 15 14 12 Z" fill="#b48d4f" transform="translate(0 1.6)"/>
    <path d="M14 12 C13 7 13 4 15 3 C18 3 19 7 20 9 H28 C29 7 30 3 33 3 C35 4 35 7 34 12 C37 15 37 20 35 24 V31 H13 V24 C11 20 11 15 14 12 Z" fill="#EDB75A"/>
    <path class="sh" d="M13 40 H35 V44.4 H13 Z" fill="#b48d4f" transform="translate(0 1.6)"/>
    <path d="M13 40 H35 V44.4 H13 Z" fill="#EDB75A"/>
    <path d="M24 17 C29 17 31 20 31 23 C31 27 28 29 24 29 C20 29 17 27 17 23 C17 20 20 17 24 17 Z" fill="#fbefdb"/>
    <circle cx="17" cy="15" r="1.7" fill="#26315C"/>
    <circle cx="31" cy="15" r="1.7" fill="#26315C"/>
    <circle cx="24" cy="21.4" r="1.9" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="scarf">
    <path class="gap" d="M15.6 32 H32.4 A2.6 2.6 0 0 1 35 34.6 V36.4 A2.6 2.6 0 0 1 32.4 39 H15.6 A2.6 2.6 0 0 1 13 36.4 V34.6 A2.6 2.6 0 0 1 15.6 32 Z"/>
    <path d="M15.6 32 H32.4 A2.6 2.6 0 0 1 35 34.6 V36.4 A2.6 2.6 0 0 1 32.4 39 H15.6 A2.6 2.6 0 0 1 13 36.4 V34.6 A2.6 2.6 0 0 1 15.6 32 Z"/>
    </g>
    <g data-part="llama">
    <path class="gap" d="M14 12 C13 7 13 4 15 3 C18 3 19 7 20 9 H28 C29 7 30 3 33 3 C35 4 35 7 34 12 C37 15 37 20 35 24 V31 H13 V24 C11 20 11 15 14 12 Z"/>
    <path d="M14 12 C13 7 13 4 15 3 C18 3 19 7 20 9 H28 C29 7 30 3 33 3 C35 4 35 7 34 12 C37 15 37 20 35 24 V31 H13 V24 C11 20 11 15 14 12 Z"/>
    <path class="gap" d="M13 40 H35 V44.4 H13 Z"/>
    <path d="M13 40 H35 V44.4 H13 Z"/>
    <path class="ko" d="M24 17 C29 17 31 20 31 23 C31 27 28 29 24 29 C20 29 17 27 17 23 C17 20 20 17 24 17 Z"/>
    <circle class="ko" cx="17" cy="15" r="1.7"/>
    <circle class="ko" cx="31" cy="15" r="1.7"/>
    <circle class="ko" cx="24" cy="21.4" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="scarf">
    <path class="s ac" d="M15.6 32 H32.4 A2.6 2.6 0 0 1 35 34.6 V36.4 A2.6 2.6 0 0 1 32.4 39 H15.6 A2.6 2.6 0 0 1 13 36.4 V34.6 A2.6 2.6 0 0 1 15.6 32 Z"/>
    </g>
    <g data-part="llama">
    <path class="s" d="M14 12 C13 7 13 4 15 3 C18 3 19 7 20 9 H28 C29 7 30 3 33 3 C35 4 35 7 34 12 C37 15 37 20 35 24 V31 H13 V24 C11 20 11 15 14 12 Z"/>
    <path class="s" d="M13 40 H35 V44.4 H13 Z"/>
    <path class="s lt" d="M24 17 C29 17 31 20 31 23 C31 27 28 29 24 29 C20 29 17 27 17 23 C17 20 20 17 24 17 Z"/>
    <circle class="dot" cx="17" cy="15" r="1.44"/>
    <circle class="dot" cx="31" cy="15" r="1.44"/>
    <circle class="dot" cx="24" cy="21.4" r="1.61"/>
    </g>
    </g>`,
  pen: { 0: "M14.3 35.5 L33.7 35.5", 1: [50.6, 7.3], 2: "M14.3 42.2 L33.7 42.2" },
  parts: { all: null, scarf: "all", llama: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
