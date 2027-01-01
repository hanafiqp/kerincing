// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "door-hinge", label: "Door hinge", group: "Outdoors & workshop", story: "Squeaks at night", color: "#A3B1CC", accent: "#FF8A3D",
  body: "metal", size: 1,
  glass: { front: ["plates"], back: [], top: ["pin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plates">
    <path class="sh" d="M7 6 H17 A4 4 0 0 1 21 10 V38 A4 4 0 0 1 17 42 H7 A4 4 0 0 1 3 38 V10 A4 4 0 0 1 7 6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M7 6 H17 A4 4 0 0 1 21 10 V38 A4 4 0 0 1 17 42 H7 A4 4 0 0 1 3 38 V10 A4 4 0 0 1 7 6 Z" fill="#A3B1CC"/>
    <path class="sh" d="M31 6 H41 A4 4 0 0 1 45 10 V38 A4 4 0 0 1 41 42 H31 A4 4 0 0 1 27 38 V10 A4 4 0 0 1 31 6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M31 6 H41 A4 4 0 0 1 45 10 V38 A4 4 0 0 1 41 42 H31 A4 4 0 0 1 27 38 V10 A4 4 0 0 1 31 6 Z" fill="#A3B1CC"/>
    <circle cx="11" cy="14" r="2.4" fill="#fff"/>
    <circle cx="11" cy="24" r="2.4" fill="#fff"/>
    <circle cx="11" cy="34" r="2.4" fill="#fff"/>
    <circle cx="37" cy="14" r="2.4" fill="#fff"/>
    <circle cx="37" cy="24" r="2.4" fill="#fff"/>
    <circle cx="37" cy="34" r="2.4" fill="#fff"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M22.6 3 H25.4 A2.6 2.6 0 0 1 28 5.6 V13 A2.6 2.6 0 0 1 25.4 15.6 H22.6 A2.6 2.6 0 0 1 20 13 V5.6 A2.6 2.6 0 0 1 22.6 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.6 3 H25.4 A2.6 2.6 0 0 1 28 5.6 V13 A2.6 2.6 0 0 1 25.4 15.6 H22.6 A2.6 2.6 0 0 1 20 13 V5.6 A2.6 2.6 0 0 1 22.6 3 Z" fill="#FF8A3D"/>
    <path class="sh" d="M22.6 17.7 H25.4 A2.6 2.6 0 0 1 28 20.3 V27.7 A2.6 2.6 0 0 1 25.4 30.3 H22.6 A2.6 2.6 0 0 1 20 27.7 V20.3 A2.6 2.6 0 0 1 22.6 17.7 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.6 17.7 H25.4 A2.6 2.6 0 0 1 28 20.3 V27.7 A2.6 2.6 0 0 1 25.4 30.3 H22.6 A2.6 2.6 0 0 1 20 27.7 V20.3 A2.6 2.6 0 0 1 22.6 17.7 Z" fill="#FF8A3D"/>
    <path class="sh" d="M22.6 32.4 H25.4 A2.6 2.6 0 0 1 28 35 V42.4 A2.6 2.6 0 0 1 25.4 45 H22.6 A2.6 2.6 0 0 1 20 42.4 V35 A2.6 2.6 0 0 1 22.6 32.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.6 32.4 H25.4 A2.6 2.6 0 0 1 28 35 V42.4 A2.6 2.6 0 0 1 25.4 45 H22.6 A2.6 2.6 0 0 1 20 42.4 V35 A2.6 2.6 0 0 1 22.6 32.4 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plates">
    <path class="gap" d="M7 6 H17 A4 4 0 0 1 21 10 V38 A4 4 0 0 1 17 42 H7 A4 4 0 0 1 3 38 V10 A4 4 0 0 1 7 6 Z"/>
    <path d="M7 6 H17 A4 4 0 0 1 21 10 V38 A4 4 0 0 1 17 42 H7 A4 4 0 0 1 3 38 V10 A4 4 0 0 1 7 6 Z"/>
    <path class="gap" d="M31 6 H41 A4 4 0 0 1 45 10 V38 A4 4 0 0 1 41 42 H31 A4 4 0 0 1 27 38 V10 A4 4 0 0 1 31 6 Z"/>
    <path d="M31 6 H41 A4 4 0 0 1 45 10 V38 A4 4 0 0 1 41 42 H31 A4 4 0 0 1 27 38 V10 A4 4 0 0 1 31 6 Z"/>
    <circle class="ko" cx="11" cy="14" r="2.4"/>
    <circle class="ko" cx="11" cy="24" r="2.4"/>
    <circle class="ko" cx="11" cy="34" r="2.4"/>
    <circle class="ko" cx="37" cy="14" r="2.4"/>
    <circle class="ko" cx="37" cy="24" r="2.4"/>
    <circle class="ko" cx="37" cy="34" r="2.4"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M22.6 3 H25.4 A2.6 2.6 0 0 1 28 5.6 V13 A2.6 2.6 0 0 1 25.4 15.6 H22.6 A2.6 2.6 0 0 1 20 13 V5.6 A2.6 2.6 0 0 1 22.6 3 Z"/>
    <path d="M22.6 3 H25.4 A2.6 2.6 0 0 1 28 5.6 V13 A2.6 2.6 0 0 1 25.4 15.6 H22.6 A2.6 2.6 0 0 1 20 13 V5.6 A2.6 2.6 0 0 1 22.6 3 Z"/>
    <path class="gap" d="M22.6 17.7 H25.4 A2.6 2.6 0 0 1 28 20.3 V27.7 A2.6 2.6 0 0 1 25.4 30.3 H22.6 A2.6 2.6 0 0 1 20 27.7 V20.3 A2.6 2.6 0 0 1 22.6 17.7 Z"/>
    <path d="M22.6 17.7 H25.4 A2.6 2.6 0 0 1 28 20.3 V27.7 A2.6 2.6 0 0 1 25.4 30.3 H22.6 A2.6 2.6 0 0 1 20 27.7 V20.3 A2.6 2.6 0 0 1 22.6 17.7 Z"/>
    <path class="gap" d="M22.6 32.4 H25.4 A2.6 2.6 0 0 1 28 35 V42.4 A2.6 2.6 0 0 1 25.4 45 H22.6 A2.6 2.6 0 0 1 20 42.4 V35 A2.6 2.6 0 0 1 22.6 32.4 Z"/>
    <path d="M22.6 32.4 H25.4 A2.6 2.6 0 0 1 28 35 V42.4 A2.6 2.6 0 0 1 25.4 45 H22.6 A2.6 2.6 0 0 1 20 42.4 V35 A2.6 2.6 0 0 1 22.6 32.4 Z"/>
    </g>`,
  line: `
    <g data-part="plates">
    <path class="s" d="M7 6 H17 A4 4 0 0 1 21 10 V38 A4 4 0 0 1 17 42 H7 A4 4 0 0 1 3 38 V10 A4 4 0 0 1 7 6 Z"/>
    <path class="s" d="M31 6 H41 A4 4 0 0 1 45 10 V38 A4 4 0 0 1 41 42 H31 A4 4 0 0 1 27 38 V10 A4 4 0 0 1 31 6 Z"/>
    <circle class="dot" cx="11" cy="14" r="2.04"/>
    <circle class="dot" cx="11" cy="24" r="2.04"/>
    <circle class="dot" cx="11" cy="34" r="2.04"/>
    <circle class="dot" cx="37" cy="14" r="2.04"/>
    <circle class="dot" cx="37" cy="24" r="2.04"/>
    <circle class="dot" cx="37" cy="34" r="2.04"/>
    </g>
    <g data-part="pin">
    <path class="s ac" d="M22.6 3 H25.4 A2.6 2.6 0 0 1 28 5.6 V13 A2.6 2.6 0 0 1 25.4 15.6 H22.6 A2.6 2.6 0 0 1 20 13 V5.6 A2.6 2.6 0 0 1 22.6 3 Z"/>
    <path class="s ac" d="M22.6 17.7 H25.4 A2.6 2.6 0 0 1 28 20.3 V27.7 A2.6 2.6 0 0 1 25.4 30.3 H22.6 A2.6 2.6 0 0 1 20 27.7 V20.3 A2.6 2.6 0 0 1 22.6 17.7 Z"/>
    <path class="s ac" d="M22.6 32.4 H25.4 A2.6 2.6 0 0 1 28 35 V42.4 A2.6 2.6 0 0 1 25.4 45 H22.6 A2.6 2.6 0 0 1 20 42.4 V35 A2.6 2.6 0 0 1 22.6 32.4 Z"/>
    </g>`,
  pen: { 0: [0.8, 7.1], 1: [17.6, 7.1] },
  parts: { plates: null, pin: null },
  motion: [
    { verb: "pop", part: "plates", scale: 0.94, sfx: "squeak" },
  ],
};
