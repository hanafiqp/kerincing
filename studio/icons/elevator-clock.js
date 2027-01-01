// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "elevator-clock", label: "Elevator button clock", group: "Room & key actions", story: "Lift arrives, hands tick", color: "#F2A81D", accent: "#B98CFF",
  body: "metal", size: 3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M18 4 H30 A7 7 0 0 1 37 11 V37 A7 7 0 0 1 30 44 H18 A7 7 0 0 1 11 37 V11 A7 7 0 0 1 18 4 Z" fill="#3E4655" transform="translate(0 2)"/>
    <path d="M18 4 H30 A7 7 0 0 1 37 11 V37 A7 7 0 0 1 30 44 H18 A7 7 0 0 1 11 37 V11 A7 7 0 0 1 18 4 Z" fill="#5B6577"/>
    <circle class="sh" cx="24" cy="15.5" r="6" fill="#2F3644"/>
    <g data-part="up">
    <circle cx="24" cy="14" r="6" fill="#EEF1F6"/>
    <circle data-part="upGlow" cx="24" cy="14" r="6" fill="#FFC23D" opacity="0"/>
    <path d="M24 11.4 L27 15.8 H21 Z" fill="#3E4655" stroke="#3E4655" stroke-width="1.4" stroke-linejoin="round"/>
    </g>
    <circle class="sh" cx="24" cy="35.5" r="6" fill="#2F3644"/>
    <circle cx="24" cy="34" r="6" fill="#EEF1F6"/>
    <path d="M24 36.6 L27 32.2 H21 Z" fill="#3E4655" stroke="#3E4655" stroke-width="1.4" stroke-linejoin="round"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M18 4 H30 A7 7 0 0 1 37 11 V37 A7 7 0 0 1 30 44 H18 A7 7 0 0 1 11 37 V11 A7 7 0 0 1 18 4 Z"/>
    <g data-part="up">
    <circle class="ko" cx="24" cy="14" r="6.2"/>
    <path d="M23 11 Q24 9.8 25 11 L27.6 15.1 Q28.2 16.3 26.8 16.3 H21.2 Q19.8 16.3 20.4 15.1 Z"/>
    <g data-part="upGlow" opacity="0">
    <circle cx="24" cy="14" r="4.4"/>
    <path class="ko" d="M23.4 11.9 Q24 11.1 24.6 11.9 L26.2 14.6 Q26.6 15.4 25.7 15.4 H22.3 Q21.4 15.4 21.8 14.6 Z"/>
    </g>
    </g>
    <circle class="ko" cx="24" cy="34" r="6.2"/>
    <path d="M23 37 Q24 38.2 25 37 L27.6 32.9 Q28.2 31.7 26.8 31.7 H21.2 Q19.8 31.7 20.4 32.9 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M18 4 H30 A7 7 0 0 1 37 11 V37 A7 7 0 0 1 30 44 H18 A7 7 0 0 1 11 37 V11 A7 7 0 0 1 18 4 Z"/>
    <g data-part="up">
    <circle class="s lt" cx="24" cy="14" r="5.8"/>
    <g data-part="upGlow" opacity="0">
    <circle class="s" cx="24" cy="14" r="5.8"/>
    <path d="M13.8 14 H15.2 M32.8 14 H34.2"/>
    </g>
    <path class="dot" d="M24 11.6 L26.8 15.6 H21.2 Z"/>
    </g>
    <circle class="s lt" cx="24" cy="34" r="5.8"/>
    <path class="dot" d="M24 36.4 L26.8 32.4 H21.2 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [23, 7.4] },
  parts: { base: null, up: "base", upGlow: "up", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "ping", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
