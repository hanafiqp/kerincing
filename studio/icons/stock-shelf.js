// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stock-shelf", label: "Stock shelf", group: "Stock & sales", story: "Row three, second from the left", color: "#FF8A3D", accent: "#4A90FF",
  body: "plastic", size: 1,
  glass: { front: ["goods", "more"], back: ["rack"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rack">
    <path class="sh" d="M2.8 4 A2.2 2.2 0 0 1 7.2 4 L7.2 44 A2.2 2.2 0 0 1 2.8 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M2.8 4 A2.2 2.2 0 0 1 7.2 4 L7.2 44 A2.2 2.2 0 0 1 2.8 44 Z" fill="#7C8DB5"/>
    <path class="sh" d="M40.8 4 A2.2 2.2 0 0 1 45.2 4 L45.2 44 A2.2 2.2 0 0 1 40.8 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M40.8 4 A2.2 2.2 0 0 1 45.2 4 L45.2 44 A2.2 2.2 0 0 1 40.8 44 Z" fill="#7C8DB5"/>
    <path class="sh" d="M5 23.8 A2.2 2.2 0 0 1 5 19.4 L43 19.4 A2.2 2.2 0 0 1 43 23.8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 23.8 A2.2 2.2 0 0 1 5 19.4 L43 19.4 A2.2 2.2 0 0 1 43 23.8 Z" fill="#7C8DB5"/>
    <path class="sh" d="M5 43.8 A2.2 2.2 0 0 1 5 39.4 L43 39.4 A2.2 2.2 0 0 1 43 43.8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 43.8 A2.2 2.2 0 0 1 5 39.4 L43 39.4 A2.2 2.2 0 0 1 43 43.8 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="goods">
    <path class="sh" d="M12.8 8 H18.2 A2.8 2.8 0 0 1 21 10.8 V16.2 A2.8 2.8 0 0 1 18.2 19 H12.8 A2.8 2.8 0 0 1 10 16.2 V10.8 A2.8 2.8 0 0 1 12.8 8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12.8 8 H18.2 A2.8 2.8 0 0 1 21 10.8 V16.2 A2.8 2.8 0 0 1 18.2 19 H12.8 A2.8 2.8 0 0 1 10 16.2 V10.8 A2.8 2.8 0 0 1 12.8 8 Z" fill="#FF8A3D"/>
    <path class="sh" d="M29.8 28 H35.2 A2.8 2.8 0 0 1 38 30.8 V36.2 A2.8 2.8 0 0 1 35.2 39 H29.8 A2.8 2.8 0 0 1 27 36.2 V30.8 A2.8 2.8 0 0 1 29.8 28 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29.8 28 H35.2 A2.8 2.8 0 0 1 38 30.8 V36.2 A2.8 2.8 0 0 1 35.2 39 H29.8 A2.8 2.8 0 0 1 27 36.2 V30.8 A2.8 2.8 0 0 1 29.8 28 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="more">
    <path class="sh" d="M27.4 8 H32.8 A2.8 2.8 0 0 1 35.6 10.8 V16.2 A2.8 2.8 0 0 1 32.8 19 H27.4 A2.8 2.8 0 0 1 24.6 16.2 V10.8 A2.8 2.8 0 0 1 27.4 8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M27.4 8 H32.8 A2.8 2.8 0 0 1 35.6 10.8 V16.2 A2.8 2.8 0 0 1 32.8 19 H27.4 A2.8 2.8 0 0 1 24.6 16.2 V10.8 A2.8 2.8 0 0 1 27.4 8 Z" fill="#4A90FF"/>
    <path class="sh" d="M13.8 28 H19.2 A2.8 2.8 0 0 1 22 30.8 V36.2 A2.8 2.8 0 0 1 19.2 39 H13.8 A2.8 2.8 0 0 1 11 36.2 V30.8 A2.8 2.8 0 0 1 13.8 28 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M13.8 28 H19.2 A2.8 2.8 0 0 1 22 30.8 V36.2 A2.8 2.8 0 0 1 19.2 39 H13.8 A2.8 2.8 0 0 1 11 36.2 V30.8 A2.8 2.8 0 0 1 13.8 28 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rack">
    <path class="gap" d="M2.8 4 A2.2 2.2 0 0 1 7.2 4 L7.2 44 A2.2 2.2 0 0 1 2.8 44 Z"/>
    <path d="M2.8 4 A2.2 2.2 0 0 1 7.2 4 L7.2 44 A2.2 2.2 0 0 1 2.8 44 Z"/>
    <path class="gap" d="M40.8 4 A2.2 2.2 0 0 1 45.2 4 L45.2 44 A2.2 2.2 0 0 1 40.8 44 Z"/>
    <path d="M40.8 4 A2.2 2.2 0 0 1 45.2 4 L45.2 44 A2.2 2.2 0 0 1 40.8 44 Z"/>
    <path class="gap" d="M5 23.8 A2.2 2.2 0 0 1 5 19.4 L43 19.4 A2.2 2.2 0 0 1 43 23.8 Z"/>
    <path d="M5 23.8 A2.2 2.2 0 0 1 5 19.4 L43 19.4 A2.2 2.2 0 0 1 43 23.8 Z"/>
    <path class="gap" d="M5 43.8 A2.2 2.2 0 0 1 5 39.4 L43 39.4 A2.2 2.2 0 0 1 43 43.8 Z"/>
    <path d="M5 43.8 A2.2 2.2 0 0 1 5 39.4 L43 39.4 A2.2 2.2 0 0 1 43 43.8 Z"/>
    </g>
    <g data-part="goods">
    <path class="gap" d="M12.8 8 H18.2 A2.8 2.8 0 0 1 21 10.8 V16.2 A2.8 2.8 0 0 1 18.2 19 H12.8 A2.8 2.8 0 0 1 10 16.2 V10.8 A2.8 2.8 0 0 1 12.8 8 Z"/>
    <path d="M12.8 8 H18.2 A2.8 2.8 0 0 1 21 10.8 V16.2 A2.8 2.8 0 0 1 18.2 19 H12.8 A2.8 2.8 0 0 1 10 16.2 V10.8 A2.8 2.8 0 0 1 12.8 8 Z"/>
    <path class="gap" d="M29.8 28 H35.2 A2.8 2.8 0 0 1 38 30.8 V36.2 A2.8 2.8 0 0 1 35.2 39 H29.8 A2.8 2.8 0 0 1 27 36.2 V30.8 A2.8 2.8 0 0 1 29.8 28 Z"/>
    <path d="M29.8 28 H35.2 A2.8 2.8 0 0 1 38 30.8 V36.2 A2.8 2.8 0 0 1 35.2 39 H29.8 A2.8 2.8 0 0 1 27 36.2 V30.8 A2.8 2.8 0 0 1 29.8 28 Z"/>
    </g>
    <g data-part="more">
    <path class="gap" d="M27.4 8 H32.8 A2.8 2.8 0 0 1 35.6 10.8 V16.2 A2.8 2.8 0 0 1 32.8 19 H27.4 A2.8 2.8 0 0 1 24.6 16.2 V10.8 A2.8 2.8 0 0 1 27.4 8 Z"/>
    <path d="M27.4 8 H32.8 A2.8 2.8 0 0 1 35.6 10.8 V16.2 A2.8 2.8 0 0 1 32.8 19 H27.4 A2.8 2.8 0 0 1 24.6 16.2 V10.8 A2.8 2.8 0 0 1 27.4 8 Z"/>
    <path class="gap" d="M13.8 28 H19.2 A2.8 2.8 0 0 1 22 30.8 V36.2 A2.8 2.8 0 0 1 19.2 39 H13.8 A2.8 2.8 0 0 1 11 36.2 V30.8 A2.8 2.8 0 0 1 13.8 28 Z"/>
    <path d="M13.8 28 H19.2 A2.8 2.8 0 0 1 22 30.8 V36.2 A2.8 2.8 0 0 1 19.2 39 H13.8 A2.8 2.8 0 0 1 11 36.2 V30.8 A2.8 2.8 0 0 1 13.8 28 Z"/>
    </g>`,
  line: `
    <g data-part="rack">
    <path class="s ac" d="M2.8 4 A2.2 2.2 0 0 1 7.2 4 L7.2 44 A2.2 2.2 0 0 1 2.8 44 Z"/>
    <path class="s ac" d="M40.8 4 A2.2 2.2 0 0 1 45.2 4 L45.2 44 A2.2 2.2 0 0 1 40.8 44 Z"/>
    <path class="s ac" d="M5 23.8 A2.2 2.2 0 0 1 5 19.4 L43 19.4 A2.2 2.2 0 0 1 43 23.8 Z"/>
    <path class="s ac" d="M5 43.8 A2.2 2.2 0 0 1 5 39.4 L43 39.4 A2.2 2.2 0 0 1 43 43.8 Z"/>
    </g>
    <g data-part="goods">
    <path class="s" d="M12.8 8 H18.2 A2.8 2.8 0 0 1 21 10.8 V16.2 A2.8 2.8 0 0 1 18.2 19 H12.8 A2.8 2.8 0 0 1 10 16.2 V10.8 A2.8 2.8 0 0 1 12.8 8 Z"/>
    <path class="s" d="M29.8 28 H35.2 A2.8 2.8 0 0 1 38 30.8 V36.2 A2.8 2.8 0 0 1 35.2 39 H29.8 A2.8 2.8 0 0 1 27 36.2 V30.8 A2.8 2.8 0 0 1 29.8 28 Z"/>
    </g>
    <g data-part="more">
    <path class="s ac" d="M27.4 8 H32.8 A2.8 2.8 0 0 1 35.6 10.8 V16.2 A2.8 2.8 0 0 1 32.8 19 H27.4 A2.8 2.8 0 0 1 24.6 16.2 V10.8 A2.8 2.8 0 0 1 27.4 8 Z"/>
    <path class="s ac" d="M13.8 28 H19.2 A2.8 2.8 0 0 1 22 30.8 V36.2 A2.8 2.8 0 0 1 19.2 39 H13.8 A2.8 2.8 0 0 1 11 36.2 V30.8 A2.8 2.8 0 0 1 13.8 28 Z"/>
    </g>`,
  pen: { 0: "M5 3.3 L5 44.7", 1: "M43 3.3 L43 44.7", 2: "M4.3 21.6 L43.7 21.6", 3: "M4.3 41.6 L43.7 41.6", 4: [7.4, 6.2], 5: [7.4, 6.2] },
  parts: { rack: null, goods: null, more: null },
  motion: [
    { verb: "slide", part: "goods", by: [0, -3], hold: 50, sfx: "latch" },
  ],
};
