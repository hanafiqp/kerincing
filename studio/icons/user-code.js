// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-code", label: "User code", group: "User roles", story: "Head turns, brackets type", color: "#12B5CB", accent: "#B98CFF",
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
    <path class="sh" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z" fill="#B98CFF"/>
    <path d="M33.46 30.69 A1.45 1.45 0 0 1 35.54 32.71 L32.74 35.61 A1.45 1.45 0 0 1 30.66 33.59 Z" fill="#fff"/>
    <path d="M30.66 35.61 A1.45 1.45 0 0 1 32.74 33.59 L35.54 36.49 A1.45 1.45 0 0 1 33.46 38.51 Z" fill="#fff"/>
    <path d="M37.26 32.71 A1.45 1.45 0 0 1 39.34 30.69 L42.14 33.59 A1.45 1.45 0 0 1 40.06 35.61 Z" fill="#fff"/>
    <path d="M40.06 33.59 A1.45 1.45 0 0 1 42.14 35.61 L39.34 38.51 A1.45 1.45 0 0 1 37.26 36.49 Z" fill="#fff"/>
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
    <path class="gap" d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path d="M27.7 34.6 A8.7 8.7 0 1 0 45.1 34.6 A8.7 8.7 0 1 0 27.7 34.6 Z"/>
    <path class="ko" d="M33.46 30.69 A1.45 1.45 0 0 1 35.54 32.71 L32.74 35.61 A1.45 1.45 0 0 1 30.66 33.59 Z"/>
    <path class="ko" d="M30.66 35.61 A1.45 1.45 0 0 1 32.74 33.59 L35.54 36.49 A1.45 1.45 0 0 1 33.46 38.51 Z"/>
    <path class="ko" d="M37.26 32.71 A1.45 1.45 0 0 1 39.34 30.69 L42.14 33.59 A1.45 1.45 0 0 1 40.06 35.61 Z"/>
    <path class="ko" d="M40.06 33.59 A1.45 1.45 0 0 1 42.14 35.61 L39.34 38.51 A1.45 1.45 0 0 1 37.26 36.49 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.4" cy="34.6" r="8.7"/>
    <path d="M34.5 31.7 L31.7 34.6 L34.5 37.5 M38.3 31.7 L41.1 34.6 L38.3 37.5"/>
    </g>`,
  pen: { 0: [26.6, 6.3], 2: [46.4, 6.2] },
  parts: { body: null, head: null, mark: null },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
