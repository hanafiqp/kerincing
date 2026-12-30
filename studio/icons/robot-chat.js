// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "robot-chat", label: "Robot chat", group: "AI & data", story: "Types back", color: "#2FC274", accent: "#5B6BD6",
  body: "plastic", size: 0.6,
  glass: { front: ["head"], back: ["tail", "horn"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tail">
    <path class="sh" d="M14 34 V44.6 L25 36 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M14 34 V44.6 L25 36 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M8 9 H40 A5 5 0 0 1 45 14 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V14 A5 5 0 0 1 8 9 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 9 H40 A5 5 0 0 1 45 14 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V14 A5 5 0 0 1 8 9 Z" fill="#2FC274"/>
    <path d="M19 28.6 L29 28.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="20" r="3" fill="#fff"/>
    <circle cx="32" cy="20" r="3" fill="#fff"/>
    </g>
    <g data-part="horn">
    <path class="sh" d="M26 9 A2 2 0 0 1 22 9 L22 5 A2 2 0 0 1 26 5 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M26 9 A2 2 0 0 1 22 9 L22 5 A2 2 0 0 1 26 5 Z" fill="#5B6BD6"/>
    <path class="sh" d="M21.4 4 A2.6 2.6 0 1 0 26.6 4 A2.6 2.6 0 1 0 21.4 4 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M21.4 4 A2.6 2.6 0 1 0 26.6 4 A2.6 2.6 0 1 0 21.4 4 Z" fill="#5B6BD6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tail">
    <path class="gap" d="M14 34 V44.6 L25 36 Z"/>
    <path d="M14 34 V44.6 L25 36 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M8 9 H40 A5 5 0 0 1 45 14 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V14 A5 5 0 0 1 8 9 Z"/>
    <path d="M8 9 H40 A5 5 0 0 1 45 14 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V14 A5 5 0 0 1 8 9 Z"/>
    <path class="ko" d="M19 28.7 Q19 30 20.3 30 L27.7 30 Q29 30 29 28.7 L29 28.5 Q29 27.2 27.7 27.2 L20.3 27.2 Q19 27.2 19 28.5 Z"/>
    <circle class="ko" cx="16" cy="20" r="3"/>
    <circle class="ko" cx="32" cy="20" r="3"/>
    </g>
    <g data-part="horn">
    <path class="gap" d="M26 9 A2 2 0 0 1 22 9 L22 5 A2 2 0 0 1 26 5 Z"/>
    <path d="M26 9 A2 2 0 0 1 22 9 L22 5 A2 2 0 0 1 26 5 Z"/>
    <path class="gap" d="M21.4 4 A2.6 2.6 0 1 0 26.6 4 A2.6 2.6 0 1 0 21.4 4 Z"/>
    <path d="M21.4 4 A2.6 2.6 0 1 0 26.6 4 A2.6 2.6 0 1 0 21.4 4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tail">
    <path class="s ac" d="M14 34 V44.6 L25 36 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M8 9 H40 A5 5 0 0 1 45 14 V31 A5 5 0 0 1 40 36 H8 A5 5 0 0 1 3 31 V14 A5 5 0 0 1 8 9 Z"/>
    <path d="M19 28.6 L29 28.6"/>
    <circle class="dot" cx="16" cy="20" r="2.55"/>
    <circle class="dot" cx="32" cy="20" r="2.55"/>
    </g>
    <g data-part="horn">
    <path class="s ac" d="M26 9 A2 2 0 0 1 22 9 L22 5 A2 2 0 0 1 26 5 Z"/>
    <path class="s ac" d="M21.4 4 A2.6 2.6 0 1 0 26.6 4 A2.6 2.6 0 1 0 21.4 4 Z"/>
    </g>
    </g>`,
  pen: { 1: [41.6, 7.4], 5: "M24 9.5 L24 4.5" },
  parts: { all: null, tail: "all", head: "all", horn: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "beep" },
  ],
};
