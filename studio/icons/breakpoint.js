// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "breakpoint", label: "Breakpoint", group: "Developer", story: "Stops right here", color: "#FF5263", accent: "#5B6BD6",
  body: "ui", size: 0.2,
  glass: { front: ["dot"], back: ["lines"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lines">
    <path class="sh" d="M23 12.5 A2.5 2.5 0 0 1 23 7.5 L43 7.5 A2.5 2.5 0 0 1 43 12.5 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M23 12.5 A2.5 2.5 0 0 1 23 7.5 L43 7.5 A2.5 2.5 0 0 1 43 12.5 Z" fill="#5B6BD6"/>
    <path class="sh" d="M23 26.5 A2.5 2.5 0 0 1 23 21.5 L43 21.5 A2.5 2.5 0 0 1 43 26.5 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M23 26.5 A2.5 2.5 0 0 1 23 21.5 L43 21.5 A2.5 2.5 0 0 1 43 26.5 Z" fill="#5B6BD6"/>
    <path class="sh" d="M23 40.5 A2.5 2.5 0 0 1 23 35.5 L36 35.5 A2.5 2.5 0 0 1 36 40.5 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M23 40.5 A2.5 2.5 0 0 1 23 35.5 L36 35.5 A2.5 2.5 0 0 1 36 40.5 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="dot">
    <path class="sh" d="M3 24 A8 8 0 1 0 19 24 A8 8 0 1 0 3 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3 24 A8 8 0 1 0 19 24 A8 8 0 1 0 3 24 Z" fill="#FF5263"/>
    </g>
    <g data-part="bar">
    <path d="M8.6 21 L8.6 27 M13.4 21 L13.4 27" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lines">
    <path class="gap" d="M23 12.5 A2.5 2.5 0 0 1 23 7.5 L43 7.5 A2.5 2.5 0 0 1 43 12.5 Z"/>
    <path d="M23 12.5 A2.5 2.5 0 0 1 23 7.5 L43 7.5 A2.5 2.5 0 0 1 43 12.5 Z"/>
    <path class="gap" d="M23 26.5 A2.5 2.5 0 0 1 23 21.5 L43 21.5 A2.5 2.5 0 0 1 43 26.5 Z"/>
    <path d="M23 26.5 A2.5 2.5 0 0 1 23 21.5 L43 21.5 A2.5 2.5 0 0 1 43 26.5 Z"/>
    <path class="gap" d="M23 40.5 A2.5 2.5 0 0 1 23 35.5 L36 35.5 A2.5 2.5 0 0 1 36 40.5 Z"/>
    <path d="M23 40.5 A2.5 2.5 0 0 1 23 35.5 L36 35.5 A2.5 2.5 0 0 1 36 40.5 Z"/>
    </g>
    <g data-part="dot">
    <path class="gap" d="M3 24 A8 8 0 1 0 19 24 A8 8 0 1 0 3 24 Z"/>
    <path d="M3 24 A8 8 0 1 0 19 24 A8 8 0 1 0 3 24 Z"/>
    </g>
    <g data-part="bar">
    <path class="ko" d="M8.5 21 Q7.3 21 7.3 22.2 L7.3 25.8 Q7.3 27 8.5 27 L8.7 27 Q9.9 27 9.9 25.8 L9.9 22.2 Q9.9 21 8.7 21 Z"/>
    <path class="ko" d="M13.3 21 Q12.1 21 12.1 22.2 L12.1 25.8 Q12.1 27 13.3 27 L13.5 27 Q14.7 27 14.7 25.8 L14.7 22.2 Q14.7 21 13.5 21 Z"/>
    </g>`,
  line: `
    <g data-part="lines">
    <path class="s ac" d="M23 12.5 A2.5 2.5 0 0 1 23 7.5 L43 7.5 A2.5 2.5 0 0 1 43 12.5 Z"/>
    <path class="s ac" d="M23 26.5 A2.5 2.5 0 0 1 23 21.5 L43 21.5 A2.5 2.5 0 0 1 43 26.5 Z"/>
    <path class="s ac" d="M23 40.5 A2.5 2.5 0 0 1 23 35.5 L36 35.5 A2.5 2.5 0 0 1 36 40.5 Z"/>
    </g>
    <g data-part="dot">
    <path class="s" d="M3 24 A8 8 0 1 0 19 24 A8 8 0 1 0 3 24 Z"/>
    </g>
    <g data-part="bar">
    <path d="M8.6 21 L8.6 27 M13.4 21 L13.4 27"/>
    </g>`,
  pen: { 0: "M22 10 L44 10", 1: "M22 24 L44 24", 2: "M22 38 L37 38", 3: [29, 6.2] },
  parts: { lines: null, dot: null, bar: null },
  motion: [
    { verb: "pop", part: "dot", scale: 1.24, sfx: "click" },
  ],
};
