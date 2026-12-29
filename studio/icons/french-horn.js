// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "french-horn", label: "French horn", group: "More music", story: "Calls across the valley", color: "#F0B53A", accent: "#FF5263",
  body: "metal", size: 1.4,
  glass: { front: ["loop", "bell"], back: ["valve"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="loop">
    <path class="sh" d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z" fill="#b68b37" transform="translate(0 1.6)"/>
    <path d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z" fill="#F0B53A"/>
    </g>
    <g data-part="bell">
    <path class="sh" d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z" fill="#b68b37" transform="translate(0 1.6)"/>
    <path d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z" fill="#F0B53A"/>
    </g>
    <g data-part="valve">
    <path class="sh" d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="loop">
    <path class="gap" d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z"/>
    <path d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z"/>
    </g>
    <g data-part="bell">
    <path class="gap" d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z"/>
    <path d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z"/>
    </g>
    <g data-part="valve">
    <path class="gap" d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z"/>
    <path d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="loop">
    <path class="s" d="M4.4 20 A15.6 15.6 0 1 0 35.6 20 A15.6 15.6 0 1 0 4.4 20 Z M29.6 20 A9.6 9.6 0 1 1 10.4 20 A9.6 9.6 0 1 1 29.6 20 Z"/>
    </g>
    <g data-part="bell">
    <path class="s" d="M29 26 C33 32 38 34 45 34 C44 41 40 45 33 45 C33 38 30 34 24 30.6 Z"/>
    </g>
    <g data-part="valve">
    <path class="s ac" d="M15.6 20 A4.4 4.4 0 1 0 24.4 20 A4.4 4.4 0 1 0 15.6 20 Z"/>
    </g>
    </g>`,
  parts: { all: null, loop: "all", bell: "all", valve: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [20, 20], amp: 8, cycles: 2, tone: "none", sfx: "horn" },
  ],
};
