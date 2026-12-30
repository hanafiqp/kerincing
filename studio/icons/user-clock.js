// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-clock", label: "User clock", group: "Users", story: "Head turns, hands tick", color: "#12B5CB", accent: "#B98CFF",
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
    <path class="sh" d="M27.4 34.6 A9 9 0 1 0 45.4 34.6 A9 9 0 1 0 27.4 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.4 34.6 A9 9 0 1 0 45.4 34.6 A9 9 0 1 0 27.4 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.5 34.6 A1.1 1.1 0 0 1 35.3 34.6 L35.3 29.92 A1.1 1.1 0 0 1 37.5 29.92 Z" fill="#fff"/>
    <path d="M35.89 35.57 A1.1 1.1 0 0 1 36.91 33.63 L40.33 35.43 A1.1 1.1 0 0 1 39.31 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M27.4 34.6 A9 9 0 1 0 45.4 34.6 A9 9 0 1 0 27.4 34.6 Z"/>
    <path d="M27.4 34.6 A9 9 0 1 0 45.4 34.6 A9 9 0 1 0 27.4 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.7 34.6 A1.3 1.3 0 0 1 35.1 34.6 L35.1 29.92 A1.3 1.3 0 0 1 37.7 29.92 Z"/>
    <path class="ko" d="M35.79 35.75 A1.3 1.3 0 0 1 37.01 33.45 L40.43 35.25 A1.3 1.3 0 0 1 39.21 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 43 A2.5 2.5 0 0 1 4.5 40.5 V38.4 A11.6 11.6 0 0 1 16.1 26.8 H25.9 A11.6 11.6 0 0 1 37.5 38.4 V40.5 A2.5 2.5 0 0 1 35 43 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M12.4 14 A8.6 8.6 0 1 0 29.6 14 A8.6 8.6 0 1 0 12.4 14 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.4" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M36.4 29.92 V34.6 L39.82 36.4"/>
    </g>
    </g>`,
  pen: { 0: [26, 6.3], 2: [48.2, 6.2] },
  parts: { body: null, head: null, mark: null, hands: "mark" },
  motion: [
    { verb: "ring", part: "head", pivot: [21, 24], amp: 9, cycles: 1, tone: "none", sfx: "rustle" },
    { verb: "spin", part: "hands", pivot: [36.4, 34.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
