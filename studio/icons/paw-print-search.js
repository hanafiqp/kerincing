// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paw-print-search", label: "Paw print search", group: "Everyday actions", story: "Paw pads, lens looks round", color: "#F59E42", accent: "#46C8FF",
  body: "creature", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="toe1">
    <ellipse fill="#F59E42" cx="9.6" cy="22.8" rx="3.9" ry="5" transform="rotate(-28 9.6 22.8)"/>
    </g>
    <g data-part="toe2">
    <ellipse fill="#F59E42" cx="18.2" cy="12.8" rx="4" ry="5.3" transform="rotate(-8 18.2 12.8)"/>
    </g>
    <g data-part="toe3">
    <ellipse fill="#F59E42" cx="29.8" cy="12.8" rx="4" ry="5.3" transform="rotate(8 29.8 12.8)"/>
    </g>
    <g data-part="toe4">
    <ellipse fill="#F59E42" cx="38.4" cy="22.8" rx="3.9" ry="5" transform="rotate(28 38.4 22.8)"/>
    </g>
    <g data-part="pad">
    <path class="sh" d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z" fill="#C9741C" transform="translate(0 1.4)"/>
    <path d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z" fill="#F59E42"/>
    <ellipse class="hl" cx="20" cy="31" rx="2.6" ry="1.4" fill="#fff" opacity=".35" transform="rotate(-30 20 31)"/>
    </g>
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
    <g data-part="toe1">
    <ellipse cx="9.6" cy="22.8" rx="3.9" ry="5" transform="rotate(-28 9.6 22.8)"/>
    </g>
    <g data-part="toe2">
    <ellipse cx="18.2" cy="12.8" rx="4" ry="5.3" transform="rotate(-8 18.2 12.8)"/>
    </g>
    <g data-part="toe3">
    <ellipse cx="29.8" cy="12.8" rx="4" ry="5.3" transform="rotate(8 29.8 12.8)"/>
    </g>
    <g data-part="toe4">
    <ellipse cx="38.4" cy="22.8" rx="3.9" ry="5" transform="rotate(28 38.4 22.8)"/>
    </g>
    <g data-part="pad">
    <path d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z"/>
    </g>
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
    <g data-part="toe1">
    <ellipse class="s" cx="9.6" cy="22.8" rx="3.6999999999999997" ry="4.8" transform="rotate(-28 9.6 22.8)"/>
    </g>
    <g data-part="toe2">
    <ellipse class="s" cx="18.2" cy="12.8" rx="3.8" ry="5.1" transform="rotate(-8 18.2 12.8)"/>
    </g>
    <g data-part="toe3">
    <ellipse class="s" cx="29.8" cy="12.8" rx="3.8" ry="5.1" transform="rotate(8 29.8 12.8)"/>
    </g>
    <g data-part="toe4">
    <ellipse class="s" cx="38.4" cy="22.8" rx="3.6999999999999997" ry="4.8" transform="rotate(28 38.4 22.8)"/>
    </g>
    <g data-part="pad">
    <path class="s" d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 4: [54.2, 6.2], 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, toe1: "base", toe2: "base", toe3: "base", toe4: "base", pad: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "step", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
