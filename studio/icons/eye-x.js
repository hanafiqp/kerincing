// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eye-x", label: "Eye x", group: "Basic tools", story: "Eye blinks, x shakes no", color: "#0EA5E9", accent: "#FF5263",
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
    <path class="sh" d="M27.3 33.6 A8.7 8.7 0 1 0 44.7 33.6 A8.7 8.7 0 1 0 27.3 33.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M27.3 33.6 A8.7 8.7 0 1 0 44.7 33.6 A8.7 8.7 0 1 0 27.3 33.6 Z" fill="#FF5263"/>
    <path d="M32.07 31.73 A1.45 1.45 0 0 1 34.13 29.67 L39.93 35.47 A1.45 1.45 0 0 1 37.87 37.53 Z" fill="#fff"/>
    <path d="M37.87 29.67 A1.45 1.45 0 0 1 39.93 31.73 L34.13 37.53 A1.45 1.45 0 0 1 32.07 35.47 Z" fill="#fff"/>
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
    <path class="gap" d="M27.3 33.6 A8.7 8.7 0 1 0 44.7 33.6 A8.7 8.7 0 1 0 27.3 33.6 Z"/>
    <path d="M27.3 33.6 A8.7 8.7 0 1 0 44.7 33.6 A8.7 8.7 0 1 0 27.3 33.6 Z"/>
    <path class="ko" d="M32.07 31.73 A1.45 1.45 0 0 1 34.13 29.67 L39.93 35.47 A1.45 1.45 0 0 1 37.87 37.53 Z"/>
    <path class="ko" d="M37.87 29.67 A1.45 1.45 0 0 1 39.93 31.73 L34.13 37.53 A1.45 1.45 0 0 1 32.07 35.47 Z"/>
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
    <circle class="s ac" cx="36" cy="33.6" r="8.7"/>
    <path d="M33.1 30.7 L38.9 36.5 M38.9 30.7 L33.1 36.5"/>
    </g>`,
  pen: { 0: [35.6, 6.9], 1: 0 },
  parts: { base: null, eye: "base", iris: "eye", mark: null },
  motion: [
    { verb: "open", part: "eye", hinge: [24, 24], mode: "fold", fold: 0.2, hold: 30, material: "soft", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [36, 33.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
