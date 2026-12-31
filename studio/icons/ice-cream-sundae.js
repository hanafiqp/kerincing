// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ice-cream-sundae", label: "Ice cream sundae", group: "Snacks & sweets", story: "Cherry goes last", color: "#FF5C93", accent: "#FF5263",
  body: "glass", size: 0.5,
  glass: { front: ["glass"], back: ["cream", "cherry"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cream">
    <path class="sh" d="M8.4 18 A7.6 7.6 0 1 0 23.6 18 A7.6 7.6 0 1 0 8.4 18 Z" fill="#c17a9b" transform="translate(0 1.6)"/>
    <path d="M8.4 18 A7.6 7.6 0 1 0 23.6 18 A7.6 7.6 0 1 0 8.4 18 Z" fill="#FF9EC0"/>
    <path class="sh" d="M24.4 18 A7.6 7.6 0 1 0 39.6 18 A7.6 7.6 0 1 0 24.4 18 Z" fill="#c17a9b" transform="translate(0 1.6)"/>
    <path d="M24.4 18 A7.6 7.6 0 1 0 39.6 18 A7.6 7.6 0 1 0 24.4 18 Z" fill="#FF9EC0"/>
    <path class="sh" d="M16.4 12 A7.6 7.6 0 1 0 31.6 12 A7.6 7.6 0 1 0 16.4 12 Z" fill="#c17a9b" transform="translate(0 1.6)"/>
    <path d="M16.4 12 A7.6 7.6 0 1 0 31.6 12 A7.6 7.6 0 1 0 16.4 12 Z" fill="#FF9EC0"/>
    </g>
    <g data-part="cherry">
    <path class="sh" d="M20.8 4.8 A3.2 3.2 0 1 0 27.2 4.8 A3.2 3.2 0 1 0 20.8 4.8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.8 4.8 A3.2 3.2 0 1 0 27.2 4.8 A3.2 3.2 0 1 0 20.8 4.8 Z" fill="#FF5263"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M8 20 H40 C40 30 33 34 27 35 V40 H33 V44.4 H15 V40 H21 V35 C15 34 8 30 8 20 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8 20 H40 C40 30 33 34 27 35 V40 H33 V44.4 H15 V40 H21 V35 C15 34 8 30 8 20 Z" fill="#FF5C93"/>
    <path d="M15 26 L33 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cream">
    <path class="gap" d="M8.4 18 A7.6 7.6 0 1 0 23.6 18 A7.6 7.6 0 1 0 8.4 18 Z"/>
    <path d="M8.4 18 A7.6 7.6 0 1 0 23.6 18 A7.6 7.6 0 1 0 8.4 18 Z"/>
    <path class="gap" d="M24.4 18 A7.6 7.6 0 1 0 39.6 18 A7.6 7.6 0 1 0 24.4 18 Z"/>
    <path d="M24.4 18 A7.6 7.6 0 1 0 39.6 18 A7.6 7.6 0 1 0 24.4 18 Z"/>
    <path class="gap" d="M16.4 12 A7.6 7.6 0 1 0 31.6 12 A7.6 7.6 0 1 0 16.4 12 Z"/>
    <path d="M16.4 12 A7.6 7.6 0 1 0 31.6 12 A7.6 7.6 0 1 0 16.4 12 Z"/>
    </g>
    <g data-part="cherry">
    <path class="gap" d="M20.8 4.8 A3.2 3.2 0 1 0 27.2 4.8 A3.2 3.2 0 1 0 20.8 4.8 Z"/>
    <path d="M20.8 4.8 A3.2 3.2 0 1 0 27.2 4.8 A3.2 3.2 0 1 0 20.8 4.8 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M8 20 H40 C40 30 33 34 27 35 V40 H33 V44.4 H15 V40 H21 V35 C15 34 8 30 8 20 Z"/>
    <path d="M8 20 H40 C40 30 33 34 27 35 V40 H33 V44.4 H15 V40 H21 V35 C15 34 8 30 8 20 Z"/>
    <path class="ko" d="M15 26.12 Q15 27.62 16.5 27.62 L31.5 27.62 Q33 27.62 33 26.12 L33 25.88 Q33 24.38 31.5 24.38 L16.5 24.38 Q15 24.38 15 25.88 Z"/>
    </g>`,
  line: `
    <g data-part="cream">
    <path class="s ac" d="M8.4 18 A7.6 7.6 0 1 0 23.6 18 A7.6 7.6 0 1 0 8.4 18 Z"/>
    <path class="s ac" d="M24.4 18 A7.6 7.6 0 1 0 39.6 18 A7.6 7.6 0 1 0 24.4 18 Z"/>
    <path class="s ac" d="M16.4 12 A7.6 7.6 0 1 0 31.6 12 A7.6 7.6 0 1 0 16.4 12 Z"/>
    </g>
    <g data-part="cherry">
    <path class="s ac" d="M20.8 4.8 A3.2 3.2 0 1 0 27.2 4.8 A3.2 3.2 0 1 0 20.8 4.8 Z"/>
    </g>
    <g data-part="glass">
    <path class="s" d="M8 20 H40 C40 30 33 34 27 35 V40 H33 V44.4 H15 V40 H21 V35 C15 34 8 30 8 20 Z"/>
    <path d="M15 26 L33 26"/>
    </g>`,
  pen: { 4: [41, 7.4] },
  parts: { cream: null, cherry: null, glass: null },
  motion: [
    { verb: "slide", part: "cherry", by: [0, -3], hold: 50, sfx: "ice" },
    { verb: "press", part: "cream", depth: 1.4, sfx: "none" },
  ],
};
