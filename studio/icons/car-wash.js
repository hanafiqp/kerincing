// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "car-wash", label: "Car wash", group: "Car parts", story: "Suds all over", color: "#16B8C4", accent: "#4A90FF",
  body: "water", size: 3,
  glass: { front: ["car"], back: ["drops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="drops">
    <path class="sh" d="M6.4 8 A3.6 3.6 0 1 0 13.6 8 A3.6 3.6 0 1 0 6.4 8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6.4 8 A3.6 3.6 0 1 0 13.6 8 A3.6 3.6 0 1 0 6.4 8 Z" fill="#4A90FF"/>
    <path class="sh" d="M20.4 6 A3.6 3.6 0 1 0 27.6 6 A3.6 3.6 0 1 0 20.4 6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M20.4 6 A3.6 3.6 0 1 0 27.6 6 A3.6 3.6 0 1 0 20.4 6 Z" fill="#4A90FF"/>
    <path class="sh" d="M34.4 8 A3.6 3.6 0 1 0 41.6 8 A3.6 3.6 0 1 0 34.4 8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M34.4 8 A3.6 3.6 0 1 0 41.6 8 A3.6 3.6 0 1 0 34.4 8 Z" fill="#4A90FF"/>
    </g>
    <g data-part="car">
    <path class="sh" d="M9 27 L13 17.4 A4 4 0 0 1 16.6 15 H31.4 A4 4 0 0 1 35 17.4 L39 27 A4 4 0 0 1 43 31 V41 A3 3 0 0 1 40 44 H36 A3 3 0 0 1 33 41 V40 H15 V41 A3 3 0 0 1 12 44 H8 A3 3 0 0 1 5 41 V31 A4 4 0 0 1 9 27 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 27 L13 17.4 A4 4 0 0 1 16.6 15 H31.4 A4 4 0 0 1 35 17.4 L39 27 A4 4 0 0 1 43 31 V41 A3 3 0 0 1 40 44 H36 A3 3 0 0 1 33 41 V40 H15 V41 A3 3 0 0 1 12 44 H8 A3 3 0 0 1 5 41 V31 A4 4 0 0 1 9 27 Z" fill="#16B8C4"/>
    <path d="M17 18.6 H31 L34 27 H14 Z" fill="#cceff2"/>
    <circle cx="12" cy="33.4" r="2.4" fill="#fff"/>
    <circle cx="36" cy="33.4" r="2.4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="drops">
    <path class="gap" d="M6.4 8 A3.6 3.6 0 1 0 13.6 8 A3.6 3.6 0 1 0 6.4 8 Z"/>
    <path d="M6.4 8 A3.6 3.6 0 1 0 13.6 8 A3.6 3.6 0 1 0 6.4 8 Z"/>
    <path class="gap" d="M20.4 6 A3.6 3.6 0 1 0 27.6 6 A3.6 3.6 0 1 0 20.4 6 Z"/>
    <path d="M20.4 6 A3.6 3.6 0 1 0 27.6 6 A3.6 3.6 0 1 0 20.4 6 Z"/>
    <path class="gap" d="M34.4 8 A3.6 3.6 0 1 0 41.6 8 A3.6 3.6 0 1 0 34.4 8 Z"/>
    <path d="M34.4 8 A3.6 3.6 0 1 0 41.6 8 A3.6 3.6 0 1 0 34.4 8 Z"/>
    </g>
    <g data-part="car">
    <path class="gap" d="M9 27 L13 17.4 A4 4 0 0 1 16.6 15 H31.4 A4 4 0 0 1 35 17.4 L39 27 A4 4 0 0 1 43 31 V41 A3 3 0 0 1 40 44 H36 A3 3 0 0 1 33 41 V40 H15 V41 A3 3 0 0 1 12 44 H8 A3 3 0 0 1 5 41 V31 A4 4 0 0 1 9 27 Z"/>
    <path d="M9 27 L13 17.4 A4 4 0 0 1 16.6 15 H31.4 A4 4 0 0 1 35 17.4 L39 27 A4 4 0 0 1 43 31 V41 A3 3 0 0 1 40 44 H36 A3 3 0 0 1 33 41 V40 H15 V41 A3 3 0 0 1 12 44 H8 A3 3 0 0 1 5 41 V31 A4 4 0 0 1 9 27 Z"/>
    <path class="ko" d="M17 18.6 H31 L34 27 H14 Z"/>
    <circle class="ko" cx="12" cy="33.4" r="2.4"/>
    <circle class="ko" cx="36" cy="33.4" r="2.4"/>
    </g>`,
  line: `
    <g data-part="drops">
    <path class="s ac" d="M6.4 8 A3.6 3.6 0 1 0 13.6 8 A3.6 3.6 0 1 0 6.4 8 Z"/>
    <path class="s ac" d="M20.4 6 A3.6 3.6 0 1 0 27.6 6 A3.6 3.6 0 1 0 20.4 6 Z"/>
    <path class="s ac" d="M34.4 8 A3.6 3.6 0 1 0 41.6 8 A3.6 3.6 0 1 0 34.4 8 Z"/>
    </g>
    <g data-part="car">
    <path class="s" d="M9 27 L13 17.4 A4 4 0 0 1 16.6 15 H31.4 A4 4 0 0 1 35 17.4 L39 27 A4 4 0 0 1 43 31 V41 A3 3 0 0 1 40 44 H36 A3 3 0 0 1 33 41 V40 H15 V41 A3 3 0 0 1 12 44 H8 A3 3 0 0 1 5 41 V31 A4 4 0 0 1 9 27 Z"/>
    <path class="s lt" d="M17 18.6 H31 L34 27 H14 Z"/>
    <circle class="dot" cx="12" cy="33.4" r="2.04"/>
    <circle class="dot" cx="36" cy="33.4" r="2.04"/>
    </g>`,
  pen: { 3: [35.6, 7.4] },
  parts: { drops: null, car: null },
  motion: [
    { verb: "slide", part: "drops", by: [0, 4], hold: 50, sfx: "water" },
    { verb: "ring", part: "car", pivot: [24, 44], style: "rattle", amp: 2, cycles: 3, tone: "none", sfx: "none" },
  ],
};
