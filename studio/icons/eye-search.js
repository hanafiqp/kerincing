// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eye-search", label: "Eye search", group: "Find & link", story: "Eye blinks, lens looks round", color: "#0EA5E9", accent: "#FFC83D",
  body: "creature", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="eye">
    <path class="sh" d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z" fill="#0B7FB5" transform="translate(0 1.6)"/>
    <path d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z" fill="#0EA5E9"/>
    <path d="M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z" fill="#E0F4FF"/>
    <g data-part="iris">
    <path d="M17.5 24 A6.5 6.5 0 1 0 30.5 24 A6.5 6.5 0 1 0 17.5 24 Z" fill="#0EA5E9"/>
    <path d="M21 24 A3 3 0 1 0 27 24 A3 3 0 1 0 21 24 Z" fill="#0B3A5C"/>
    <circle cx="21.8" cy="21.6" r="1.4" fill="#fff" opacity=".8"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.54 38.97 A2 2 0 0 1 41.37 36.14 L44.61 39.39 A2 2 0 0 1 41.79 42.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.54 38.97 A2 2 0 0 1 41.37 36.14 L44.61 39.39 A2 2 0 0 1 41.79 42.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.8 32 A6.6 6.6 0 1 0 41 32 A6.6 6.6 0 1 0 27.8 32 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.8 32 A6.6 6.6 0 1 0 41 32 A6.6 6.6 0 1 0 27.8 32 Z" fill="#FFC83D"/>
    <path d="M30.57 32 A3.83 3.83 0 1 0 38.23 32 A3.83 3.83 0 1 0 30.57 32 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="eye">
    <path d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z"/>
    <path class="ko" d="M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z"/>
    <g data-part="iris">
    <path d="M17.5 24 A6.5 6.5 0 1 0 30.5 24 A6.5 6.5 0 1 0 17.5 24 Z"/>
    <circle class="ko" cx="24" cy="24" r="2.6"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.54 38.97 A2 2 0 0 1 41.37 36.14 L44.61 39.39 A2 2 0 0 1 41.79 42.21 Z"/>
    <path class="gap" d="M27.8 32 A6.6 6.6 0 1 0 41 32 A6.6 6.6 0 1 0 27.8 32 Z"/>
    <path d="M38.54 38.97 A2 2 0 0 1 41.37 36.14 L44.61 39.39 A2 2 0 0 1 41.79 42.21 Z"/>
    <path d="M27.8 32 A6.6 6.6 0 1 0 41 32 A6.6 6.6 0 1 0 27.8 32 Z"/>
    <path class="ko" d="M30.77 32 A3.63 3.63 0 1 0 38.03 32 A3.63 3.63 0 1 0 30.77 32 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="eye">
    <path class="s" d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z"/>
    <path class="s lt" d="M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z"/>
    <g data-part="iris">
    <path class="s" d="M17.5 24 A6.5 6.5 0 1 0 30.5 24 A6.5 6.5 0 1 0 17.5 24 Z"/>
    <circle class="dot" cx="24" cy="24" r="2.4"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.54 38.97 A2 2 0 0 1 41.37 36.14 L44.61 39.39 A2 2 0 0 1 41.79 42.21 Z"/>
    <circle class="s lt" cx="34.4" cy="32" r="6.6"/>
    </g>`,
  pen: { 0: [36.2, 6.9], 1: 0, 4: "M39.6 37.2 L43.55 41.15" },
  parts: { base: null, eye: "base", iris: "eye", mark: null },
  motion: [
    { verb: "open", part: "eye", hinge: [24, 24], mode: "fold", fold: 0.2, hold: 30, material: "soft" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
