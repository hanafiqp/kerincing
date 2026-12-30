// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clarinet", label: "Clarinet", group: "Music", story: "Runs up the scale", color: "#5B6BB5", accent: "#FFBE2E",
  body: "wood", size: 0.6,
  glass: { front: ["tube"], back: ["ends"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ends">
    <path class="sh" d="M37.86 6.75 L41.25 10.14 L36.45 16.65 L31.35 11.55 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M37.86 6.75 L41.25 10.14 L36.45 16.65 L31.35 11.55 Z" fill="#FFBE2E"/>
    <path class="sh" d="M11.27 31.07 L16.93 36.73 L13.68 44.79 L3.21 34.32 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11.27 31.07 L16.93 36.73 L13.68 44.79 L3.21 34.32 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M32.91 11.7 L36.3 15.09 A2 2 45 0 1 36.3 17.92 L17.21 37.01 A2 2 45 0 1 14.38 37.01 L10.99 33.62 A2 2 45 0 1 10.99 30.79 L30.08 11.7 A2 2 45 0 1 32.91 11.7 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M32.91 11.7 L36.3 15.09 A2 2 45 0 1 36.3 17.92 L17.21 37.01 A2 2 45 0 1 14.38 37.01 L10.99 33.62 A2 2 45 0 1 10.99 30.79 L30.08 11.7 A2 2 45 0 1 32.91 11.7 Z" fill="#5B6BB5"/>
    <circle cx="29.66" cy="18.34" r="2" fill="#fff"/>
    <circle cx="24.71" cy="23.29" r="2" fill="#fff"/>
    <circle cx="19.76" cy="28.24" r="2" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ends">
    <path class="gap" d="M37.86 6.75 L41.25 10.14 L36.45 16.65 L31.35 11.55 Z"/>
    <path d="M37.86 6.75 L41.25 10.14 L36.45 16.65 L31.35 11.55 Z"/>
    <path class="gap" d="M11.27 31.07 L16.93 36.73 L13.68 44.79 L3.21 34.32 Z"/>
    <path d="M11.27 31.07 L16.93 36.73 L13.68 44.79 L3.21 34.32 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M32.91 11.7 L36.3 15.09 A2 2 45 0 1 36.3 17.92 L17.21 37.01 A2 2 45 0 1 14.38 37.01 L10.99 33.62 A2 2 45 0 1 10.99 30.79 L30.08 11.7 A2 2 45 0 1 32.91 11.7 Z"/>
    <path d="M32.91 11.7 L36.3 15.09 A2 2 45 0 1 36.3 17.92 L17.21 37.01 A2 2 45 0 1 14.38 37.01 L10.99 33.62 A2 2 45 0 1 10.99 30.79 L30.08 11.7 A2 2 45 0 1 32.91 11.7 Z"/>
    <circle class="ko" cx="29.66" cy="18.34" r="2"/>
    <circle class="ko" cx="24.71" cy="23.29" r="2"/>
    <circle class="ko" cx="19.76" cy="28.24" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ends">
    <path class="s ac" d="M37.86 6.75 L41.25 10.14 L36.45 16.65 L31.35 11.55 Z"/>
    <path class="s ac" d="M11.27 31.07 L16.93 36.73 L13.68 44.79 L3.21 34.32 Z"/>
    </g>
    <g data-part="tube">
    <path class="s" d="M32.91 11.7 L36.3 15.09 A2 2 45 0 1 36.3 17.92 L17.21 37.01 A2 2 45 0 1 14.38 37.01 L10.99 33.62 A2 2 45 0 1 10.99 30.79 L30.08 11.7 A2 2 45 0 1 32.91 11.7 Z"/>
    <circle class="dot" cx="29.66" cy="18.34" r="1.7"/>
    <circle class="dot" cx="24.71" cy="23.29" r="1.7"/>
    <circle class="dot" cx="19.76" cy="28.24" r="1.7"/>
    </g>
    </g>`,
  pen: { 1: [18.8, 6.2] },
  parts: { all: null, ends: "all", tube: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 8, cycles: 2, tone: "none", sfx: "reed" },
  ],
};
