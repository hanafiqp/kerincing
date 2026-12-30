// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "joystick", label: "Joystick", group: "Games & toys", story: "Wiggles to dodge", color: "#FF5263", accent: "#7C8DB5",
  body: "plastic", size: 0.6,
  glass: { front: ["ball"], back: ["stick", "base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stick">
    <path class="sh" d="M21.3 14 A2.7 2.7 0 0 1 26.7 14 L26.7 32 A2.7 2.7 0 0 1 21.3 32 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.3 14 A2.7 2.7 0 0 1 26.7 14 L26.7 32 A2.7 2.7 0 0 1 21.3 32 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="ball">
    <path class="sh" d="M16 11 A8 8 0 1 0 32 11 A8 8 0 1 0 16 11 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M16 11 A8 8 0 1 0 32 11 A8 8 0 1 0 16 11 Z" fill="#FF5263"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M9 30 H39 A5 5 0 0 1 44 35 V40 A3.4 3.4 0 0 1 40.6 43.4 H7.4 A3.4 3.4 0 0 1 4 40 V35 A5 5 0 0 1 9 30 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 30 H39 A5 5 0 0 1 44 35 V40 A3.4 3.4 0 0 1 40.6 43.4 H7.4 A3.4 3.4 0 0 1 4 40 V35 A5 5 0 0 1 9 30 Z" fill="#4A90FF"/>
    <circle cx="36" cy="36.6" r="2.4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stick">
    <path class="gap" d="M21.3 14 A2.7 2.7 0 0 1 26.7 14 L26.7 32 A2.7 2.7 0 0 1 21.3 32 Z"/>
    <path d="M21.3 14 A2.7 2.7 0 0 1 26.7 14 L26.7 32 A2.7 2.7 0 0 1 21.3 32 Z"/>
    </g>
    <g data-part="ball">
    <path class="gap" d="M16 11 A8 8 0 1 0 32 11 A8 8 0 1 0 16 11 Z"/>
    <path d="M16 11 A8 8 0 1 0 32 11 A8 8 0 1 0 16 11 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M9 30 H39 A5 5 0 0 1 44 35 V40 A3.4 3.4 0 0 1 40.6 43.4 H7.4 A3.4 3.4 0 0 1 4 40 V35 A5 5 0 0 1 9 30 Z"/>
    <path d="M9 30 H39 A5 5 0 0 1 44 35 V40 A3.4 3.4 0 0 1 40.6 43.4 H7.4 A3.4 3.4 0 0 1 4 40 V35 A5 5 0 0 1 9 30 Z"/>
    <circle class="ko" cx="36" cy="36.6" r="2.4"/>
    </g>`,
  line: `
    <g data-part="stick">
    <path class="s ac" d="M21.3 14 A2.7 2.7 0 0 1 26.7 14 L26.7 32 A2.7 2.7 0 0 1 21.3 32 Z"/>
    </g>
    <g data-part="ball">
    <path class="s" d="M16 11 A8 8 0 1 0 32 11 A8 8 0 1 0 16 11 Z"/>
    </g>
    <g data-part="base">
    <path class="s ac" d="M9 30 H39 A5 5 0 0 1 44 35 V40 A3.4 3.4 0 0 1 40.6 43.4 H7.4 A3.4 3.4 0 0 1 4 40 V35 A5 5 0 0 1 9 30 Z"/>
    <circle class="dot" cx="36" cy="36.6" r="2.04"/>
    </g>`,
  pen: { 0: "M24 12.8 L24 33.2", 1: [27.2, 5.6], 2: [21.2, 7] },
  parts: { stick: null, ball: null, base: null },
  motion: [
    { verb: "ring", part: "stick", pivot: [24, 33], amp: 14, cycles: 2, tone: "none", sfx: "beep" },
    { verb: "ring", part: "ball", pivot: [24, 33], amp: 14, cycles: 2, tone: "none", sfx: "none" },
  ],
};
