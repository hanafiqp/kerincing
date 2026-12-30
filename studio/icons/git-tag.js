// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "git-tag", label: "Git tag", group: "Developer", story: "Pins a version", color: "#FF8A3D", accent: "#5B6BD6",
  body: "paper", size: 0.2,
  glass: { front: ["tag"], back: ["line"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="line">
    <path class="sh" d="M5.7 10 A2.3 2.3 0 0 1 10.3 10 L10.3 38 A2.3 2.3 0 0 1 5.7 38 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M5.7 10 A2.3 2.3 0 0 1 10.3 10 L10.3 38 A2.3 2.3 0 0 1 5.7 38 Z" fill="#5B6BD6"/>
    <path class="sh" d="M2.6 10 A5.4 5.4 0 1 0 13.4 10 A5.4 5.4 0 1 0 2.6 10 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M2.6 10 A5.4 5.4 0 1 0 13.4 10 A5.4 5.4 0 1 0 2.6 10 Z" fill="#5B6BD6"/>
    <path class="sh" d="M2.6 38 A5.4 5.4 0 1 0 13.4 38 A5.4 5.4 0 1 0 2.6 38 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M2.6 38 A5.4 5.4 0 1 0 13.4 38 A5.4 5.4 0 1 0 2.6 38 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="tag">
    <path class="sh" d="M18 13 A3 3 0 0 1 21 10 H31 L44 23 A3 3 0 0 1 44 27 L34 37 A3 3 0 0 1 30 37 L18 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18 13 A3 3 0 0 1 21 10 H31 L44 23 A3 3 0 0 1 44 27 L34 37 A3 3 0 0 1 30 37 L18 25 Z" fill="#FF8A3D"/>
    <circle cx="25" cy="17" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="line">
    <path class="gap" d="M5.7 10 A2.3 2.3 0 0 1 10.3 10 L10.3 38 A2.3 2.3 0 0 1 5.7 38 Z"/>
    <path d="M5.7 10 A2.3 2.3 0 0 1 10.3 10 L10.3 38 A2.3 2.3 0 0 1 5.7 38 Z"/>
    <path class="gap" d="M2.6 10 A5.4 5.4 0 1 0 13.4 10 A5.4 5.4 0 1 0 2.6 10 Z"/>
    <path d="M2.6 10 A5.4 5.4 0 1 0 13.4 10 A5.4 5.4 0 1 0 2.6 10 Z"/>
    <path class="gap" d="M2.6 38 A5.4 5.4 0 1 0 13.4 38 A5.4 5.4 0 1 0 2.6 38 Z"/>
    <path d="M2.6 38 A5.4 5.4 0 1 0 13.4 38 A5.4 5.4 0 1 0 2.6 38 Z"/>
    </g>
    <g data-part="tag">
    <path class="gap" d="M18 13 A3 3 0 0 1 21 10 H31 L44 23 A3 3 0 0 1 44 27 L34 37 A3 3 0 0 1 30 37 L18 25 Z"/>
    <path d="M18 13 A3 3 0 0 1 21 10 H31 L44 23 A3 3 0 0 1 44 27 L34 37 A3 3 0 0 1 30 37 L18 25 Z"/>
    <circle class="ko" cx="25" cy="17" r="2.2"/>
    </g>`,
  line: `
    <g data-part="line">
    <path class="s ac" d="M5.7 10 A2.3 2.3 0 0 1 10.3 10 L10.3 38 A2.3 2.3 0 0 1 5.7 38 Z"/>
    <path class="s ac" d="M2.6 10 A5.4 5.4 0 1 0 13.4 10 A5.4 5.4 0 1 0 2.6 10 Z"/>
    <path class="s ac" d="M2.6 38 A5.4 5.4 0 1 0 13.4 38 A5.4 5.4 0 1 0 2.6 38 Z"/>
    </g>
    <g data-part="tag">
    <path class="s" d="M18 13 A3 3 0 0 1 21 10 H31 L44 23 A3 3 0 0 1 44 27 L34 37 A3 3 0 0 1 30 37 L18 25 Z"/>
    <circle class="dot" cx="25" cy="17" r="1.87"/>
    </g>`,
  pen: { 0: "M8 9.2 L8 38.8", 3: [23, 6.2] },
  parts: { line: null, tag: null },
  motion: [
    { verb: "ring", part: "tag", pivot: [21, 13], amp: 12, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
