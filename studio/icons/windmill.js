// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "windmill", label: "Windmill", group: "Buildings", story: "Sails turn in the wind", color: "#FF5263", accent: "#FFBE2E",
  body: "stone", size: 5,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M18 22 H30 L35 44 H13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18 22 H30 L35 44 H13 Z" fill="#FF5263"/>
    <path d="M20.4 44 V37.6 A3.6 3.6 0 0 1 27.6 37.6 V44 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M24 18 L12 4.4 L6.4 10 L20 21.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 18 L12 4.4 L6.4 10 L20 21.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M24 18 L37.6 6.4 L43 12 L29.6 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 18 L37.6 6.4 L43 12 L29.6 24 Z" fill="#FFBE2E"/>
    <path class="sh" d="M24 18 L36 31.6 L41.6 26 L28 14.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 18 L36 31.6 L41.6 26 L28 14.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M24 18 L10.4 29.6 L5 24 L18.4 12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 18 L10.4 29.6 L5 24 L18.4 12 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M18 22 H30 L35 44 H13 Z"/>
    <path d="M18 22 H30 L35 44 H13 Z"/>
    <path class="ko" d="M20.4 44 V37.6 A3.6 3.6 0 0 1 27.6 37.6 V44 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M24 18 L12 4.4 L6.4 10 L20 21.4 Z"/>
    <path d="M24 18 L12 4.4 L6.4 10 L20 21.4 Z"/>
    <path class="gap" d="M24 18 L37.6 6.4 L43 12 L29.6 24 Z"/>
    <path d="M24 18 L37.6 6.4 L43 12 L29.6 24 Z"/>
    <path class="gap" d="M24 18 L36 31.6 L41.6 26 L28 14.6 Z"/>
    <path d="M24 18 L36 31.6 L41.6 26 L28 14.6 Z"/>
    <path class="gap" d="M24 18 L10.4 29.6 L5 24 L18.4 12 Z"/>
    <path d="M24 18 L10.4 29.6 L5 24 L18.4 12 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M18 22 H30 L35 44 H13 Z"/>
    <path class="s lt" d="M20.4 44 V37.6 A3.6 3.6 0 0 1 27.6 37.6 V44 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M24 18 L12 4.4 L6.4 10 L20 21.4 Z"/>
    <path class="s ac" d="M24 18 L37.6 6.4 L43 12 L29.6 24 Z"/>
    <path class="s ac" d="M24 18 L36 31.6 L41.6 26 L28 14.6 Z"/>
    <path class="s ac" d="M24 18 L10.4 29.6 L5 24 L18.4 12 Z"/>
    </g>`,
  pen: { 0: [20.6, 6.2], 2: "M21.25 18.96 L10.08 8.08", 3: [27.8, 6.2], 4: "M26.75 17.04 L37.92 27.92" },
  parts: { body: null, top: null },
  motion: [
    { verb: "spin", part: "top", pivot: [24, 18], turns: 1, duration: 1200, sfx: "wind" },
  ],
};
