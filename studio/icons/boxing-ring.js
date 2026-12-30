// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "boxing-ring", label: "Boxing ring", group: "Sports", story: "Round one", color: "#FF5263", accent: "#4A90FF",
  body: "cloth", size: 4,
  glass: { front: ["ropes", "floor"], back: ["posts"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="posts">
    <path class="sh" d="M5.4 8 H7.4 A2 2 0 0 1 9.4 10 V36 A2 2 0 0 1 7.4 38 H5.4 A2 2 0 0 1 3.4 36 V10 A2 2 0 0 1 5.4 8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M5.4 8 H7.4 A2 2 0 0 1 9.4 10 V36 A2 2 0 0 1 7.4 38 H5.4 A2 2 0 0 1 3.4 36 V10 A2 2 0 0 1 5.4 8 Z" fill="#4A90FF"/>
    <path class="sh" d="M40.6 8 H42.6 A2 2 0 0 1 44.6 10 V36 A2 2 0 0 1 42.6 38 H40.6 A2 2 0 0 1 38.6 36 V10 A2 2 0 0 1 40.6 8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M40.6 8 H42.6 A2 2 0 0 1 44.6 10 V36 A2 2 0 0 1 42.6 38 H40.6 A2 2 0 0 1 38.6 36 V10 A2 2 0 0 1 40.6 8 Z" fill="#4A90FF"/>
    </g>
    <g data-part="ropes">
    <path class="sh" d="M9 15.8 A1.8 1.8 0 0 1 9 12.2 L39 12.2 A1.8 1.8 0 0 1 39 15.8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 15.8 A1.8 1.8 0 0 1 9 12.2 L39 12.2 A1.8 1.8 0 0 1 39 15.8 Z" fill="#FF5263"/>
    <path class="sh" d="M9 23.8 A1.8 1.8 0 0 1 9 20.2 L39 20.2 A1.8 1.8 0 0 1 39 23.8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 23.8 A1.8 1.8 0 0 1 9 20.2 L39 20.2 A1.8 1.8 0 0 1 39 23.8 Z" fill="#FF5263"/>
    </g>
    <g data-part="floor">
    <path class="sh" d="M6.4 30 H41.6 A3 3 0 0 1 44.6 33 V40.4 A3 3 0 0 1 41.6 43.4 H6.4 A3 3 0 0 1 3.4 40.4 V33 A3 3 0 0 1 6.4 30 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M6.4 30 H41.6 A3 3 0 0 1 44.6 33 V40.4 A3 3 0 0 1 41.6 43.4 H6.4 A3 3 0 0 1 3.4 40.4 V33 A3 3 0 0 1 6.4 30 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="posts">
    <path class="gap" d="M5.4 8 H7.4 A2 2 0 0 1 9.4 10 V36 A2 2 0 0 1 7.4 38 H5.4 A2 2 0 0 1 3.4 36 V10 A2 2 0 0 1 5.4 8 Z"/>
    <path d="M5.4 8 H7.4 A2 2 0 0 1 9.4 10 V36 A2 2 0 0 1 7.4 38 H5.4 A2 2 0 0 1 3.4 36 V10 A2 2 0 0 1 5.4 8 Z"/>
    <path class="gap" d="M40.6 8 H42.6 A2 2 0 0 1 44.6 10 V36 A2 2 0 0 1 42.6 38 H40.6 A2 2 0 0 1 38.6 36 V10 A2 2 0 0 1 40.6 8 Z"/>
    <path d="M40.6 8 H42.6 A2 2 0 0 1 44.6 10 V36 A2 2 0 0 1 42.6 38 H40.6 A2 2 0 0 1 38.6 36 V10 A2 2 0 0 1 40.6 8 Z"/>
    </g>
    <g data-part="ropes">
    <path class="gap" d="M9 15.8 A1.8 1.8 0 0 1 9 12.2 L39 12.2 A1.8 1.8 0 0 1 39 15.8 Z"/>
    <path d="M9 15.8 A1.8 1.8 0 0 1 9 12.2 L39 12.2 A1.8 1.8 0 0 1 39 15.8 Z"/>
    <path class="gap" d="M9 23.8 A1.8 1.8 0 0 1 9 20.2 L39 20.2 A1.8 1.8 0 0 1 39 23.8 Z"/>
    <path d="M9 23.8 A1.8 1.8 0 0 1 9 20.2 L39 20.2 A1.8 1.8 0 0 1 39 23.8 Z"/>
    </g>
    <g data-part="floor">
    <path class="gap" d="M6.4 30 H41.6 A3 3 0 0 1 44.6 33 V40.4 A3 3 0 0 1 41.6 43.4 H6.4 A3 3 0 0 1 3.4 40.4 V33 A3 3 0 0 1 6.4 30 Z"/>
    <path d="M6.4 30 H41.6 A3 3 0 0 1 44.6 33 V40.4 A3 3 0 0 1 41.6 43.4 H6.4 A3 3 0 0 1 3.4 40.4 V33 A3 3 0 0 1 6.4 30 Z"/>
    </g>`,
  line: `
    <g data-part="posts">
    <path class="s ac" d="M5.4 8 H7.4 A2 2 0 0 1 9.4 10 V36 A2 2 0 0 1 7.4 38 H5.4 A2 2 0 0 1 3.4 36 V10 A2 2 0 0 1 5.4 8 Z"/>
    <path class="s ac" d="M40.6 8 H42.6 A2 2 0 0 1 44.6 10 V36 A2 2 0 0 1 42.6 38 H40.6 A2 2 0 0 1 38.6 36 V10 A2 2 0 0 1 40.6 8 Z"/>
    </g>
    <g data-part="ropes">
    <path class="s" d="M9 15.8 A1.8 1.8 0 0 1 9 12.2 L39 12.2 A1.8 1.8 0 0 1 39 15.8 Z"/>
    <path class="s" d="M9 23.8 A1.8 1.8 0 0 1 9 20.2 L39 20.2 A1.8 1.8 0 0 1 39 23.8 Z"/>
    </g>
    <g data-part="floor">
    <path class="s" d="M6.4 30 H41.6 A3 3 0 0 1 44.6 33 V40.4 A3 3 0 0 1 41.6 43.4 H6.4 A3 3 0 0 1 3.4 40.4 V33 A3 3 0 0 1 6.4 30 Z"/>
    </g>`,
  pen: { 0: "M6.4 9.3 L6.4 36.7", 1: "M41.6 9.3 L41.6 36.7", 2: "M8.7 14 L39.3 14", 3: "M8.7 22 L39.3 22", 4: [20.6, 7.2] },
  parts: { posts: null, ropes: null, floor: null },
  motion: [
    { verb: "press", part: "ropes", depth: 2, sfx: "tram-bell" },
  ],
};
