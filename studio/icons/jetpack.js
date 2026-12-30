// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "jetpack", label: "Jetpack", group: "Aircraft", story: "Lifts off your back", color: "#FF5263", accent: "#FFBE2E",
  body: "metal", size: 1,
  glass: { front: ["pack"], back: ["fire"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="fire">
    <path class="sh" d="M9 34 H18 C18 39 15 41 13.4 45 C12 41 9 39 9 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 34 H18 C18 39 15 41 13.4 45 C12 41 9 39 9 34 Z" fill="#FFBE2E"/>
    <path class="sh" d="M30 34 H39 C39 39 36 41 34.6 45 C33 41 30 39 30 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M30 34 H39 C39 39 36 41 34.6 45 C33 41 30 39 30 34 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="pack">
    <path class="sh" d="M13 9 H14 A6 6 0 0 1 20 15 V28 A6 6 0 0 1 14 34 H13 A6 6 0 0 1 7 28 V15 A6 6 0 0 1 13 9 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 9 H14 A6 6 0 0 1 20 15 V28 A6 6 0 0 1 14 34 H13 A6 6 0 0 1 7 28 V15 A6 6 0 0 1 13 9 Z" fill="#FF5263"/>
    <path class="sh" d="M34 9 H35 A6 6 0 0 1 41 15 V28 A6 6 0 0 1 35 34 H34 A6 6 0 0 1 28 28 V15 A6 6 0 0 1 34 9 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M34 9 H35 A6 6 0 0 1 41 15 V28 A6 6 0 0 1 35 34 H34 A6 6 0 0 1 28 28 V15 A6 6 0 0 1 34 9 Z" fill="#FF5263"/>
    <path class="sh" d="M20.4 14 H27.6 A2.4 2.4 0 0 1 30 16.4 V23.6 A2.4 2.4 0 0 1 27.6 26 H20.4 A2.4 2.4 0 0 1 18 23.6 V16.4 A2.4 2.4 0 0 1 20.4 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.4 14 H27.6 A2.4 2.4 0 0 1 30 16.4 V23.6 A2.4 2.4 0 0 1 27.6 26 H20.4 A2.4 2.4 0 0 1 18 23.6 V16.4 A2.4 2.4 0 0 1 20.4 14 Z" fill="#FF5263"/>
    <path d="M7.6 26 L19.4 26 M28.6 26 L40.4 26" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="fire">
    <path class="gap" d="M9 34 H18 C18 39 15 41 13.4 45 C12 41 9 39 9 34 Z"/>
    <path d="M9 34 H18 C18 39 15 41 13.4 45 C12 41 9 39 9 34 Z"/>
    <path class="gap" d="M30 34 H39 C39 39 36 41 34.6 45 C33 41 30 39 30 34 Z"/>
    <path d="M30 34 H39 C39 39 36 41 34.6 45 C33 41 30 39 30 34 Z"/>
    </g>
    <g data-part="pack">
    <path class="gap" d="M13 9 H14 A6 6 0 0 1 20 15 V28 A6 6 0 0 1 14 34 H13 A6 6 0 0 1 7 28 V15 A6 6 0 0 1 13 9 Z"/>
    <path d="M13 9 H14 A6 6 0 0 1 20 15 V28 A6 6 0 0 1 14 34 H13 A6 6 0 0 1 7 28 V15 A6 6 0 0 1 13 9 Z"/>
    <path class="gap" d="M34 9 H35 A6 6 0 0 1 41 15 V28 A6 6 0 0 1 35 34 H34 A6 6 0 0 1 28 28 V15 A6 6 0 0 1 34 9 Z"/>
    <path d="M34 9 H35 A6 6 0 0 1 41 15 V28 A6 6 0 0 1 35 34 H34 A6 6 0 0 1 28 28 V15 A6 6 0 0 1 34 9 Z"/>
    <path class="gap" d="M20.4 14 H27.6 A2.4 2.4 0 0 1 30 16.4 V23.6 A2.4 2.4 0 0 1 27.6 26 H20.4 A2.4 2.4 0 0 1 18 23.6 V16.4 A2.4 2.4 0 0 1 20.4 14 Z"/>
    <path d="M20.4 14 H27.6 A2.4 2.4 0 0 1 30 16.4 V23.6 A2.4 2.4 0 0 1 27.6 26 H20.4 A2.4 2.4 0 0 1 18 23.6 V16.4 A2.4 2.4 0 0 1 20.4 14 Z"/>
    <path class="ko" d="M7.6 26.1 Q7.6 27.4 8.9 27.4 L18.1 27.4 Q19.4 27.4 19.4 26.1 L19.4 25.9 Q19.4 24.6 18.1 24.6 L8.9 24.6 Q7.6 24.6 7.6 25.9 Z"/>
    <path class="ko" d="M28.6 26.1 Q28.6 27.4 29.9 27.4 L39.1 27.4 Q40.4 27.4 40.4 26.1 L40.4 25.9 Q40.4 24.6 39.1 24.6 L29.9 24.6 Q28.6 24.6 28.6 25.9 Z"/>
    </g>`,
  line: `
    <g data-part="fire">
    <path class="s ac" d="M9 34 H18 C18 39 15 41 13.4 45 C12 41 9 39 9 34 Z"/>
    <path class="s ac" d="M30 34 H39 C39 39 36 41 34.6 45 C33 41 30 39 30 34 Z"/>
    </g>
    <g data-part="pack">
    <path class="s" d="M13 9 H14 A6 6 0 0 1 20 15 V28 A6 6 0 0 1 14 34 H13 A6 6 0 0 1 7 28 V15 A6 6 0 0 1 13 9 Z"/>
    <path class="s" d="M34 9 H35 A6 6 0 0 1 41 15 V28 A6 6 0 0 1 35 34 H34 A6 6 0 0 1 28 28 V15 A6 6 0 0 1 34 9 Z"/>
    <path class="s" d="M20.4 14 H27.6 A2.4 2.4 0 0 1 30 16.4 V23.6 A2.4 2.4 0 0 1 27.6 26 H20.4 A2.4 2.4 0 0 1 18 23.6 V16.4 A2.4 2.4 0 0 1 20.4 14 Z"/>
    <path d="M7.6 26 L19.4 26 M28.6 26 L40.4 26"/>
    </g>`,
  pen: { 2: [59.6, 5.6], 3: [8.6, 5.6] },
  parts: { fire: null, pack: null },
  motion: [
    { verb: "slide", part: "pack", by: [0, -4], hold: 50, sfx: "fire" },
    { verb: "pop", part: "fire", scale: 1.3, sfx: "none" },
  ],
};
