// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "data-warehouse", label: "Data warehouse", group: "AI & data", story: "Everything on its shelf", color: "#FF8A3D", accent: "#5B6BD6",
  body: "wood", size: 5,
  glass: { front: ["shelves"], back: ["roof"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="roof">
    <path class="sh" d="M3 17 L24 4 L45 17 V20 H3 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M3 17 L24 4 L45 17 V20 H3 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="shelves">
    <path class="sh" d="M5 20 H43 V44 H5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5 20 H43 V44 H5 Z" fill="#FF8A3D"/>
    <path d="M12.4 25 H20.6 A1.4 1.4 0 0 1 22 26.4 V30.6 A1.4 1.4 0 0 1 20.6 32 H12.4 A1.4 1.4 0 0 1 11 30.6 V26.4 A1.4 1.4 0 0 1 12.4 25 Z" fill="#fff"/>
    <path d="M27.4 25 H35.6 A1.4 1.4 0 0 1 37 26.4 V30.6 A1.4 1.4 0 0 1 35.6 32 H27.4 A1.4 1.4 0 0 1 26 30.6 V26.4 A1.4 1.4 0 0 1 27.4 25 Z" fill="#fff"/>
    <path d="M12.4 35.4 H20.6 A1.4 1.4 0 0 1 22 36.8 V41 A1.4 1.4 0 0 1 20.6 42.4 H12.4 A1.4 1.4 0 0 1 11 41 V36.8 A1.4 1.4 0 0 1 12.4 35.4 Z" fill="#fff"/>
    <path d="M27.4 35.4 H35.6 A1.4 1.4 0 0 1 37 36.8 V41 A1.4 1.4 0 0 1 35.6 42.4 H27.4 A1.4 1.4 0 0 1 26 41 V36.8 A1.4 1.4 0 0 1 27.4 35.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="roof">
    <path class="gap" d="M3 17 L24 4 L45 17 V20 H3 Z"/>
    <path d="M3 17 L24 4 L45 17 V20 H3 Z"/>
    </g>
    <g data-part="shelves">
    <path class="gap" d="M5 20 H43 V44 H5 Z"/>
    <path d="M5 20 H43 V44 H5 Z"/>
    <path class="ko" d="M12.4 25 H20.6 A1.4 1.4 0 0 1 22 26.4 V30.6 A1.4 1.4 0 0 1 20.6 32 H12.4 A1.4 1.4 0 0 1 11 30.6 V26.4 A1.4 1.4 0 0 1 12.4 25 Z"/>
    <path class="ko" d="M27.4 25 H35.6 A1.4 1.4 0 0 1 37 26.4 V30.6 A1.4 1.4 0 0 1 35.6 32 H27.4 A1.4 1.4 0 0 1 26 30.6 V26.4 A1.4 1.4 0 0 1 27.4 25 Z"/>
    <path class="ko" d="M12.4 35.4 H20.6 A1.4 1.4 0 0 1 22 36.8 V41 A1.4 1.4 0 0 1 20.6 42.4 H12.4 A1.4 1.4 0 0 1 11 41 V36.8 A1.4 1.4 0 0 1 12.4 35.4 Z"/>
    <path class="ko" d="M27.4 35.4 H35.6 A1.4 1.4 0 0 1 37 36.8 V41 A1.4 1.4 0 0 1 35.6 42.4 H27.4 A1.4 1.4 0 0 1 26 41 V36.8 A1.4 1.4 0 0 1 27.4 35.4 Z"/>
    </g>`,
  line: `
    <g data-part="roof">
    <path class="s ac" d="M3 17 L24 4 L45 17 V20 H3 Z"/>
    </g>
    <g data-part="shelves">
    <path class="s" d="M5 20 H43 V44 H5 Z"/>
    <path class="s lt" d="M12.4 25 H20.6 A1.4 1.4 0 0 1 22 26.4 V30.6 A1.4 1.4 0 0 1 20.6 32 H12.4 A1.4 1.4 0 0 1 11 30.6 V26.4 A1.4 1.4 0 0 1 12.4 25 Z"/>
    <path class="s lt" d="M27.4 25 H35.6 A1.4 1.4 0 0 1 37 26.4 V30.6 A1.4 1.4 0 0 1 35.6 32 H27.4 A1.4 1.4 0 0 1 26 30.6 V26.4 A1.4 1.4 0 0 1 27.4 25 Z"/>
    <path class="s lt" d="M12.4 35.4 H20.6 A1.4 1.4 0 0 1 22 36.8 V41 A1.4 1.4 0 0 1 20.6 42.4 H12.4 A1.4 1.4 0 0 1 11 41 V36.8 A1.4 1.4 0 0 1 12.4 35.4 Z"/>
    <path class="s lt" d="M27.4 35.4 H35.6 A1.4 1.4 0 0 1 37 36.8 V41 A1.4 1.4 0 0 1 35.6 42.4 H27.4 A1.4 1.4 0 0 1 26 41 V36.8 A1.4 1.4 0 0 1 27.4 35.4 Z"/>
    </g>`,
  pen: { 0: [31.4, 6.9], 1: [45.8, 7.4] },
  parts: { roof: null, shelves: null },
  motion: [
    { verb: "press", part: "shelves", depth: 1.8, sfx: "chop" },
  ],
};
