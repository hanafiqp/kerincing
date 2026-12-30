// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pagoda", label: "Pagoda", group: "Buildings", story: "Roofs sway in turn", color: "#FF5263", accent: "#2FC274",
  body: "stone", size: 5,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M18 12 H30 A1 1 0 0 1 31 13 V18 A1 1 0 0 1 30 19 H18 A1 1 0 0 1 17 18 V13 A1 1 0 0 1 18 12 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18 12 H30 A1 1 0 0 1 31 13 V18 A1 1 0 0 1 30 19 H18 A1 1 0 0 1 17 18 V13 A1 1 0 0 1 18 12 Z" fill="#FF5263"/>
    <path class="sh" d="M15 24 H33 A1 1 0 0 1 34 25 V30 A1 1 0 0 1 33 31 H15 A1 1 0 0 1 14 30 V25 A1 1 0 0 1 15 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15 24 H33 A1 1 0 0 1 34 25 V30 A1 1 0 0 1 33 31 H15 A1 1 0 0 1 14 30 V25 A1 1 0 0 1 15 24 Z" fill="#FF5263"/>
    <path class="sh" d="M12.4 36 H35.6 A1.4 1.4 0 0 1 37 37.4 V43 A1.4 1.4 0 0 1 35.6 44.4 H12.4 A1.4 1.4 0 0 1 11 43 V37.4 A1.4 1.4 0 0 1 12.4 36 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M12.4 36 H35.6 A1.4 1.4 0 0 1 37 37.4 V43 A1.4 1.4 0 0 1 35.6 44.4 H12.4 A1.4 1.4 0 0 1 11 43 V37.4 A1.4 1.4 0 0 1 12.4 36 Z" fill="#FF5263"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M24 3 L36 12.6 A1.4 1.4 0 0 1 35 15 H13 A1.4 1.4 0 0 1 12 12.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 3 L36 12.6 A1.4 1.4 0 0 1 35 15 H13 A1.4 1.4 0 0 1 12 12.6 Z" fill="#2FC274"/>
    <path class="sh" d="M16 18.6 H32 L40 25 A1.4 1.4 0 0 1 39 27.4 H9 A1.4 1.4 0 0 1 8 25 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M16 18.6 H32 L40 25 A1.4 1.4 0 0 1 39 27.4 H9 A1.4 1.4 0 0 1 8 25 Z" fill="#2FC274"/>
    <path class="sh" d="M13 30.6 H35 L44 37 A1.4 1.4 0 0 1 43 39.4 H5 A1.4 1.4 0 0 1 4 37 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M13 30.6 H35 L44 37 A1.4 1.4 0 0 1 43 39.4 H5 A1.4 1.4 0 0 1 4 37 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M18 12 H30 A1 1 0 0 1 31 13 V18 A1 1 0 0 1 30 19 H18 A1 1 0 0 1 17 18 V13 A1 1 0 0 1 18 12 Z"/>
    <path d="M18 12 H30 A1 1 0 0 1 31 13 V18 A1 1 0 0 1 30 19 H18 A1 1 0 0 1 17 18 V13 A1 1 0 0 1 18 12 Z"/>
    <path class="gap" d="M15 24 H33 A1 1 0 0 1 34 25 V30 A1 1 0 0 1 33 31 H15 A1 1 0 0 1 14 30 V25 A1 1 0 0 1 15 24 Z"/>
    <path d="M15 24 H33 A1 1 0 0 1 34 25 V30 A1 1 0 0 1 33 31 H15 A1 1 0 0 1 14 30 V25 A1 1 0 0 1 15 24 Z"/>
    <path class="gap" d="M12.4 36 H35.6 A1.4 1.4 0 0 1 37 37.4 V43 A1.4 1.4 0 0 1 35.6 44.4 H12.4 A1.4 1.4 0 0 1 11 43 V37.4 A1.4 1.4 0 0 1 12.4 36 Z"/>
    <path d="M12.4 36 H35.6 A1.4 1.4 0 0 1 37 37.4 V43 A1.4 1.4 0 0 1 35.6 44.4 H12.4 A1.4 1.4 0 0 1 11 43 V37.4 A1.4 1.4 0 0 1 12.4 36 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M24 3 L36 12.6 A1.4 1.4 0 0 1 35 15 H13 A1.4 1.4 0 0 1 12 12.6 Z"/>
    <path d="M24 3 L36 12.6 A1.4 1.4 0 0 1 35 15 H13 A1.4 1.4 0 0 1 12 12.6 Z"/>
    <path class="gap" d="M16 18.6 H32 L40 25 A1.4 1.4 0 0 1 39 27.4 H9 A1.4 1.4 0 0 1 8 25 Z"/>
    <path d="M16 18.6 H32 L40 25 A1.4 1.4 0 0 1 39 27.4 H9 A1.4 1.4 0 0 1 8 25 Z"/>
    <path class="gap" d="M13 30.6 H35 L44 37 A1.4 1.4 0 0 1 43 39.4 H5 A1.4 1.4 0 0 1 4 37 Z"/>
    <path d="M13 30.6 H35 L44 37 A1.4 1.4 0 0 1 43 39.4 H5 A1.4 1.4 0 0 1 4 37 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M18 12 H30 A1 1 0 0 1 31 13 V18 A1 1 0 0 1 30 19 H18 A1 1 0 0 1 17 18 V13 A1 1 0 0 1 18 12 Z"/>
    <path class="s" d="M15 24 H33 A1 1 0 0 1 34 25 V30 A1 1 0 0 1 33 31 H15 A1 1 0 0 1 14 30 V25 A1 1 0 0 1 15 24 Z"/>
    <path class="s" d="M12.4 36 H35.6 A1.4 1.4 0 0 1 37 37.4 V43 A1.4 1.4 0 0 1 35.6 44.4 H12.4 A1.4 1.4 0 0 1 11 43 V37.4 A1.4 1.4 0 0 1 12.4 36 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M24 3 L36 12.6 A1.4 1.4 0 0 1 35 15 H13 A1.4 1.4 0 0 1 12 12.6 Z"/>
    <path class="s ac" d="M16 18.6 H32 L40 25 A1.4 1.4 0 0 1 39 27.4 H9 A1.4 1.4 0 0 1 8 25 Z"/>
    <path class="s ac" d="M13 30.6 H35 L44 37 A1.4 1.4 0 0 1 43 39.4 H5 A1.4 1.4 0 0 1 4 37 Z"/>
    </g>`,
  pen: { 3: [3.8, 5.6], 5: [48.8, 6.4] },
  parts: { body: null, top: null },
  motion: [
    { verb: "ring", part: "top", pivot: [24, 44], amp: 4, cycles: 2, tone: "none", sfx: "jingle" },
  ],
};
