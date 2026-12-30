// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "remote-control", label: "Remote control", group: "Gadgets", story: "Next channel", color: "#5B6BD6", accent: "#FF5263",
  body: "plastic", size: 0.3,
  glass: { front: ["remote"], back: ["power"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="remote">
    <path class="sh" d="M18 3.4 H30 A6 6 0 0 1 36 9.4 V38.6 A6 6 0 0 1 30 44.6 H18 A6 6 0 0 1 12 38.6 V9.4 A6 6 0 0 1 18 3.4 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M18 3.4 H30 A6 6 0 0 1 36 9.4 V38.6 A6 6 0 0 1 30 44.6 H18 A6 6 0 0 1 12 38.6 V9.4 A6 6 0 0 1 18 3.4 Z" fill="#5B6BD6"/>
    <circle cx="19" cy="21" r="2.1" fill="#fff"/>
    <circle cx="29" cy="21" r="2.1" fill="#fff"/>
    <circle cx="19" cy="28" r="2.1" fill="#fff"/>
    <circle cx="29" cy="28" r="2.1" fill="#fff"/>
    <circle cx="19" cy="35" r="2.1" fill="#fff"/>
    <circle cx="29" cy="35" r="2.1" fill="#fff"/>
    </g>
    <g data-part="power">
    <path class="sh" d="M20 11.6 A4 4 0 1 0 28 11.6 A4 4 0 1 0 20 11.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20 11.6 A4 4 0 1 0 28 11.6 A4 4 0 1 0 20 11.6 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="remote">
    <path class="gap" d="M18 3.4 H30 A6 6 0 0 1 36 9.4 V38.6 A6 6 0 0 1 30 44.6 H18 A6 6 0 0 1 12 38.6 V9.4 A6 6 0 0 1 18 3.4 Z"/>
    <path d="M18 3.4 H30 A6 6 0 0 1 36 9.4 V38.6 A6 6 0 0 1 30 44.6 H18 A6 6 0 0 1 12 38.6 V9.4 A6 6 0 0 1 18 3.4 Z"/>
    <circle class="ko" cx="19" cy="21" r="2.1"/>
    <circle class="ko" cx="29" cy="21" r="2.1"/>
    <circle class="ko" cx="19" cy="28" r="2.1"/>
    <circle class="ko" cx="29" cy="28" r="2.1"/>
    <circle class="ko" cx="19" cy="35" r="2.1"/>
    <circle class="ko" cx="29" cy="35" r="2.1"/>
    </g>
    <g data-part="power">
    <path class="gap" d="M20 11.6 A4 4 0 1 0 28 11.6 A4 4 0 1 0 20 11.6 Z"/>
    <path d="M20 11.6 A4 4 0 1 0 28 11.6 A4 4 0 1 0 20 11.6 Z"/>
    </g>`,
  line: `
    <g data-part="remote">
    <path class="s" d="M18 3.4 H30 A6 6 0 0 1 36 9.4 V38.6 A6 6 0 0 1 30 44.6 H18 A6 6 0 0 1 12 38.6 V9.4 A6 6 0 0 1 18 3.4 Z"/>
    <circle class="dot" cx="19" cy="21" r="1.78"/>
    <circle class="dot" cx="29" cy="21" r="1.78"/>
    <circle class="dot" cx="19" cy="28" r="1.78"/>
    <circle class="dot" cx="29" cy="28" r="1.78"/>
    <circle class="dot" cx="19" cy="35" r="1.78"/>
    <circle class="dot" cx="29" cy="35" r="1.78"/>
    </g>
    <g data-part="power">
    <path class="s ac" d="M20 11.6 A4 4 0 1 0 28 11.6 A4 4 0 1 0 20 11.6 Z"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { remote: null, power: null },
  motion: [
    { verb: "press", part: "power", depth: 2, sfx: "beep" },
  ],
};
