// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arcade-machine", label: "Arcade machine", group: "Games & toys", story: "Insert coin", color: "#8B5CF6", accent: "#FFBE2E",
  body: "plastic", size: 5,
  glass: { front: ["cabinet"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="top">
    <path class="sh" d="M11.6 3.4 H36.4 A2.6 2.6 0 0 1 39 6 V9.8 A2.6 2.6 0 0 1 36.4 12.4 H11.6 A2.6 2.6 0 0 1 9 9.8 V6 A2.6 2.6 0 0 1 11.6 3.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11.6 3.4 H36.4 A2.6 2.6 0 0 1 39 6 V9.8 A2.6 2.6 0 0 1 36.4 12.4 H11.6 A2.6 2.6 0 0 1 9 9.8 V6 A2.6 2.6 0 0 1 11.6 3.4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="cabinet">
    <path class="sh" d="M10 13 H38 V26 L42 31 V44.4 H6 V31 L10 26 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10 13 H38 V26 L42 31 V44.4 H6 V31 L10 26 Z" fill="#8B5CF6"/>
    <path d="M16.2 15.6 H31.8 A1.6 1.6 0 0 1 33.4 17.2 V23.6 A1.6 1.6 0 0 1 31.8 25.2 H16.2 A1.6 1.6 0 0 1 14.6 23.6 V17.2 A1.6 1.6 0 0 1 16.2 15.6 Z" fill="#e5dbfd"/>
    <path d="M20 39 L28 39" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="15" cy="32.4" r="2.3" fill="#fff"/>
    <circle cx="27" cy="32.4" r="1.9" fill="#fff"/>
    <circle cx="33.6" cy="32.4" r="1.9" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="top">
    <path class="gap" d="M11.6 3.4 H36.4 A2.6 2.6 0 0 1 39 6 V9.8 A2.6 2.6 0 0 1 36.4 12.4 H11.6 A2.6 2.6 0 0 1 9 9.8 V6 A2.6 2.6 0 0 1 11.6 3.4 Z"/>
    <path d="M11.6 3.4 H36.4 A2.6 2.6 0 0 1 39 6 V9.8 A2.6 2.6 0 0 1 36.4 12.4 H11.6 A2.6 2.6 0 0 1 9 9.8 V6 A2.6 2.6 0 0 1 11.6 3.4 Z"/>
    </g>
    <g data-part="cabinet">
    <path class="gap" d="M10 13 H38 V26 L42 31 V44.4 H6 V31 L10 26 Z"/>
    <path d="M10 13 H38 V26 L42 31 V44.4 H6 V31 L10 26 Z"/>
    <path class="ko" d="M16.2 15.6 H31.8 A1.6 1.6 0 0 1 33.4 17.2 V23.6 A1.6 1.6 0 0 1 31.8 25.2 H16.2 A1.6 1.6 0 0 1 14.6 23.6 V17.2 A1.6 1.6 0 0 1 16.2 15.6 Z"/>
    <path class="ko" d="M20 39.1 Q20 40.4 21.3 40.4 L26.7 40.4 Q28 40.4 28 39.1 L28 38.9 Q28 37.6 26.7 37.6 L21.3 37.6 Q20 37.6 20 38.9 Z"/>
    <circle class="ko" cx="15" cy="32.4" r="2.3"/>
    <circle class="ko" cx="27" cy="32.4" r="1.9"/>
    <circle class="ko" cx="33.6" cy="32.4" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="top">
    <path class="s ac" d="M11.6 3.4 H36.4 A2.6 2.6 0 0 1 39 6 V9.8 A2.6 2.6 0 0 1 36.4 12.4 H11.6 A2.6 2.6 0 0 1 9 9.8 V6 A2.6 2.6 0 0 1 11.6 3.4 Z"/>
    </g>
    <g data-part="cabinet">
    <path class="s" d="M10 13 H38 V26 L42 31 V44.4 H6 V31 L10 26 Z"/>
    <path class="s lt" d="M16.2 15.6 H31.8 A1.6 1.6 0 0 1 33.4 17.2 V23.6 A1.6 1.6 0 0 1 31.8 25.2 H16.2 A1.6 1.6 0 0 1 14.6 23.6 V17.2 A1.6 1.6 0 0 1 16.2 15.6 Z"/>
    <path d="M20 39 L28 39"/>
    <circle class="dot" cx="15" cy="32.4" r="1.95"/>
    <circle class="dot" cx="27" cy="32.4" r="1.61"/>
    <circle class="dot" cx="33.6" cy="32.4" r="1.61"/>
    </g>
    </g>`,
  pen: { 1: [49.4, 7.4] },
  parts: { all: null, top: "all", cabinet: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "beep" },
    { verb: "pop", part: "top", scale: 1.06, sfx: "none" },
  ],
};
