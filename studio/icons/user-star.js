// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-star", label: "User star", group: "Users", story: "Head turns, star twirls", color: "#12B5CB", accent: "#FFC83D",
  body: "creature", size: 0.8,
  glass: { front: ["mark"], back: ["body", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z" fill="#12B5CB"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z" fill="#12B5CB"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M36.4 24.8 L39.46 30.99 L46.29 31.99 L41.35 36.81 L42.51 43.61 L36.4 40.4 L30.29 43.61 L31.45 36.81 L26.51 31.99 L33.34 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M36.4 24.8 L39.46 30.99 L46.29 31.99 L41.35 36.81 L42.51 43.61 L36.4 40.4 L30.29 43.61 L31.45 36.81 L26.51 31.99 L33.34 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    <path d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    <path d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M36.4 24.8 L39.46 30.99 L46.29 31.99 L41.35 36.81 L42.51 43.61 L36.4 40.4 L30.29 43.61 L31.45 36.81 L26.51 31.99 L33.34 30.99 Z"/>
    <path d="M36.4 24.8 L39.46 30.99 L46.29 31.99 L41.35 36.81 L42.51 43.61 L36.4 40.4 L30.29 43.61 L31.45 36.81 L26.51 31.99 L33.34 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M36.4 24.8 L39.46 30.99 L46.29 31.99 L41.35 36.81 L42.51 43.61 L36.4 40.4 L30.29 43.61 L31.45 36.81 L26.51 31.99 L33.34 30.99 Z"/>
    </g>`,
  pen: { 0: [30.2, 6.3], 1: [29, 5.6] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "spin", part: "mark", pivot: [36.4, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
