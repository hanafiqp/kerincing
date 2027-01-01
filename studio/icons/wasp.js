// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wasp", label: "Wasp", group: "Insects & small animals", story: "Only wants your lemonade", color: "#FFBE2E", accent: "#A3B1CC",
  body: "creature", size: 0.1,
  glass: { front: ["head"], back: ["wings", "body"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wings">
    <path class="sh" d="M22 17 C14 15 8 8 11 4 C17 3 23 9 24 16 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M22 17 C14 15 8 8 11 4 C17 3 23 9 24 16 Z" fill="#A3B1CC"/>
    <path class="sh" d="M26 17 C34 15 40 8 37 4 C31 3 25 9 24 16 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M26 17 C34 15 40 8 37 4 C31 3 25 9 24 16 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M24 20 C31 20 33 26 31 33 C29 39 26 42 24 46 C22 42 19 39 17 33 C15 26 17 20 24 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 20 C31 20 33 26 31 33 C29 39 26 42 24 46 C22 42 19 39 17 33 C15 26 17 20 24 20 Z" fill="#FFBE2E"/>
    <path d="M18 27 L30 27 M19 33.4 L29 33.4" fill="none" stroke="#26315C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M18 15 A6 6 0 1 0 30 15 A6 6 0 1 0 18 15 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M18 15 A6 6 0 1 0 30 15 A6 6 0 1 0 18 15 Z" fill="#26315C"/>
    <circle cx="21.6" cy="15" r="1.5" fill="#fff"/>
    <circle cx="26.4" cy="15" r="1.5" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wings">
    <path class="gap" d="M22 17 C14 15 8 8 11 4 C17 3 23 9 24 16 Z"/>
    <path d="M22 17 C14 15 8 8 11 4 C17 3 23 9 24 16 Z"/>
    <path class="gap" d="M26 17 C34 15 40 8 37 4 C31 3 25 9 24 16 Z"/>
    <path d="M26 17 C34 15 40 8 37 4 C31 3 25 9 24 16 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M24 20 C31 20 33 26 31 33 C29 39 26 42 24 46 C22 42 19 39 17 33 C15 26 17 20 24 20 Z"/>
    <path d="M24 20 C31 20 33 26 31 33 C29 39 26 42 24 46 C22 42 19 39 17 33 C15 26 17 20 24 20 Z"/>
    <path class="ko" d="M18 27.14 Q18 28.84 19.7 28.84 L28.3 28.84 Q30 28.84 30 27.14 L30 26.86 Q30 25.16 28.3 25.16 L19.7 25.16 Q18 25.16 18 26.86 Z"/>
    <path class="ko" d="M19 33.54 Q19 35.24 20.7 35.24 L27.3 35.24 Q29 35.24 29 33.54 L29 33.26 Q29 31.56 27.3 31.56 L20.7 31.56 Q19 31.56 19 33.26 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M18 15 A6 6 0 1 0 30 15 A6 6 0 1 0 18 15 Z"/>
    <path d="M18 15 A6 6 0 1 0 30 15 A6 6 0 1 0 18 15 Z"/>
    <circle class="ko" cx="21.6" cy="15" r="1.5"/>
    <circle class="ko" cx="26.4" cy="15" r="1.5"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wings">
    <path class="s ac" d="M22 17 C14 15 8 8 11 4 C17 3 23 9 24 16 Z"/>
    <path class="s ac" d="M26 17 C34 15 40 8 37 4 C31 3 25 9 24 16 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M24 20 C31 20 33 26 31 33 C29 39 26 42 24 46 C22 42 19 39 17 33 C15 26 17 20 24 20 Z"/>
    <path d="M18 27 L30 27 M19 33.4 L29 33.4"/>
    </g>
    <g data-part="head">
    <path class="s ac" d="M18 15 A6 6 0 1 0 30 15 A6 6 0 1 0 18 15 Z"/>
    <circle class="dot" cx="21.6" cy="15" r="1.3"/>
    <circle class="dot" cx="26.4" cy="15" r="1.3"/>
    </g>
    </g>`,
  pen: { 0: "M11.03 6.98 L13.1 7.84 Q15.16 8.7 16.79 10.22 L22.58 15.61", 1: "M36.97 6.98 L34.9 7.84 Q32.84 8.7 31.21 10.22 L25.42 15.61", 2: [24.2, 6.2] },
  parts: { all: null, wings: "all", body: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "vibrate" },
  ],
};
