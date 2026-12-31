// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "link-search", label: "Link search", group: "Find & link", story: "Links tug, lens looks round", color: "#34C98A", accent: "#46C8FF",
  body: "metal", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="link1">
    <path class="sh" d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z" fill="#1F9A66" transform="translate(0 1.6)"/>
    <path d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z" fill="#34C98A"/>
    <path d="M15.57 35.97 L20.97 30.57 A2.5 2.5 0 0 0 17.43 27.03 L12.03 32.43 A2.5 2.5 0 0 0 15.57 35.97 Z" fill="#D3F5E5"/>
    </g>
    <g data-part="link2">
    <path class="sh" d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z" fill="#1F9A66" transform="translate(0 1.6)"/>
    <path d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z" fill="#34C98A"/>
    <path d="M30.57 20.97 L35.97 15.57 A2.5 2.5 0 0 0 32.43 12.03 L27.03 17.43 A2.5 2.5 0 0 0 30.57 20.97 Z" fill="#D3F5E5"/>
    <path class="hl" d="M24.6 18 L31 11.6" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/>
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
    <g data-part="link1">
    <path d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z"/>
    <path class="ko" d="M15.57 35.97 L20.97 30.57 A2.5 2.5 0 0 0 17.43 27.03 L12.03 32.43 A2.5 2.5 0 0 0 15.57 35.97 Z"/>
    </g>
    <g data-part="link2">
    <path class="gap" d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z"/>
    <path d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z"/>
    <path class="ko" d="M30.57 20.97 L35.97 15.57 A2.5 2.5 0 0 0 32.43 12.03 L27.03 17.43 A2.5 2.5 0 0 0 30.57 20.97 Z"/>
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
    <g data-part="link1">
    <path class="s" d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z"/>
    <path class="s lt" d="M15.57 35.97 L20.97 30.57 A2.5 2.5 0 0 0 17.43 27.03 L12.03 32.43 A2.5 2.5 0 0 0 15.57 35.97 Z"/>
    </g>
    <g data-part="link2">
    <path class="s" d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z"/>
    <path class="s lt" d="M30.57 20.97 L35.97 15.57 A2.5 2.5 0 0 0 32.43 12.03 L27.03 17.43 A2.5 2.5 0 0 0 30.57 20.97 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [39.2, 6.2], 1: "M20.05 27.95 L12.95 35.05", 2: [18.8, 6.2], 3: "M35.05 12.95 L27.95 20.05", 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, link1: "base", link2: "base", mark: null },
  motion: [
    { verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
