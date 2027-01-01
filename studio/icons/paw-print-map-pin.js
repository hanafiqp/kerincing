// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paw-print-map-pin", label: "Paw print map pin", group: "Plant & pet actions", story: "Paw lands, pin lands", color: "#F59E42", accent: "#FF5263",
  body: "creature", size: 0.3,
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z"/>
    <path class="s" d="M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
    </g>`,
  pen: { 4: [54.2, 6.2], 5: [0.2, 6.2] },
  parts: { base: null, toe1: "base", toe2: "base", toe3: "base", toe4: "base", pad: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "squish", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150 },
  ],
};
