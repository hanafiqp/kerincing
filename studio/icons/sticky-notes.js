// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sticky-notes", label: "Sticky notes", group: "School & office", story: "Peels one off", color: "#FFBE2E", accent: "#FF5C93",
  body: "paper", size: 0.1,
  glass: { front: ["note"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M16.05 4.53 L41.85 7.7 A3 3 7 0 1 44.47 11.05 L41.3 36.85 A3 3 7 0 1 37.95 39.47 L12.15 36.3 A3 3 7 0 1 9.53 32.95 L12.7 7.15 A3 3 7 0 1 16.05 4.53 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M16.05 4.53 L41.85 7.7 A3 3 7 0 1 44.47 11.05 L41.3 36.85 A3 3 7 0 1 37.95 39.47 L12.15 36.3 A3 3 7 0 1 9.53 32.95 L12.7 7.15 A3 3 7 0 1 16.05 4.53 Z" fill="#FF5C93"/>
    </g>
    <g data-part="note">
    <path class="sh" d="M6 11 A3 3 0 0 1 9 8 H35 A3 3 0 0 1 38 11 V31 L26 43 H9 A3 3 0 0 1 6 40 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6 11 A3 3 0 0 1 9 8 H35 A3 3 0 0 1 38 11 V31 L26 43 H9 A3 3 0 0 1 6 40 Z" fill="#FFBE2E"/>
    <path d="M13 18 L31 18 M13 26 L24 26" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M16.05 4.53 L41.85 7.7 A3 3 7 0 1 44.47 11.05 L41.3 36.85 A3 3 7 0 1 37.95 39.47 L12.15 36.3 A3 3 7 0 1 9.53 32.95 L12.7 7.15 A3 3 7 0 1 16.05 4.53 Z"/>
    <path d="M16.05 4.53 L41.85 7.7 A3 3 7 0 1 44.47 11.05 L41.3 36.85 A3 3 7 0 1 37.95 39.47 L12.15 36.3 A3 3 7 0 1 9.53 32.95 L12.7 7.15 A3 3 7 0 1 16.05 4.53 Z"/>
    </g>
    <g data-part="note">
    <path class="gap" d="M6 11 A3 3 0 0 1 9 8 H35 A3 3 0 0 1 38 11 V31 L26 43 H9 A3 3 0 0 1 6 40 Z"/>
    <path d="M6 11 A3 3 0 0 1 9 8 H35 A3 3 0 0 1 38 11 V31 L26 43 H9 A3 3 0 0 1 6 40 Z"/>
    <path class="ko" d="M13 18.1 Q13 19.4 14.3 19.4 L29.7 19.4 Q31 19.4 31 18.1 L31 17.9 Q31 16.6 29.7 16.6 L14.3 16.6 Q13 16.6 13 17.9 Z"/>
    <path class="ko" d="M13 26.1 Q13 27.4 14.3 27.4 L22.7 27.4 Q24 27.4 24 26.1 L24 25.9 Q24 24.6 22.7 24.6 L14.3 24.6 Q13 24.6 13 25.9 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M16.05 4.53 L41.85 7.7 A3 3 7 0 1 44.47 11.05 L41.3 36.85 A3 3 7 0 1 37.95 39.47 L12.15 36.3 A3 3 7 0 1 9.53 32.95 L12.7 7.15 A3 3 7 0 1 16.05 4.53 Z"/>
    </g>
    <g data-part="note">
    <path class="s" d="M6 11 A3 3 0 0 1 9 8 H35 A3 3 0 0 1 38 11 V31 L26 43 H9 A3 3 0 0 1 6 40 Z"/>
    <path d="M13 18 L31 18 M13 26 L24 26"/>
    </g>`,
  pen: { 0: [32.6, 7.4] },
  parts: { back: null, note: null },
  motion: [
    { verb: "ring", part: "note", pivot: [8, 8], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
