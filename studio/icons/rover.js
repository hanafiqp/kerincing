// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rover", label: "Rover", group: "Space", story: "Rolls over the rocks", color: "#E0A03A", accent: "#5B7CFF",
  body: "metal", size: 2.6,
  glass: { front: ["body"], back: ["mast", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="mast">
    <path class="sh" d="M35 20 A2 2 0 0 1 31 20 L31 8 A2 2 0 0 1 35 8 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M35 20 A2 2 0 0 1 31 20 L31 8 A2 2 0 0 1 35 8 Z" fill="#5B7CFF"/>
    <path class="sh" d="M28.6 3.4 H38.4 A2.6 2.6 0 0 1 41 6 V8.8 A2.6 2.6 0 0 1 38.4 11.4 H28.6 A2.6 2.6 0 0 1 26 8.8 V6 A2.6 2.6 0 0 1 28.6 3.4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M28.6 3.4 H38.4 A2.6 2.6 0 0 1 41 6 V8.8 A2.6 2.6 0 0 1 38.4 11.4 H28.6 A2.6 2.6 0 0 1 26 8.8 V6 A2.6 2.6 0 0 1 28.6 3.4 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9 18.6 H39 A4 4 0 0 1 43 22.6 V28 A4 4 0 0 1 39 32 H9 A4 4 0 0 1 5 28 V22.6 A4 4 0 0 1 9 18.6 Z" fill="#aa7c37" transform="translate(0 1.6)"/>
    <path d="M9 18.6 H39 A4 4 0 0 1 43 22.6 V28 A4 4 0 0 1 39 32 H9 A4 4 0 0 1 5 28 V22.6 A4 4 0 0 1 9 18.6 Z" fill="#E0A03A"/>
    <path d="M12 25.3 L24 25.3" fill="none" stroke="#aa7c37" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M4.2 37.6 A6.4 6.4 0 1 0 17 37.6 A6.4 6.4 0 1 0 4.2 37.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M4.2 37.6 A6.4 6.4 0 1 0 17 37.6 A6.4 6.4 0 1 0 4.2 37.6 Z" fill="#5B7CFF"/>
    <path class="sh" d="M17.6 37.6 A6.4 6.4 0 1 0 30.4 37.6 A6.4 6.4 0 1 0 17.6 37.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M17.6 37.6 A6.4 6.4 0 1 0 30.4 37.6 A6.4 6.4 0 1 0 17.6 37.6 Z" fill="#5B7CFF"/>
    <path class="sh" d="M31 37.6 A6.4 6.4 0 1 0 43.8 37.6 A6.4 6.4 0 1 0 31 37.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M31 37.6 A6.4 6.4 0 1 0 43.8 37.6 A6.4 6.4 0 1 0 31 37.6 Z" fill="#5B7CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="mast">
    <path class="gap" d="M35 20 A2 2 0 0 1 31 20 L31 8 A2 2 0 0 1 35 8 Z"/>
    <path d="M35 20 A2 2 0 0 1 31 20 L31 8 A2 2 0 0 1 35 8 Z"/>
    <path class="gap" d="M28.6 3.4 H38.4 A2.6 2.6 0 0 1 41 6 V8.8 A2.6 2.6 0 0 1 38.4 11.4 H28.6 A2.6 2.6 0 0 1 26 8.8 V6 A2.6 2.6 0 0 1 28.6 3.4 Z"/>
    <path d="M28.6 3.4 H38.4 A2.6 2.6 0 0 1 41 6 V8.8 A2.6 2.6 0 0 1 38.4 11.4 H28.6 A2.6 2.6 0 0 1 26 8.8 V6 A2.6 2.6 0 0 1 28.6 3.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9 18.6 H39 A4 4 0 0 1 43 22.6 V28 A4 4 0 0 1 39 32 H9 A4 4 0 0 1 5 28 V22.6 A4 4 0 0 1 9 18.6 Z"/>
    <path d="M9 18.6 H39 A4 4 0 0 1 43 22.6 V28 A4 4 0 0 1 39 32 H9 A4 4 0 0 1 5 28 V22.6 A4 4 0 0 1 9 18.6 Z"/>
    <path class="ko" d="M12 25.4 Q12 26.7 13.3 26.7 L22.7 26.7 Q24 26.7 24 25.4 L24 25.2 Q24 23.9 22.7 23.9 L13.3 23.9 Q12 23.9 12 25.2 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M4.2 37.6 A6.4 6.4 0 1 0 17 37.6 A6.4 6.4 0 1 0 4.2 37.6 Z"/>
    <path d="M4.2 37.6 A6.4 6.4 0 1 0 17 37.6 A6.4 6.4 0 1 0 4.2 37.6 Z"/>
    <path class="gap" d="M17.6 37.6 A6.4 6.4 0 1 0 30.4 37.6 A6.4 6.4 0 1 0 17.6 37.6 Z"/>
    <path d="M17.6 37.6 A6.4 6.4 0 1 0 30.4 37.6 A6.4 6.4 0 1 0 17.6 37.6 Z"/>
    <path class="gap" d="M31 37.6 A6.4 6.4 0 1 0 43.8 37.6 A6.4 6.4 0 1 0 31 37.6 Z"/>
    <path d="M31 37.6 A6.4 6.4 0 1 0 43.8 37.6 A6.4 6.4 0 1 0 31 37.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="mast">
    <path class="s ac" d="M35 20 A2 2 0 0 1 31 20 L31 8 A2 2 0 0 1 35 8 Z"/>
    <path class="s ac" d="M28.6 3.4 H38.4 A2.6 2.6 0 0 1 41 6 V8.8 A2.6 2.6 0 0 1 38.4 11.4 H28.6 A2.6 2.6 0 0 1 26 8.8 V6 A2.6 2.6 0 0 1 28.6 3.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9 18.6 H39 A4 4 0 0 1 43 22.6 V28 A4 4 0 0 1 39 32 H9 A4 4 0 0 1 5 28 V22.6 A4 4 0 0 1 9 18.6 Z"/>
    <path d="M12 25.3 L24 25.3"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M4.2 37.6 A6.4 6.4 0 1 0 17 37.6 A6.4 6.4 0 1 0 4.2 37.6 Z"/>
    <path class="s ac" d="M17.6 37.6 A6.4 6.4 0 1 0 30.4 37.6 A6.4 6.4 0 1 0 17.6 37.6 Z"/>
    <path class="s ac" d="M31 37.6 A6.4 6.4 0 1 0 43.8 37.6 A6.4 6.4 0 1 0 31 37.6 Z"/>
    </g>
    </g>`,
  pen: { 0: "M33 20.5 L33 7.5", 2: [32, 6.8] },
  parts: { all: null, mast: "all", body: "all", wheels: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 120, sfx: "motor" },
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 2, cycles: 3, tone: "none", sfx: "none" },
  ],
};
