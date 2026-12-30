// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sunrise", label: "Sunrise", group: "Weather", story: "Sun climbs over the horizon", color: "#FF9A3D", accent: "#3F9BFF",
  body: "water", size: 1,
  glass: { front: ["sun"], back: ["sea"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M12.6 29.4 A11.4 11.4 0 0 1 35.4 29.4 Z" fill="#c1773a" transform="translate(0 1.6)"/>
    <path d="M12.6 29.4 A11.4 11.4 0 0 1 35.4 29.4 Z" fill="#FF9A3D"/>
    <path class="sh" d="M9.07 21.3 A2.5 2.5 0 0 1 7.36 26 L3.98 24.77 A2.5 2.5 0 0 1 5.69 20.07 Z" fill="#c1773a" transform="translate(0 1.6)"/>
    <path d="M9.07 21.3 A2.5 2.5 0 0 1 7.36 26 L3.98 24.77 A2.5 2.5 0 0 1 5.69 20.07 Z" fill="#FF9A3D"/>
    <path class="sh" d="M16.41 14.2 A2.5 2.5 0 0 1 12.32 17.07 L10.25 14.12 A2.5 2.5 0 0 1 14.35 11.26 Z" fill="#c1773a" transform="translate(0 1.6)"/>
    <path d="M16.41 14.2 A2.5 2.5 0 0 1 12.32 17.07 L10.25 14.12 A2.5 2.5 0 0 1 14.35 11.26 Z" fill="#FF9A3D"/>
    <path class="sh" d="M26.5 12.6 A2.5 2.5 0 0 1 21.5 12.6 L21.5 9 A2.5 2.5 0 0 1 26.5 9 Z" fill="#c1773a" transform="translate(0 1.6)"/>
    <path d="M26.5 12.6 A2.5 2.5 0 0 1 21.5 12.6 L21.5 9 A2.5 2.5 0 0 1 26.5 9 Z" fill="#FF9A3D"/>
    <path class="sh" d="M35.68 17.07 A2.5 2.5 0 0 1 31.59 14.2 L33.65 11.26 A2.5 2.5 0 0 1 37.75 14.12 Z" fill="#c1773a" transform="translate(0 1.6)"/>
    <path d="M35.68 17.07 A2.5 2.5 0 0 1 31.59 14.2 L33.65 11.26 A2.5 2.5 0 0 1 37.75 14.12 Z" fill="#FF9A3D"/>
    <path class="sh" d="M40.64 26 A2.5 2.5 0 0 1 38.93 21.3 L42.31 20.07 A2.5 2.5 0 0 1 44.02 24.77 Z" fill="#c1773a" transform="translate(0 1.6)"/>
    <path d="M40.64 26 A2.5 2.5 0 0 1 38.93 21.3 L42.31 20.07 A2.5 2.5 0 0 1 44.02 24.77 Z" fill="#FF9A3D"/>
    </g>
    <g data-part="sea">
    <path class="sh" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M12.6 29.4 A11.4 11.4 0 0 1 35.4 29.4 Z"/>
    <path d="M12.6 29.4 A11.4 11.4 0 0 1 35.4 29.4 Z"/>
    <path class="gap" d="M9.07 21.3 A2.5 2.5 0 0 1 7.36 26 L3.98 24.77 A2.5 2.5 0 0 1 5.69 20.07 Z"/>
    <path d="M9.07 21.3 A2.5 2.5 0 0 1 7.36 26 L3.98 24.77 A2.5 2.5 0 0 1 5.69 20.07 Z"/>
    <path class="gap" d="M16.41 14.2 A2.5 2.5 0 0 1 12.32 17.07 L10.25 14.12 A2.5 2.5 0 0 1 14.35 11.26 Z"/>
    <path d="M16.41 14.2 A2.5 2.5 0 0 1 12.32 17.07 L10.25 14.12 A2.5 2.5 0 0 1 14.35 11.26 Z"/>
    <path class="gap" d="M26.5 12.6 A2.5 2.5 0 0 1 21.5 12.6 L21.5 9 A2.5 2.5 0 0 1 26.5 9 Z"/>
    <path d="M26.5 12.6 A2.5 2.5 0 0 1 21.5 12.6 L21.5 9 A2.5 2.5 0 0 1 26.5 9 Z"/>
    <path class="gap" d="M35.68 17.07 A2.5 2.5 0 0 1 31.59 14.2 L33.65 11.26 A2.5 2.5 0 0 1 37.75 14.12 Z"/>
    <path d="M35.68 17.07 A2.5 2.5 0 0 1 31.59 14.2 L33.65 11.26 A2.5 2.5 0 0 1 37.75 14.12 Z"/>
    <path class="gap" d="M40.64 26 A2.5 2.5 0 0 1 38.93 21.3 L42.31 20.07 A2.5 2.5 0 0 1 44.02 24.77 Z"/>
    <path d="M40.64 26 A2.5 2.5 0 0 1 38.93 21.3 L42.31 20.07 A2.5 2.5 0 0 1 44.02 24.77 Z"/>
    </g>
    <g data-part="sea">
    <path class="gap" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    <path d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s" d="M12.6 29.4 A11.4 11.4 0 0 1 35.4 29.4 Z"/>
    <path class="s" d="M9.07 21.3 A2.5 2.5 0 0 1 7.36 26 L3.98 24.77 A2.5 2.5 0 0 1 5.69 20.07 Z"/>
    <path class="s" d="M16.41 14.2 A2.5 2.5 0 0 1 12.32 17.07 L10.25 14.12 A2.5 2.5 0 0 1 14.35 11.26 Z"/>
    <path class="s" d="M26.5 12.6 A2.5 2.5 0 0 1 21.5 12.6 L21.5 9 A2.5 2.5 0 0 1 26.5 9 Z"/>
    <path class="s" d="M35.68 17.07 A2.5 2.5 0 0 1 31.59 14.2 L33.65 11.26 A2.5 2.5 0 0 1 37.75 14.12 Z"/>
    <path class="s" d="M40.64 26 A2.5 2.5 0 0 1 38.93 21.3 L42.31 20.07 A2.5 2.5 0 0 1 44.02 24.77 Z"/>
    </g>
    <g data-part="sea">
    <path class="s ac" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    </g>`,
  pen: { 0: [23, 6.2], 1: "M9.15 24 L3.89 22.08", 2: "M14.94 16.46 L11.73 11.87", 3: "M24 13.6 L24 8", 4: "M33.06 16.46 L36.27 11.87", 5: "M38.85 24 L44.11 22.08", 6: [25.4, 6.8] },
  parts: { sun: null, sea: null },
  motion: [
    { verb: "slide", part: "sun", by: [0, -3.4], hold: 300, sfx: "grow" },
  ],
};
