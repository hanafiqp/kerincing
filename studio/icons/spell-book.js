// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spell-book", label: "Spell book", group: "Tales & fantasy", story: "Page nine turns people into frogs", color: "#8B5CF6", accent: "#FFBE2E",
  body: "leather", size: 0.8,
  glass: { front: ["book"], back: [], top: ["star", "clasp"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="book">
    <path class="sh" d="M11 3 H37 A5 5 0 0 1 42 8 V40 A5 5 0 0 1 37 45 H11 A5 5 0 0 1 6 40 V8 A5 5 0 0 1 11 3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M11 3 H37 A5 5 0 0 1 42 8 V40 A5 5 0 0 1 37 45 H11 A5 5 0 0 1 6 40 V8 A5 5 0 0 1 11 3 Z" fill="#8B5CF6"/>
    <path d="M13 4.4 L13 43.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="star">
    <path class="sh" d="M27 11.6 L29.76 17.2 L35.94 18.1 L31.47 22.45 L32.53 28.6 L27 25.7 L21.47 28.6 L22.53 22.45 L18.06 18.1 L24.24 17.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27 11.6 L29.76 17.2 L35.94 18.1 L31.47 22.45 L32.53 28.6 L27 25.7 L21.47 28.6 L22.53 22.45 L18.06 18.1 L24.24 17.2 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="clasp">
    <path class="sh" d="M38.4 30 H43.6 A2.4 2.4 0 0 1 46 32.4 V35.6 A2.4 2.4 0 0 1 43.6 38 H38.4 A2.4 2.4 0 0 1 36 35.6 V32.4 A2.4 2.4 0 0 1 38.4 30 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38.4 30 H43.6 A2.4 2.4 0 0 1 46 32.4 V35.6 A2.4 2.4 0 0 1 43.6 38 H38.4 A2.4 2.4 0 0 1 36 35.6 V32.4 A2.4 2.4 0 0 1 38.4 30 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="book">
    <path class="gap" d="M11 3 H37 A5 5 0 0 1 42 8 V40 A5 5 0 0 1 37 45 H11 A5 5 0 0 1 6 40 V8 A5 5 0 0 1 11 3 Z"/>
    <path d="M11 3 H37 A5 5 0 0 1 42 8 V40 A5 5 0 0 1 37 45 H11 A5 5 0 0 1 6 40 V8 A5 5 0 0 1 11 3 Z"/>
    <path class="ko" d="M12.89 4.4 Q11.49 4.4 11.49 5.8 L11.49 42.2 Q11.49 43.6 12.89 43.6 L13.11 43.6 Q14.51 43.6 14.51 42.2 L14.51 5.8 Q14.51 4.4 13.11 4.4 Z"/>
    </g>
    <g data-part="star">
    <path class="gap" d="M27 11.6 L29.76 17.2 L35.94 18.1 L31.47 22.45 L32.53 28.6 L27 25.7 L21.47 28.6 L22.53 22.45 L18.06 18.1 L24.24 17.2 Z"/>
    <path d="M27 11.6 L29.76 17.2 L35.94 18.1 L31.47 22.45 L32.53 28.6 L27 25.7 L21.47 28.6 L22.53 22.45 L18.06 18.1 L24.24 17.2 Z"/>
    </g>
    <g data-part="clasp">
    <path class="gap" d="M38.4 30 H43.6 A2.4 2.4 0 0 1 46 32.4 V35.6 A2.4 2.4 0 0 1 43.6 38 H38.4 A2.4 2.4 0 0 1 36 35.6 V32.4 A2.4 2.4 0 0 1 38.4 30 Z"/>
    <path d="M38.4 30 H43.6 A2.4 2.4 0 0 1 46 32.4 V35.6 A2.4 2.4 0 0 1 43.6 38 H38.4 A2.4 2.4 0 0 1 36 35.6 V32.4 A2.4 2.4 0 0 1 38.4 30 Z"/>
    </g>`,
  line: `
    <g data-part="book">
    <path class="s" d="M11 3 H37 A5 5 0 0 1 42 8 V40 A5 5 0 0 1 37 45 H11 A5 5 0 0 1 6 40 V8 A5 5 0 0 1 11 3 Z"/>
    <path d="M13 4.4 L13 43.6"/>
    </g>
    <g data-part="star">
    <path class="s ac" d="M27 11.6 L29.76 17.2 L35.94 18.1 L31.47 22.45 L32.53 28.6 L27 25.7 L21.47 28.6 L22.53 22.45 L18.06 18.1 L24.24 17.2 Z"/>
    </g>
    <g data-part="clasp">
    <path class="s ac" d="M38.4 30 H43.6 A2.4 2.4 0 0 1 46 32.4 V35.6 A2.4 2.4 0 0 1 43.6 38 H38.4 A2.4 2.4 0 0 1 36 35.6 V32.4 A2.4 2.4 0 0 1 38.4 30 Z"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { book: null, star: null, clasp: null },
  motion: [
    { verb: "pop", part: "star", scale: 1.16, sfx: "sparkle" },
  ],
};
