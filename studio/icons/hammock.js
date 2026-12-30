// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hammock", label: "Hammock", group: "Camping", story: "Sways between the trees", color: "#FF5C93", accent: "#8A5636",
  body: "cloth", size: 1.6,
  glass: { front: ["bed"], back: ["posts"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="posts">
    <path class="sh" d="M5 5 H6.6 A2 2 0 0 1 8.6 7 V42.4 A2 2 0 0 1 6.6 44.4 H5 A2 2 0 0 1 3 42.4 V7 A2 2 0 0 1 5 5 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M5 5 H6.6 A2 2 0 0 1 8.6 7 V42.4 A2 2 0 0 1 6.6 44.4 H5 A2 2 0 0 1 3 42.4 V7 A2 2 0 0 1 5 5 Z" fill="#8A5636"/>
    <path class="sh" d="M41.4 5 H43 A2 2 0 0 1 45 7 V42.4 A2 2 0 0 1 43 44.4 H41.4 A2 2 0 0 1 39.4 42.4 V7 A2 2 0 0 1 41.4 5 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M41.4 5 H43 A2 2 0 0 1 45 7 V42.4 A2 2 0 0 1 43 44.4 H41.4 A2 2 0 0 1 39.4 42.4 V7 A2 2 0 0 1 41.4 5 Z" fill="#8A5636"/>
    </g>
    <g data-part="bed">
    <path class="sh" d="M8 12 C14 24 34 24 40 12 L41 17 C39 31 33 36 24 36 C15 36 9 31 7 17 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8 12 C14 24 34 24 40 12 L41 17 C39 31 33 36 24 36 C15 36 9 31 7 17 Z" fill="#FF5C93"/>
    <path d="M17 23 L16 32 M24 24.4 L24 34 M31 23 L32 32" fill="none" stroke="#c14979" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="posts">
    <path class="gap" d="M5 5 H6.6 A2 2 0 0 1 8.6 7 V42.4 A2 2 0 0 1 6.6 44.4 H5 A2 2 0 0 1 3 42.4 V7 A2 2 0 0 1 5 5 Z"/>
    <path d="M5 5 H6.6 A2 2 0 0 1 8.6 7 V42.4 A2 2 0 0 1 6.6 44.4 H5 A2 2 0 0 1 3 42.4 V7 A2 2 0 0 1 5 5 Z"/>
    <path class="gap" d="M41.4 5 H43 A2 2 0 0 1 45 7 V42.4 A2 2 0 0 1 43 44.4 H41.4 A2 2 0 0 1 39.4 42.4 V7 A2 2 0 0 1 41.4 5 Z"/>
    <path d="M41.4 5 H43 A2 2 0 0 1 45 7 V42.4 A2 2 0 0 1 43 44.4 H41.4 A2 2 0 0 1 39.4 42.4 V7 A2 2 0 0 1 41.4 5 Z"/>
    </g>
    <g data-part="bed">
    <path class="gap" d="M8 12 C14 24 34 24 40 12 L41 17 C39 31 33 36 24 36 C15 36 9 31 7 17 Z"/>
    <path d="M8 12 C14 24 34 24 40 12 L41 17 C39 31 33 36 24 36 C15 36 9 31 7 17 Z"/>
    <path class="ko" d="M16.9 22.99 Q15.6 22.84 15.46 24.14 L14.75 30.55 Q14.6 31.84 15.9 31.99 L16.1 32.01 Q17.4 32.16 17.54 30.86 L18.25 24.45 Q18.4 23.16 17.1 23.01 Z"/>
    <path class="ko" d="M23.9 24.4 Q22.6 24.4 22.6 25.7 L22.6 32.7 Q22.6 34 23.9 34 L24.1 34 Q25.4 34 25.4 32.7 L25.4 25.7 Q25.4 24.4 24.1 24.4 Z"/>
    <path class="ko" d="M30.9 23.01 Q29.6 23.16 29.75 24.45 L30.46 30.86 Q30.6 32.16 31.9 32.01 L32.1 31.99 Q33.4 31.84 33.25 30.55 L32.54 24.14 Q32.4 22.84 31.1 22.99 Z"/>
    </g>`,
  line: `
    <g data-part="posts">
    <path class="s ac" d="M5 5 H6.6 A2 2 0 0 1 8.6 7 V42.4 A2 2 0 0 1 6.6 44.4 H5 A2 2 0 0 1 3 42.4 V7 A2 2 0 0 1 5 5 Z"/>
    <path class="s ac" d="M41.4 5 H43 A2 2 0 0 1 45 7 V42.4 A2 2 0 0 1 43 44.4 H41.4 A2 2 0 0 1 39.4 42.4 V7 A2 2 0 0 1 41.4 5 Z"/>
    </g>
    <g data-part="bed">
    <path class="s" d="M8 12 C14 24 34 24 40 12 L41 17 C39 31 33 36 24 36 C15 36 9 31 7 17 Z"/>
    <path d="M17 23 L16 32 M24 24.4 L24 34 M31 23 L32 32"/>
    </g>`,
  pen: { 0: "M5.8 6.3 L5.8 43.1", 1: "M42.2 6.3 L42.2 43.1", 2: [23, 7.3] },
  parts: { posts: null, bed: null },
  motion: [
    { verb: "ring", part: "bed", pivot: [24, 8], amp: 8, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
