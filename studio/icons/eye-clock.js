// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eye-clock", label: "Eye clock", group: "Find & link", story: "Eye blinks, hands tick", color: "#0EA5E9", accent: "#B98CFF",
  body: "creature", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="eye">
    <path class="sh" d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z" fill="#0B7FB5" transform="translate(0 1.6)"/>
    <path d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z" fill="#0EA5E9"/>
    <path d="M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z" fill="#E0F4FF"/>
    <g data-part="iris">
    <path d="M17.5 24 A6.5 6.5 0 1 0 30.5 24 A6.5 6.5 0 1 0 17.5 24 Z" fill="#0EA5E9"/>
    <path d="M21 24 A3 3 0 1 0 27 24 A3 3 0 1 0 21 24 Z" fill="#0B3A5C"/>
    <circle cx="21.8" cy="21.6" r="1.4" fill="#fff" opacity=".8"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27 33.6 A9 9 0 1 0 45 33.6 A9 9 0 1 0 27 33.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27 33.6 A9 9 0 1 0 45 33.6 A9 9 0 1 0 27 33.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.1 33.6 A1.1 1.1 0 0 1 34.9 33.6 L34.9 28.92 A1.1 1.1 0 0 1 37.1 28.92 Z" fill="#fff"/>
    <path d="M35.49 34.57 A1.1 1.1 0 0 1 36.51 32.63 L39.93 34.43 A1.1 1.1 0 0 1 38.91 36.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="eye">
    <path d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z"/>
    <path class="ko" d="M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z"/>
    <g data-part="iris">
    <path d="M17.5 24 A6.5 6.5 0 1 0 30.5 24 A6.5 6.5 0 1 0 17.5 24 Z"/>
    <circle class="ko" cx="24" cy="24" r="2.6"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27 33.6 A9 9 0 1 0 45 33.6 A9 9 0 1 0 27 33.6 Z"/>
    <path d="M27 33.6 A9 9 0 1 0 45 33.6 A9 9 0 1 0 27 33.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.3 33.6 A1.3 1.3 0 0 1 34.7 33.6 L34.7 28.92 A1.3 1.3 0 0 1 37.3 28.92 Z"/>
    <path class="ko" d="M35.39 34.75 A1.3 1.3 0 0 1 36.61 32.45 L40.03 34.25 A1.3 1.3 0 0 1 38.81 36.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="eye">
    <path class="s" d="M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z"/>
    <path class="s lt" d="M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z"/>
    <g data-part="iris">
    <path class="s" d="M17.5 24 A6.5 6.5 0 1 0 30.5 24 A6.5 6.5 0 1 0 17.5 24 Z"/>
    <circle class="dot" cx="24" cy="24" r="2.4"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="33.6" r="9"/>
    <g data-part="hands">
    <path d="M36 28.92 V33.6 L39.42 35.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 6.9], 1: 0 },
  parts: { base: null, eye: "base", iris: "eye", mark: null, hands: "mark" },
  motion: [
    { verb: "open", part: "eye", hinge: [24, 24], mode: "fold", fold: 0.2, hold: 30, material: "soft" },
    { verb: "spin", part: "hands", pivot: [36, 33.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
