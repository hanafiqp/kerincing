// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "greek-temple", label: "Greek temple", group: "More buildings", story: "Columns stand firm", color: "#A9B6CE", accent: "#4A90FF",
  body: "stone", size: 6,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M9.4 18 H13 A1.4 1.4 0 0 1 14.4 19.4 V35.6 A1.4 1.4 0 0 1 13 37 H9.4 A1.4 1.4 0 0 1 8 35.6 V19.4 A1.4 1.4 0 0 1 9.4 18 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M9.4 18 H13 A1.4 1.4 0 0 1 14.4 19.4 V35.6 A1.4 1.4 0 0 1 13 37 H9.4 A1.4 1.4 0 0 1 8 35.6 V19.4 A1.4 1.4 0 0 1 9.4 18 Z" fill="#A9B6CE"/>
    <path class="sh" d="M22.2 18 H25.8 A1.4 1.4 0 0 1 27.2 19.4 V35.6 A1.4 1.4 0 0 1 25.8 37 H22.2 A1.4 1.4 0 0 1 20.8 35.6 V19.4 A1.4 1.4 0 0 1 22.2 18 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M22.2 18 H25.8 A1.4 1.4 0 0 1 27.2 19.4 V35.6 A1.4 1.4 0 0 1 25.8 37 H22.2 A1.4 1.4 0 0 1 20.8 35.6 V19.4 A1.4 1.4 0 0 1 22.2 18 Z" fill="#A9B6CE"/>
    <path class="sh" d="M35 18 H38.6 A1.4 1.4 0 0 1 40 19.4 V35.6 A1.4 1.4 0 0 1 38.6 37 H35 A1.4 1.4 0 0 1 33.6 35.6 V19.4 A1.4 1.4 0 0 1 35 18 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M35 18 H38.6 A1.4 1.4 0 0 1 40 19.4 V35.6 A1.4 1.4 0 0 1 38.6 37 H35 A1.4 1.4 0 0 1 33.6 35.6 V19.4 A1.4 1.4 0 0 1 35 18 Z" fill="#A9B6CE"/>
    <path class="sh" d="M5.6 37.4 H42.4 A2 2 0 0 1 44.4 39.4 V42.4 A2 2 0 0 1 42.4 44.4 H5.6 A2 2 0 0 1 3.6 42.4 V39.4 A2 2 0 0 1 5.6 37.4 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M5.6 37.4 H42.4 A2 2 0 0 1 44.4 39.4 V42.4 A2 2 0 0 1 42.4 44.4 H5.6 A2 2 0 0 1 3.6 42.4 V39.4 A2 2 0 0 1 5.6 37.4 Z" fill="#A9B6CE"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M22.6 3.6 A3 3 0 0 1 25.4 3.6 L43.4 13 A2 2 0 0 1 42.4 17 H5.6 A2 2 0 0 1 4.6 13 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M22.6 3.6 A3 3 0 0 1 25.4 3.6 L43.4 13 A2 2 0 0 1 42.4 17 H5.6 A2 2 0 0 1 4.6 13 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M9.4 18 H13 A1.4 1.4 0 0 1 14.4 19.4 V35.6 A1.4 1.4 0 0 1 13 37 H9.4 A1.4 1.4 0 0 1 8 35.6 V19.4 A1.4 1.4 0 0 1 9.4 18 Z"/>
    <path d="M9.4 18 H13 A1.4 1.4 0 0 1 14.4 19.4 V35.6 A1.4 1.4 0 0 1 13 37 H9.4 A1.4 1.4 0 0 1 8 35.6 V19.4 A1.4 1.4 0 0 1 9.4 18 Z"/>
    <path class="gap" d="M22.2 18 H25.8 A1.4 1.4 0 0 1 27.2 19.4 V35.6 A1.4 1.4 0 0 1 25.8 37 H22.2 A1.4 1.4 0 0 1 20.8 35.6 V19.4 A1.4 1.4 0 0 1 22.2 18 Z"/>
    <path d="M22.2 18 H25.8 A1.4 1.4 0 0 1 27.2 19.4 V35.6 A1.4 1.4 0 0 1 25.8 37 H22.2 A1.4 1.4 0 0 1 20.8 35.6 V19.4 A1.4 1.4 0 0 1 22.2 18 Z"/>
    <path class="gap" d="M35 18 H38.6 A1.4 1.4 0 0 1 40 19.4 V35.6 A1.4 1.4 0 0 1 38.6 37 H35 A1.4 1.4 0 0 1 33.6 35.6 V19.4 A1.4 1.4 0 0 1 35 18 Z"/>
    <path d="M35 18 H38.6 A1.4 1.4 0 0 1 40 19.4 V35.6 A1.4 1.4 0 0 1 38.6 37 H35 A1.4 1.4 0 0 1 33.6 35.6 V19.4 A1.4 1.4 0 0 1 35 18 Z"/>
    <path class="gap" d="M5.6 37.4 H42.4 A2 2 0 0 1 44.4 39.4 V42.4 A2 2 0 0 1 42.4 44.4 H5.6 A2 2 0 0 1 3.6 42.4 V39.4 A2 2 0 0 1 5.6 37.4 Z"/>
    <path d="M5.6 37.4 H42.4 A2 2 0 0 1 44.4 39.4 V42.4 A2 2 0 0 1 42.4 44.4 H5.6 A2 2 0 0 1 3.6 42.4 V39.4 A2 2 0 0 1 5.6 37.4 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M22.6 3.6 A3 3 0 0 1 25.4 3.6 L43.4 13 A2 2 0 0 1 42.4 17 H5.6 A2 2 0 0 1 4.6 13 Z"/>
    <path d="M22.6 3.6 A3 3 0 0 1 25.4 3.6 L43.4 13 A2 2 0 0 1 42.4 17 H5.6 A2 2 0 0 1 4.6 13 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M9.4 18 H13 A1.4 1.4 0 0 1 14.4 19.4 V35.6 A1.4 1.4 0 0 1 13 37 H9.4 A1.4 1.4 0 0 1 8 35.6 V19.4 A1.4 1.4 0 0 1 9.4 18 Z"/>
    <path class="s" d="M22.2 18 H25.8 A1.4 1.4 0 0 1 27.2 19.4 V35.6 A1.4 1.4 0 0 1 25.8 37 H22.2 A1.4 1.4 0 0 1 20.8 35.6 V19.4 A1.4 1.4 0 0 1 22.2 18 Z"/>
    <path class="s" d="M35 18 H38.6 A1.4 1.4 0 0 1 40 19.4 V35.6 A1.4 1.4 0 0 1 38.6 37 H35 A1.4 1.4 0 0 1 33.6 35.6 V19.4 A1.4 1.4 0 0 1 35 18 Z"/>
    <path class="s" d="M5.6 37.4 H42.4 A2 2 0 0 1 44.4 39.4 V42.4 A2 2 0 0 1 42.4 44.4 H5.6 A2 2 0 0 1 3.6 42.4 V39.4 A2 2 0 0 1 5.6 37.4 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M22.6 3.6 A3 3 0 0 1 25.4 3.6 L43.4 13 A2 2 0 0 1 42.4 17 H5.6 A2 2 0 0 1 4.6 13 Z"/>
    </g>`,
  parts: { body: null, top: null },
  motion: [
    { verb: "press", part: "top", depth: 2, sfx: "boot" },
  ],
};
