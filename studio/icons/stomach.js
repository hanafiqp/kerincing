// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stomach", label: "Stomach", group: "Body", story: "Rumbles", color: "#FF7D6B",
  body: "creature", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stomach">
    <path class="sh" d="M17 4 A3.6 3.6 0 0 1 24.2 4 V9 C27 6.6 31.4 6 35 8 C42.4 12 44 21 41.4 29 C38.6 37.6 31 42 22.6 41 C18 40.4 15.4 38 12.4 40 V42 A3.2 3.2 0 0 1 6 42 V38 C6 33 9.4 30.4 13.4 30.4 C17.6 30.4 21 29 21 24 C21 19 17 17 17 11 Z" fill="#c1625c" transform="translate(0 1.6)"/>
    <path d="M17 4 A3.6 3.6 0 0 1 24.2 4 V9 C27 6.6 31.4 6 35 8 C42.4 12 44 21 41.4 29 C38.6 37.6 31 42 22.6 41 C18 40.4 15.4 38 12.4 40 V42 A3.2 3.2 0 0 1 6 42 V38 C6 33 9.4 30.4 13.4 30.4 C17.6 30.4 21 29 21 24 C21 19 17 17 17 11 Z" fill="#FF7D6B"/>
    <circle cx="31" cy="18" r="2.6" fill="#c1625c"/>
    <circle cx="34.4" cy="26" r="2" fill="#c1625c"/>
    <circle cx="27.6" cy="32" r="2.4" fill="#c1625c"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stomach">
    <path class="gap" d="M17 4 A3.6 3.6 0 0 1 24.2 4 V9 C27 6.6 31.4 6 35 8 C42.4 12 44 21 41.4 29 C38.6 37.6 31 42 22.6 41 C18 40.4 15.4 38 12.4 40 V42 A3.2 3.2 0 0 1 6 42 V38 C6 33 9.4 30.4 13.4 30.4 C17.6 30.4 21 29 21 24 C21 19 17 17 17 11 Z"/>
    <path d="M17 4 A3.6 3.6 0 0 1 24.2 4 V9 C27 6.6 31.4 6 35 8 C42.4 12 44 21 41.4 29 C38.6 37.6 31 42 22.6 41 C18 40.4 15.4 38 12.4 40 V42 A3.2 3.2 0 0 1 6 42 V38 C6 33 9.4 30.4 13.4 30.4 C17.6 30.4 21 29 21 24 C21 19 17 17 17 11 Z"/>
    <circle class="ko" cx="31" cy="18" r="2.6"/>
    <circle class="ko" cx="34.4" cy="26" r="2"/>
    <circle class="ko" cx="27.6" cy="32" r="2.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stomach">
    <path class="s" d="M17 4 A3.6 3.6 0 0 1 24.2 4 V9 C27 6.6 31.4 6 35 8 C42.4 12 44 21 41.4 29 C38.6 37.6 31 42 22.6 41 C18 40.4 15.4 38 12.4 40 V42 A3.2 3.2 0 0 1 6 42 V38 C6 33 9.4 30.4 13.4 30.4 C17.6 30.4 21 29 21 24 C21 19 17 17 17 11 Z"/>
    <circle class="dot" cx="31" cy="18" r="2.21"/>
    <circle class="dot" cx="34.4" cy="26" r="1.7"/>
    <circle class="dot" cx="27.6" cy="32" r="2.04"/>
    </g>
    </g>`,
  pen: { 0: [28.4, 7.4] },
  parts: { all: null, stomach: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "bubble" },
  ],
};
