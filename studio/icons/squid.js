// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "squid", label: "Squid", group: "Sea animals", story: "Squirts ink", color: "#FF5C93", accent: "#8B5CF6",
  body: "creature", size: 1.4,
  glass: { front: ["body"], back: ["arms"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arms">
    <path class="sh" d="M13.72 29.67 A2.3 2.3 0 0 1 18.28 30.33 L16.28 43.93 A2.3 2.3 0 0 1 11.72 43.27 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M13.72 29.67 A2.3 2.3 0 0 1 18.28 30.33 L16.28 43.93 A2.3 2.3 0 0 1 11.72 43.27 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19.1 29.93 A2.3 2.3 0 0 1 23.7 30.07 L23.3 44.07 A2.3 2.3 0 0 1 18.7 43.93 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19.1 29.93 A2.3 2.3 0 0 1 23.7 30.07 L23.3 44.07 A2.3 2.3 0 0 1 18.7 43.93 Z" fill="#8B5CF6"/>
    <path class="sh" d="M24.3 30.07 A2.3 2.3 0 0 1 28.9 29.93 L29.3 43.93 A2.3 2.3 0 0 1 24.7 44.07 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24.3 30.07 A2.3 2.3 0 0 1 28.9 29.93 L29.3 43.93 A2.3 2.3 0 0 1 24.7 44.07 Z" fill="#8B5CF6"/>
    <path class="sh" d="M29.72 30.33 A2.3 2.3 0 0 1 34.28 29.67 L36.28 43.27 A2.3 2.3 0 0 1 31.72 43.93 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M29.72 30.33 A2.3 2.3 0 0 1 34.28 29.67 L36.28 43.27 A2.3 2.3 0 0 1 31.72 43.93 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M24 2.6 L38.6 16 L34.6 18.4 V31 A3 3 0 0 1 31.6 34 H16.4 A3 3 0 0 1 13.4 31 V18.4 L9.4 16 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 2.6 L38.6 16 L34.6 18.4 V31 A3 3 0 0 1 31.6 34 H16.4 A3 3 0 0 1 13.4 31 V18.4 L9.4 16 Z" fill="#FF5C93"/>
    <circle cx="19" cy="26" r="2.2" fill="#c14979"/>
    <circle cx="29" cy="26" r="2.2" fill="#c14979"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arms">
    <path class="gap" d="M13.72 29.67 A2.3 2.3 0 0 1 18.28 30.33 L16.28 43.93 A2.3 2.3 0 0 1 11.72 43.27 Z"/>
    <path d="M13.72 29.67 A2.3 2.3 0 0 1 18.28 30.33 L16.28 43.93 A2.3 2.3 0 0 1 11.72 43.27 Z"/>
    <path class="gap" d="M19.1 29.93 A2.3 2.3 0 0 1 23.7 30.07 L23.3 44.07 A2.3 2.3 0 0 1 18.7 43.93 Z"/>
    <path d="M19.1 29.93 A2.3 2.3 0 0 1 23.7 30.07 L23.3 44.07 A2.3 2.3 0 0 1 18.7 43.93 Z"/>
    <path class="gap" d="M24.3 30.07 A2.3 2.3 0 0 1 28.9 29.93 L29.3 43.93 A2.3 2.3 0 0 1 24.7 44.07 Z"/>
    <path d="M24.3 30.07 A2.3 2.3 0 0 1 28.9 29.93 L29.3 43.93 A2.3 2.3 0 0 1 24.7 44.07 Z"/>
    <path class="gap" d="M29.72 30.33 A2.3 2.3 0 0 1 34.28 29.67 L36.28 43.27 A2.3 2.3 0 0 1 31.72 43.93 Z"/>
    <path d="M29.72 30.33 A2.3 2.3 0 0 1 34.28 29.67 L36.28 43.27 A2.3 2.3 0 0 1 31.72 43.93 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M24 2.6 L38.6 16 L34.6 18.4 V31 A3 3 0 0 1 31.6 34 H16.4 A3 3 0 0 1 13.4 31 V18.4 L9.4 16 Z"/>
    <path d="M24 2.6 L38.6 16 L34.6 18.4 V31 A3 3 0 0 1 31.6 34 H16.4 A3 3 0 0 1 13.4 31 V18.4 L9.4 16 Z"/>
    <circle class="ko" cx="19" cy="26" r="2.2"/>
    <circle class="ko" cx="29" cy="26" r="2.2"/>
    </g>`,
  line: `
    <g data-part="arms">
    <path class="s ac" d="M13.72 29.67 A2.3 2.3 0 0 1 18.28 30.33 L16.28 43.93 A2.3 2.3 0 0 1 11.72 43.27 Z"/>
    <path class="s ac" d="M19.1 29.93 A2.3 2.3 0 0 1 23.7 30.07 L23.3 44.07 A2.3 2.3 0 0 1 18.7 43.93 Z"/>
    <path class="s ac" d="M24.3 30.07 A2.3 2.3 0 0 1 28.9 29.93 L29.3 43.93 A2.3 2.3 0 0 1 24.7 44.07 Z"/>
    <path class="s ac" d="M29.72 30.33 A2.3 2.3 0 0 1 34.28 29.67 L36.28 43.27 A2.3 2.3 0 0 1 31.72 43.93 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M24 2.6 L38.6 16 L34.6 18.4 V31 A3 3 0 0 1 31.6 34 H16.4 A3 3 0 0 1 13.4 31 V18.4 L9.4 16 Z"/>
    <circle class="dot" cx="19" cy="26" r="1.87"/>
    <circle class="dot" cx="29" cy="26" r="1.87"/>
    </g>`,
  pen: { 0: "M16.12 29.21 L13.88 44.39", 1: "M21.42 29.2 L20.98 44.8", 2: "M26.58 29.2 L27.02 44.8", 3: "M31.88 29.21 L34.12 44.39", 4: [9.2, 6.9] },
  parts: { arms: null, body: null },
  motion: [
    { verb: "slide", part: "body", by: [0, -4], hold: 50, sfx: "water" },
    { verb: "slide", part: "arms", by: [0, -2.4], hold: 50, sfx: "none", delay: 60 },
  ],
};
