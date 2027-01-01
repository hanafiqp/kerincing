// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "elevator-settings", label: "Elevator button settings", group: "Room & key actions", story: "Lift arrives, gear turns", color: "#F2A81D", accent: "#B98CFF",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [22.4, 7.4] },
  parts: { base: null, up: "base", upGlow: "up", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "ping", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
