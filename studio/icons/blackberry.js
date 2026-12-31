// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "blackberry", label: "Blackberry", group: "Snacks & sweets", story: "Stains your fingers", color: "#8B5CF6", accent: "#2FC274",
  body: "plant", size: 0.1,
  glass: { front: ["berry"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="leaf">
    <path class="sh" d="M24 13 C18 13 13 9 12 4 C18 3 23 6 24 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 13 C18 13 13 9 12 4 C18 3 23 6 24 13 Z" fill="#2FC274"/>
    <path class="sh" d="M24 13 C30 13 35 9 36 4 C30 3 25 6 24 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 13 C30 13 35 9 36 4 C30 3 25 6 24 13 Z" fill="#2FC274"/>
    </g>
    <g data-part="berry">
    <path class="sh" d="M11 18 A5 5 0 1 0 21 18 A5 5 0 1 0 11 18 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M11 18 A5 5 0 1 0 21 18 A5 5 0 1 0 11 18 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19 17 A5 5 0 1 0 29 17 A5 5 0 1 0 19 17 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19 17 A5 5 0 1 0 29 17 A5 5 0 1 0 19 17 Z" fill="#8B5CF6"/>
    <path class="sh" d="M27 18 A5 5 0 1 0 37 18 A5 5 0 1 0 27 18 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M27 18 A5 5 0 1 0 37 18 A5 5 0 1 0 27 18 Z" fill="#8B5CF6"/>
    <path class="sh" d="M8 26 A5 5 0 1 0 18 26 A5 5 0 1 0 8 26 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8 26 A5 5 0 1 0 18 26 A5 5 0 1 0 8 26 Z" fill="#8B5CF6"/>
    <path class="sh" d="M15.6 26 A5 5 0 1 0 25.6 26 A5 5 0 1 0 15.6 26 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M15.6 26 A5 5 0 1 0 25.6 26 A5 5 0 1 0 15.6 26 Z" fill="#8B5CF6"/>
    <path class="sh" d="M23 26 A5 5 0 1 0 33 26 A5 5 0 1 0 23 26 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M23 26 A5 5 0 1 0 33 26 A5 5 0 1 0 23 26 Z" fill="#8B5CF6"/>
    <path class="sh" d="M30 26 A5 5 0 1 0 40 26 A5 5 0 1 0 30 26 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M30 26 A5 5 0 1 0 40 26 A5 5 0 1 0 30 26 Z" fill="#8B5CF6"/>
    <path class="sh" d="M12 34 A5 5 0 1 0 22 34 A5 5 0 1 0 12 34 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M12 34 A5 5 0 1 0 22 34 A5 5 0 1 0 12 34 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19 34.6 A5 5 0 1 0 29 34.6 A5 5 0 1 0 19 34.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19 34.6 A5 5 0 1 0 29 34.6 A5 5 0 1 0 19 34.6 Z" fill="#8B5CF6"/>
    <path class="sh" d="M26 34 A5 5 0 1 0 36 34 A5 5 0 1 0 26 34 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M26 34 A5 5 0 1 0 36 34 A5 5 0 1 0 26 34 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19 40.4 A5 5 0 1 0 29 40.4 A5 5 0 1 0 19 40.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19 40.4 A5 5 0 1 0 29 40.4 A5 5 0 1 0 19 40.4 Z" fill="#8B5CF6"/>
    <circle cx="16" cy="18" r="1.4" fill="#fff"/>
    <circle cx="32" cy="18" r="1.4" fill="#fff"/>
    <circle cx="20.6" cy="26" r="1.4" fill="#fff"/>
    <circle cx="28" cy="26" r="1.4" fill="#fff"/>
    <circle cx="24" cy="34.6" r="1.4" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="gap" d="M24 13 C18 13 13 9 12 4 C18 3 23 6 24 13 Z"/>
    <path d="M24 13 C18 13 13 9 12 4 C18 3 23 6 24 13 Z"/>
    <path class="gap" d="M24 13 C30 13 35 9 36 4 C30 3 25 6 24 13 Z"/>
    <path d="M24 13 C30 13 35 9 36 4 C30 3 25 6 24 13 Z"/>
    </g>
    <g data-part="berry">
    <path class="gap" d="M11 18 A5 5 0 1 0 21 18 A5 5 0 1 0 11 18 Z"/>
    <path d="M11 18 A5 5 0 1 0 21 18 A5 5 0 1 0 11 18 Z"/>
    <path class="gap" d="M19 17 A5 5 0 1 0 29 17 A5 5 0 1 0 19 17 Z"/>
    <path d="M19 17 A5 5 0 1 0 29 17 A5 5 0 1 0 19 17 Z"/>
    <path class="gap" d="M27 18 A5 5 0 1 0 37 18 A5 5 0 1 0 27 18 Z"/>
    <path d="M27 18 A5 5 0 1 0 37 18 A5 5 0 1 0 27 18 Z"/>
    <path class="gap" d="M8 26 A5 5 0 1 0 18 26 A5 5 0 1 0 8 26 Z"/>
    <path d="M8 26 A5 5 0 1 0 18 26 A5 5 0 1 0 8 26 Z"/>
    <path class="gap" d="M15.6 26 A5 5 0 1 0 25.6 26 A5 5 0 1 0 15.6 26 Z"/>
    <path d="M15.6 26 A5 5 0 1 0 25.6 26 A5 5 0 1 0 15.6 26 Z"/>
    <path class="gap" d="M23 26 A5 5 0 1 0 33 26 A5 5 0 1 0 23 26 Z"/>
    <path d="M23 26 A5 5 0 1 0 33 26 A5 5 0 1 0 23 26 Z"/>
    <path class="gap" d="M30 26 A5 5 0 1 0 40 26 A5 5 0 1 0 30 26 Z"/>
    <path d="M30 26 A5 5 0 1 0 40 26 A5 5 0 1 0 30 26 Z"/>
    <path class="gap" d="M12 34 A5 5 0 1 0 22 34 A5 5 0 1 0 12 34 Z"/>
    <path d="M12 34 A5 5 0 1 0 22 34 A5 5 0 1 0 12 34 Z"/>
    <path class="gap" d="M19 34.6 A5 5 0 1 0 29 34.6 A5 5 0 1 0 19 34.6 Z"/>
    <path d="M19 34.6 A5 5 0 1 0 29 34.6 A5 5 0 1 0 19 34.6 Z"/>
    <path class="gap" d="M26 34 A5 5 0 1 0 36 34 A5 5 0 1 0 26 34 Z"/>
    <path d="M26 34 A5 5 0 1 0 36 34 A5 5 0 1 0 26 34 Z"/>
    <path class="gap" d="M19 40.4 A5 5 0 1 0 29 40.4 A5 5 0 1 0 19 40.4 Z"/>
    <path d="M19 40.4 A5 5 0 1 0 29 40.4 A5 5 0 1 0 19 40.4 Z"/>
    <circle class="ko" cx="16" cy="18" r="1.4"/>
    <circle class="ko" cx="32" cy="18" r="1.4"/>
    <circle class="ko" cx="20.6" cy="26" r="1.4"/>
    <circle class="ko" cx="28" cy="26" r="1.4"/>
    <circle class="ko" cx="24" cy="34.6" r="1.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="s ac" d="M24 13 C18 13 13 9 12 4 C18 3 23 6 24 13 Z"/>
    <path class="s ac" d="M24 13 C30 13 35 9 36 4 C30 3 25 6 24 13 Z"/>
    </g>
    <g data-part="berry">
    <path class="s" d="M11 18 A5 5 0 1 0 21 18 A5 5 0 1 0 11 18 Z"/>
    <path class="s" d="M19 17 A5 5 0 1 0 29 17 A5 5 0 1 0 19 17 Z"/>
    <path class="s" d="M27 18 A5 5 0 1 0 37 18 A5 5 0 1 0 27 18 Z"/>
    <path class="s" d="M8 26 A5 5 0 1 0 18 26 A5 5 0 1 0 8 26 Z"/>
    <path class="s" d="M15.6 26 A5 5 0 1 0 25.6 26 A5 5 0 1 0 15.6 26 Z"/>
    <path class="s" d="M23 26 A5 5 0 1 0 33 26 A5 5 0 1 0 23 26 Z"/>
    <path class="s" d="M30 26 A5 5 0 1 0 40 26 A5 5 0 1 0 30 26 Z"/>
    <path class="s" d="M12 34 A5 5 0 1 0 22 34 A5 5 0 1 0 12 34 Z"/>
    <path class="s" d="M19 34.6 A5 5 0 1 0 29 34.6 A5 5 0 1 0 19 34.6 Z"/>
    <path class="s" d="M26 34 A5 5 0 1 0 36 34 A5 5 0 1 0 26 34 Z"/>
    <path class="s" d="M19 40.4 A5 5 0 1 0 29 40.4 A5 5 0 1 0 19 40.4 Z"/>
    <circle class="dot" cx="16" cy="18" r="1.3"/>
    <circle class="dot" cx="32" cy="18" r="1.3"/>
    <circle class="dot" cx="20.6" cy="26" r="1.3"/>
    <circle class="dot" cx="28" cy="26" r="1.3"/>
    <circle class="dot" cx="24" cy="34.6" r="1.3"/>
    </g>
    </g>`,
  pen: { 0: "M13.14 4.64 L23.15 11.97", 1: "M34.86 4.64 L24.85 11.97" },
  parts: { all: null, leaf: "all", berry: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
