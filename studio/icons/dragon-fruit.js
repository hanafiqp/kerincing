// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dragon-fruit", label: "Dragon fruit", group: "Fruits & vegetables", story: "Shows its spots", color: "#FF5C93", accent: "#2FC274",
  body: "food", size: 0.4,
  glass: { front: ["fruit"], back: ["leaves"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="leaves">
    <path class="sh" d="M13 13 L5 7 L8 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M13 13 L5 7 L8 19 Z" fill="#2FC274"/>
    <path class="sh" d="M35 13 L43 7 L40 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M35 13 L43 7 L40 19 Z" fill="#2FC274"/>
    <path class="sh" d="M8 27 L2.6 33 L11 35.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 27 L2.6 33 L11 35.4 Z" fill="#2FC274"/>
    <path class="sh" d="M40 27 L45.4 33 L37 35.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M40 27 L45.4 33 L37 35.4 Z" fill="#2FC274"/>
    <path class="sh" d="M19 9 L24 2 L29 9 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M19 9 L24 2 L29 9 Z" fill="#2FC274"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M6.6 26 A17.4 17.4 0 1 0 41.4 26 A17.4 17.4 0 1 0 6.6 26 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M6.6 26 A17.4 17.4 0 1 0 41.4 26 A17.4 17.4 0 1 0 6.6 26 Z" fill="#FF5C93"/>
    <path d="M12.6 26 A11.4 11.4 0 1 0 35.4 26 A11.4 11.4 0 1 0 12.6 26 Z" fill="#ffdbe7"/>
    <circle cx="20" cy="22" r="1.5" fill="#4A3A4A"/>
    <circle cx="27.6" cy="21" r="1.5" fill="#4A3A4A"/>
    <circle cx="24" cy="27" r="1.5" fill="#4A3A4A"/>
    <circle cx="18.6" cy="29.4" r="1.5" fill="#4A3A4A"/>
    <circle cx="29.6" cy="29.4" r="1.5" fill="#4A3A4A"/>
    <circle cx="24.4" cy="33" r="1.5" fill="#4A3A4A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="leaves">
    <path class="gap" d="M13 13 L5 7 L8 19 Z"/>
    <path d="M13 13 L5 7 L8 19 Z"/>
    <path class="gap" d="M35 13 L43 7 L40 19 Z"/>
    <path d="M35 13 L43 7 L40 19 Z"/>
    <path class="gap" d="M8 27 L2.6 33 L11 35.4 Z"/>
    <path d="M8 27 L2.6 33 L11 35.4 Z"/>
    <path class="gap" d="M40 27 L45.4 33 L37 35.4 Z"/>
    <path d="M40 27 L45.4 33 L37 35.4 Z"/>
    <path class="gap" d="M19 9 L24 2 L29 9 Z"/>
    <path d="M19 9 L24 2 L29 9 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M6.6 26 A17.4 17.4 0 1 0 41.4 26 A17.4 17.4 0 1 0 6.6 26 Z"/>
    <path d="M6.6 26 A17.4 17.4 0 1 0 41.4 26 A17.4 17.4 0 1 0 6.6 26 Z"/>
    <path class="ko" d="M12.6 26 A11.4 11.4 0 1 0 35.4 26 A11.4 11.4 0 1 0 12.6 26 Z"/>
    <circle class="ko" cx="20" cy="22" r="1.5"/>
    <circle class="ko" cx="27.6" cy="21" r="1.5"/>
    <circle class="ko" cx="24" cy="27" r="1.5"/>
    <circle class="ko" cx="18.6" cy="29.4" r="1.5"/>
    <circle class="ko" cx="29.6" cy="29.4" r="1.5"/>
    <circle class="ko" cx="24.4" cy="33" r="1.5"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="leaves">
    <path class="s ac" d="M13 13 L5 7 L8 19 Z"/>
    <path class="s ac" d="M35 13 L43 7 L40 19 Z"/>
    <path class="s ac" d="M8 27 L2.6 33 L11 35.4 Z"/>
    <path class="s ac" d="M40 27 L45.4 33 L37 35.4 Z"/>
    <path class="s ac" d="M19 9 L24 2 L29 9 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M6.6 26 A17.4 17.4 0 1 0 41.4 26 A17.4 17.4 0 1 0 6.6 26 Z"/>
    <path class="s lt" d="M12.6 26 A11.4 11.4 0 1 0 35.4 26 A11.4 11.4 0 1 0 12.6 26 Z"/>
    <circle class="dot" cx="20" cy="22" r="1.3"/>
    <circle class="dot" cx="27.6" cy="21" r="1.3"/>
    <circle class="dot" cx="24" cy="27" r="1.3"/>
    <circle class="dot" cx="18.6" cy="29.4" r="1.3"/>
    <circle class="dot" cx="29.6" cy="29.4" r="1.3"/>
    <circle class="dot" cx="24.4" cy="33" r="1.3"/>
    </g>
    </g>`,
  pen: { 5: [29.6, 7.4], 6: [39.2, 6.2] },
  parts: { all: null, leaves: "all", fruit: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.08, sfx: "rustle" },
  ],
};
