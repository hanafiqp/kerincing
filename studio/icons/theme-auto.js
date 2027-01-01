// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "theme-auto", label: "Theme auto", group: "UI parts", story: "Goes with the sun", color: "#8B5CF6", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["screen", "foot"], back: [], top: ["half", "sun", "moon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="half">
    <path class="sh" d="M24 5 H39.6 A5.4 5.4 0 0 1 45 10.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H24 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M24 5 H39.6 A5.4 5.4 0 0 1 45 10.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H24 Z" fill="#26315C"/>
    </g>
    <g data-part="sun">
    <path class="sh" d="M23 12.6 A7 7 0 0 0 23 26.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M23 12.6 A7 7 0 0 0 23 26.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M16.59 27.91 A1.4 1.4 0 0 1 19.01 29.31 L18.31 30.52 A1.4 1.4 0 0 1 15.89 29.12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.59 27.91 A1.4 1.4 0 0 1 19.01 29.31 L18.31 30.52 A1.4 1.4 0 0 1 15.89 29.12 Z" fill="#FFBE2E"/>
    <path class="sh" d="M12.6 18.2 A1.4 1.4 0 0 1 12.6 21 L11.2 21 A1.4 1.4 0 0 1 11.2 18.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12.6 18.2 A1.4 1.4 0 0 1 12.6 21 L11.2 21 A1.4 1.4 0 0 1 11.2 18.2 Z" fill="#FFBE2E"/>
    <path class="sh" d="M19.01 9.89 A1.4 1.4 0 0 1 16.59 11.29 L15.89 10.08 A1.4 1.4 0 0 1 18.31 8.68 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19.01 9.89 A1.4 1.4 0 0 1 16.59 11.29 L15.89 10.08 A1.4 1.4 0 0 1 18.31 8.68 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="moon">
    <path class="sh" d="M26 12.6 A7 7 0 0 1 26 26.6 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M26 12.6 A7 7 0 0 1 26 26.6 Z" fill="#fff"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z"/>
    <path d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z"/>
    </g>
    <g data-part="half">
    <path class="gap" d="M24 5 H39.6 A5.4 5.4 0 0 1 45 10.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H24 Z"/>
    <path d="M24 5 H39.6 A5.4 5.4 0 0 1 45 10.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H24 Z"/>
    </g>
    <g data-part="sun">
    <path class="gap" d="M23 12.6 A7 7 0 0 0 23 26.6 Z"/>
    <path d="M23 12.6 A7 7 0 0 0 23 26.6 Z"/>
    <path class="gap" d="M16.59 27.91 A1.4 1.4 0 0 1 19.01 29.31 L18.31 30.52 A1.4 1.4 0 0 1 15.89 29.12 Z"/>
    <path d="M16.59 27.91 A1.4 1.4 0 0 1 19.01 29.31 L18.31 30.52 A1.4 1.4 0 0 1 15.89 29.12 Z"/>
    <path class="gap" d="M12.6 18.2 A1.4 1.4 0 0 1 12.6 21 L11.2 21 A1.4 1.4 0 0 1 11.2 18.2 Z"/>
    <path d="M12.6 18.2 A1.4 1.4 0 0 1 12.6 21 L11.2 21 A1.4 1.4 0 0 1 11.2 18.2 Z"/>
    <path class="gap" d="M19.01 9.89 A1.4 1.4 0 0 1 16.59 11.29 L15.89 10.08 A1.4 1.4 0 0 1 18.31 8.68 Z"/>
    <path d="M19.01 9.89 A1.4 1.4 0 0 1 16.59 11.29 L15.89 10.08 A1.4 1.4 0 0 1 18.31 8.68 Z"/>
    </g>
    <g data-part="moon">
    <path class="gap" d="M26 12.6 A7 7 0 0 1 26 26.6 Z"/>
    <path d="M26 12.6 A7 7 0 0 1 26 26.6 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z"/>
    <path d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s" d="M8.4 4 H39.6 A5.4 5.4 0 0 1 45 9.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H8.4 A5.4 5.4 0 0 1 3 29.6 V9.4 A5.4 5.4 0 0 1 8.4 4 Z"/>
    </g>
    <g data-part="half">
    <path class="s ac" d="M24 5 H39.6 A5.4 5.4 0 0 1 45 10.4 V29.6 A5.4 5.4 0 0 1 39.6 35 H24 Z"/>
    </g>
    <g data-part="sun">
    <path class="s ac" d="M23 12.6 A7 7 0 0 0 23 26.6 Z"/>
    <path class="s ac" d="M16.59 27.91 A1.4 1.4 0 0 1 19.01 29.31 L18.31 30.52 A1.4 1.4 0 0 1 15.89 29.12 Z"/>
    <path class="s ac" d="M12.6 18.2 A1.4 1.4 0 0 1 12.6 21 L11.2 21 A1.4 1.4 0 0 1 11.2 18.2 Z"/>
    <path class="s ac" d="M19.01 9.89 A1.4 1.4 0 0 1 16.59 11.29 L15.89 10.08 A1.4 1.4 0 0 1 18.31 8.68 Z"/>
    </g>
    <g data-part="moon">
    <path class="s ac" d="M26 12.6 A7 7 0 0 1 26 26.6 Z"/>
    </g>
    <g data-part="foot">
    <path class="s ac" d="M16.6 39 H31.4 A2.6 2.6 0 0 1 34 41.6 V42 A2.6 2.6 0 0 1 31.4 44.6 H16.6 A2.6 2.6 0 0 1 14 42 V41.6 A2.6 2.6 0 0 1 16.6 39 Z"/>
    </g>`,
  pen: { 0: [1.4, 7.4], 3: "M17.8 28.61 L17.1 29.82", 4: "M12.6 19.6 L11.2 19.6", 5: "M17.8 10.59 L17.1 9.38", 7: "M32.7 41.8 L15.3 41.8" },
  parts: { screen: null, half: null, sun: null, moon: null, foot: null },
  motion: [
    { verb: "ring", part: "sun", pivot: [24, 19.6], amp: 10, cycles: 2, tone: "none", sfx: "updown" },
    { verb: "ring", part: "moon", pivot: [24, 19.6], amp: 10, cycles: 2, tone: "none", sfx: "none" },
  ],
};
