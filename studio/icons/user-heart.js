// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-heart", label: "User heart", group: "Users", story: "Head turns, heart beats", color: "#12B5CB", accent: "#FF5C93",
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
    <path class="sh" d="M36.4 42.8 C31.98 39.68 27.3 36.04 27.3 31.88 C27.3 26.42 34.06 25.38 36.4 30.32 C38.74 25.38 45.5 26.42 45.5 31.88 C45.5 36.04 40.82 39.68 36.4 42.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M36.4 42.8 C31.98 39.68 27.3 36.04 27.3 31.88 C27.3 26.42 34.06 25.38 36.4 30.32 C38.74 25.38 45.5 26.42 45.5 31.88 C45.5 36.04 40.82 39.68 36.4 42.8 Z" fill="#FF5C93"/>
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
    <path class="gap" d="M36.4 42.8 C31.98 39.68 27.3 36.04 27.3 31.88 C27.3 26.42 34.06 25.38 36.4 30.32 C38.74 25.38 45.5 26.42 45.5 31.88 C45.5 36.04 40.82 39.68 36.4 42.8 Z"/>
    <path d="M36.4 42.8 C31.98 39.68 27.3 36.04 27.3 31.88 C27.3 26.42 34.06 25.38 36.4 30.32 C38.74 25.38 45.5 26.42 45.5 31.88 C45.5 36.04 40.82 39.68 36.4 42.8 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M36.4 42.8 C31.98 39.68 27.3 36.04 27.3 31.88 C27.3 26.42 34.06 25.38 36.4 30.32 C38.74 25.38 45.5 26.42 45.5 31.88 C45.5 36.04 40.82 39.68 36.4 42.8 Z"/>
    </g>`,
  pen: { 0: [25.4, 6.3], 1: [29, 5.6] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
