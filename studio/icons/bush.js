// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bush", label: "Bush", group: "Plants", story: "Something rustles in it", color: "#4DAE50",
  body: "plant", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bush">
    <path class="sh" d="M11 42.4 A8.4 8.4 0 0 1 7.57 26.33 A8.6 8.6 0 0 1 17.09 13.66 A10 10 0 1 1 36.8 17 A8 8 0 0 1 43.34 29.88 A7.4 7.4 0 0 1 38 42.4 Z" fill="#3d8648" transform="translate(0 1.6)"/>
    <path d="M11 42.4 A8.4 8.4 0 0 1 7.57 26.33 A8.6 8.6 0 0 1 17.09 13.66 A10 10 0 1 1 36.8 17 A8 8 0 0 1 43.34 29.88 A7.4 7.4 0 0 1 38 42.4 Z" fill="#4DAE50"/>
    <circle cx="17" cy="26" r="2.2" fill="#FFE08A"/>
    <circle cx="28" cy="20" r="2.2" fill="#FFE08A"/>
    <circle cx="24" cy="33" r="2.2" fill="#FFE08A"/>
    <circle cx="35" cy="32" r="2.2" fill="#FFE08A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bush">
    <path class="gap" d="M11 42.4 A8.4 8.4 0 0 1 7.57 26.33 A8.6 8.6 0 0 1 17.09 13.66 A10 10 0 1 1 36.8 17 A8 8 0 0 1 43.34 29.88 A7.4 7.4 0 0 1 38 42.4 Z"/>
    <path d="M11 42.4 A8.4 8.4 0 0 1 7.57 26.33 A8.6 8.6 0 0 1 17.09 13.66 A10 10 0 1 1 36.8 17 A8 8 0 0 1 43.34 29.88 A7.4 7.4 0 0 1 38 42.4 Z"/>
    <circle class="ko" cx="17" cy="26" r="2.2"/>
    <circle class="ko" cx="28" cy="20" r="2.2"/>
    <circle class="ko" cx="24" cy="33" r="2.2"/>
    <circle class="ko" cx="35" cy="32" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bush">
    <path class="s" d="M11 42.4 A8.4 8.4 0 0 1 7.57 26.33 A8.6 8.6 0 0 1 17.09 13.66 A10 10 0 1 1 36.8 17 A8 8 0 0 1 43.34 29.88 A7.4 7.4 0 0 1 38 42.4 Z"/>
    <circle class="dot" cx="17" cy="26" r="1.87"/>
    <circle class="dot" cx="28" cy="20" r="1.87"/>
    <circle class="dot" cx="24" cy="33" r="1.87"/>
    <circle class="dot" cx="35" cy="32" r="1.87"/>
    </g>
    </g>`,
  pen: { 0: [65.6, 7.4] },
  parts: { all: null, bush: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "rustle" },
  ],
};
