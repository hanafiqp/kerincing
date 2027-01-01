// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wake-up-call", label: "Wake up call", group: "Hotel desk", story: "Good morning, it is six", color: "#FF5263", accent: "#FFBE2E",
  body: "plastic", size: 0.6,
  glass: { front: ["phone"], back: ["sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M13 20 A11 11 0 0 1 35 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13 20 A11 11 0 0 1 35 20 Z" fill="#FFBE2E"/>
    <path class="sh" d="M22.3 3 A1.7 1.7 0 0 1 25.7 3 L25.7 4.6 A1.7 1.7 0 0 1 22.3 4.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.3 3 A1.7 1.7 0 0 1 25.7 3 L25.7 4.6 A1.7 1.7 0 0 1 22.3 4.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M8.4 9.8 A1.7 1.7 0 0 1 10.8 7.4 L12.2 8.8 A1.7 1.7 0 0 1 9.8 11.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.4 9.8 A1.7 1.7 0 0 1 10.8 7.4 L12.2 8.8 A1.7 1.7 0 0 1 9.8 11.2 Z" fill="#FFBE2E"/>
    <path class="sh" d="M37.2 7.4 A1.7 1.7 0 0 1 39.6 9.8 L38.2 11.2 A1.7 1.7 0 0 1 35.8 8.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M37.2 7.4 A1.7 1.7 0 0 1 39.6 9.8 L38.2 11.2 A1.7 1.7 0 0 1 35.8 8.8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="phone">
    <path class="sh" d="M5 28 C5 23 14 21.6 24 21.6 C34 21.6 43 23 43 28 V31 A2 2 0 0 1 41 33 H35 A2 2 0 0 1 33 31 V29.4 H15 V31 A2 2 0 0 1 13 33 H7 A2 2 0 0 1 5 31 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M5 28 C5 23 14 21.6 24 21.6 C34 21.6 43 23 43 28 V31 A2 2 0 0 1 41 33 H35 A2 2 0 0 1 33 31 V29.4 H15 V31 A2 2 0 0 1 13 33 H7 A2 2 0 0 1 5 31 Z" fill="#FF5263"/>
    <path class="sh" d="M15 32 H33 L37.6 41.6 A2.4 2.4 0 0 1 35.4 45 H12.6 A2.4 2.4 0 0 1 10.4 41.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15 32 H33 L37.6 41.6 A2.4 2.4 0 0 1 35.4 45 H12.6 A2.4 2.4 0 0 1 10.4 41.6 Z" fill="#FF5263"/>
    <circle cx="24" cy="38.6" r="2.6" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M13 20 A11 11 0 0 1 35 20 Z"/>
    <path d="M13 20 A11 11 0 0 1 35 20 Z"/>
    <path class="gap" d="M22.3 3 A1.7 1.7 0 0 1 25.7 3 L25.7 4.6 A1.7 1.7 0 0 1 22.3 4.6 Z"/>
    <path d="M22.3 3 A1.7 1.7 0 0 1 25.7 3 L25.7 4.6 A1.7 1.7 0 0 1 22.3 4.6 Z"/>
    <path class="gap" d="M8.4 9.8 A1.7 1.7 0 0 1 10.8 7.4 L12.2 8.8 A1.7 1.7 0 0 1 9.8 11.2 Z"/>
    <path d="M8.4 9.8 A1.7 1.7 0 0 1 10.8 7.4 L12.2 8.8 A1.7 1.7 0 0 1 9.8 11.2 Z"/>
    <path class="gap" d="M37.2 7.4 A1.7 1.7 0 0 1 39.6 9.8 L38.2 11.2 A1.7 1.7 0 0 1 35.8 8.8 Z"/>
    <path d="M37.2 7.4 A1.7 1.7 0 0 1 39.6 9.8 L38.2 11.2 A1.7 1.7 0 0 1 35.8 8.8 Z"/>
    </g>
    <g data-part="phone">
    <path class="gap" d="M5 28 C5 23 14 21.6 24 21.6 C34 21.6 43 23 43 28 V31 A2 2 0 0 1 41 33 H35 A2 2 0 0 1 33 31 V29.4 H15 V31 A2 2 0 0 1 13 33 H7 A2 2 0 0 1 5 31 Z"/>
    <path d="M5 28 C5 23 14 21.6 24 21.6 C34 21.6 43 23 43 28 V31 A2 2 0 0 1 41 33 H35 A2 2 0 0 1 33 31 V29.4 H15 V31 A2 2 0 0 1 13 33 H7 A2 2 0 0 1 5 31 Z"/>
    <path class="gap" d="M15 32 H33 L37.6 41.6 A2.4 2.4 0 0 1 35.4 45 H12.6 A2.4 2.4 0 0 1 10.4 41.6 Z"/>
    <path d="M15 32 H33 L37.6 41.6 A2.4 2.4 0 0 1 35.4 45 H12.6 A2.4 2.4 0 0 1 10.4 41.6 Z"/>
    <circle class="ko" cx="24" cy="38.6" r="2.6"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s ac" d="M13 20 A11 11 0 0 1 35 20 Z"/>
    <path class="s ac" d="M22.3 3 A1.7 1.7 0 0 1 25.7 3 L25.7 4.6 A1.7 1.7 0 0 1 22.3 4.6 Z"/>
    <path class="s ac" d="M8.4 9.8 A1.7 1.7 0 0 1 10.8 7.4 L12.2 8.8 A1.7 1.7 0 0 1 9.8 11.2 Z"/>
    <path class="s ac" d="M37.2 7.4 A1.7 1.7 0 0 1 39.6 9.8 L38.2 11.2 A1.7 1.7 0 0 1 35.8 8.8 Z"/>
    </g>
    <g data-part="phone">
    <path class="s" d="M5 28 C5 23 14 21.6 24 21.6 C34 21.6 43 23 43 28 V31 A2 2 0 0 1 41 33 H35 A2 2 0 0 1 33 31 V29.4 H15 V31 A2 2 0 0 1 13 33 H7 A2 2 0 0 1 5 31 Z"/>
    <path class="s" d="M15 32 H33 L37.6 41.6 A2.4 2.4 0 0 1 35.4 45 H12.6 A2.4 2.4 0 0 1 10.4 41.6 Z"/>
    <circle class="dot" cx="24" cy="38.6" r="2.21"/>
    </g>`,
  pen: { 1: "M24 2.8 L24 4.8", 2: "M9.46 8.46 L11.14 10.14", 3: "M38.54 8.46 L36.86 10.14", 4: [37.4, 6.7], 5: [35, 6.2] },
  parts: { sun: null, phone: null },
  motion: [
    { verb: "ring", part: "phone", pivot: [24, 44], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "phone-ring" },
  ],
};
