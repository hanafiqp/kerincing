// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "terminal-search", label: "Terminal search", group: "Device states", story: "Cursor blinks, lens looks round", color: "#12B886", accent: "#46C8FF",
  body: "ui", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z" fill="#0B8C65" transform="translate(0 1.6)"/>
    <path d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z" fill="#12B886"/>
    <path data-part="prompt" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z" fill="#FFF8E8"/>
    <path data-part="cursor" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z" fill="#FFF8E8"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z"/>
    <path data-part="prompt" class="ko" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z"/>
    <path data-part="cursor" class="ko" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z"/>
    <path data-part="prompt" class="s lt" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z"/>
    <path data-part="cursor" class="s lt" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [38.6, 7.4], 1: "M11.44 14.44 L19.5 22.5 L11.44 30.56", 2: "M36 31.5 L24 31.5", 3: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, prompt: "base", cursor: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "typing", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
