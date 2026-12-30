// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "buoy", label: "Buoy", group: "Beach & sea", story: "Bobs and rings", color: "#FF5263", accent: "#FFBE2E",
  body: "metal", size: 2,
  glass: { front: ["buoy"], back: ["lamp", "float"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="lamp">
    <path class="sh" d="M21.5 3.4 A2.5 2.5 0 0 1 26.5 3.4 L26.5 9 A2.5 2.5 0 0 1 21.5 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21.5 3.4 A2.5 2.5 0 0 1 26.5 3.4 L26.5 9 A2.5 2.5 0 0 1 21.5 9 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="buoy">
    <path class="sh" d="M19 9.6 H29 L35 32 H13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M19 9.6 H29 L35 32 H13 Z" fill="#FF5263"/>
    <path d="M17.4 16 H30.6 L32.6 23.6 H15.4 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="float">
    <path class="sh" d="M6 31 H42 A2 2 0 0 1 44 33.4 C42 41 36 44.4 24 44.4 C12 44.4 6 41 4 33.4 A2 2 0 0 1 6 31 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 31 H42 A2 2 0 0 1 44 33.4 C42 41 36 44.4 24 44.4 C12 44.4 6 41 4 33.4 A2 2 0 0 1 6 31 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="lamp">
    <path class="gap" d="M21.5 3.4 A2.5 2.5 0 0 1 26.5 3.4 L26.5 9 A2.5 2.5 0 0 1 21.5 9 Z"/>
    <path d="M21.5 3.4 A2.5 2.5 0 0 1 26.5 3.4 L26.5 9 A2.5 2.5 0 0 1 21.5 9 Z"/>
    </g>
    <g data-part="buoy">
    <path class="gap" d="M19 9.6 H29 L35 32 H13 Z"/>
    <path d="M19 9.6 H29 L35 32 H13 Z"/>
    <path class="ko" d="M17.4 16 H30.6 L32.6 23.6 H15.4 Z"/>
    </g>
    <g data-part="float">
    <path class="gap" d="M6 31 H42 A2 2 0 0 1 44 33.4 C42 41 36 44.4 24 44.4 C12 44.4 6 41 4 33.4 A2 2 0 0 1 6 31 Z"/>
    <path d="M6 31 H42 A2 2 0 0 1 44 33.4 C42 41 36 44.4 24 44.4 C12 44.4 6 41 4 33.4 A2 2 0 0 1 6 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="lamp">
    <path class="s ac" d="M21.5 3.4 A2.5 2.5 0 0 1 26.5 3.4 L26.5 9 A2.5 2.5 0 0 1 21.5 9 Z"/>
    </g>
    <g data-part="buoy">
    <path class="s" d="M19 9.6 H29 L35 32 H13 Z"/>
    <path class="s lt" d="M17.4 16 H30.6 L32.6 23.6 H15.4 Z"/>
    </g>
    <g data-part="float">
    <path class="s ac" d="M6 31 H42 A2 2 0 0 1 44 33.4 C42 41 36 44.4 24 44.4 C12 44.4 6 41 4 33.4 A2 2 0 0 1 6 31 Z"/>
    </g>
    </g>`,
  pen: { 0: "M24 2.4 L24 10", 3: [41, 6.6] },
  parts: { all: null, lamp: "all", buoy: "all", float: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 9, cycles: 2, tone: "none", sfx: "tram-bell" },
  ],
};
