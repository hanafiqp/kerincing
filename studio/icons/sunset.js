// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sunset", label: "Sunset", group: "Weather", story: "Sun sinks into the sea", color: "#FF6B5E", accent: "#8B6CFF",
  body: "water", size: 1.6,
  glass: { front: ["sun"], back: ["sea"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M8.6 30 A15.4 14.4 0 0 1 39.4 30 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M8.6 30 A15.4 14.4 0 0 1 39.4 30 Z" fill="#FF6B5E"/>
    <path class="sh" d="M25.07 11.7 Q24 12.6 22.93 11.7 L16.47 6.3 Q15.4 5.4 16.8 5.4 L20 5.4 Q20.4 5.4 20.4 5 L20.4 2 Q20.4 .6 21.8 .6 L26.2 .6 Q27.6 .6 27.6 2 L27.6 5 Q27.6 5.4 28 5.4 L31.2 5.4 Q32.6 5.4 31.53 6.3 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M25.07 11.7 Q24 12.6 22.93 11.7 L16.47 6.3 Q15.4 5.4 16.8 5.4 L20 5.4 Q20.4 5.4 20.4 5 L20.4 2 Q20.4 .6 21.8 .6 L26.2 .6 Q27.6 .6 27.6 2 L27.6 5 Q27.6 5.4 28 5.4 L31.2 5.4 Q32.6 5.4 31.53 6.3 Z" fill="#FF6B5E"/>
    </g>
    <g data-part="sea">
    <path class="sh" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M8.6 30 A15.4 14.4 0 0 1 39.4 30 Z"/>
    <path d="M8.6 30 A15.4 14.4 0 0 1 39.4 30 Z"/>
    <path class="gap" d="M25.07 11.7 Q24 12.6 22.93 11.7 L16.47 6.3 Q15.4 5.4 16.8 5.4 L20 5.4 Q20.4 5.4 20.4 5 L20.4 2 Q20.4 .6 21.8 .6 L26.2 .6 Q27.6 .6 27.6 2 L27.6 5 Q27.6 5.4 28 5.4 L31.2 5.4 Q32.6 5.4 31.53 6.3 Z"/>
    <path d="M25.07 11.7 Q24 12.6 22.93 11.7 L16.47 6.3 Q15.4 5.4 16.8 5.4 L20 5.4 Q20.4 5.4 20.4 5 L20.4 2 Q20.4 .6 21.8 .6 L26.2 .6 Q27.6 .6 27.6 2 L27.6 5 Q27.6 5.4 28 5.4 L31.2 5.4 Q32.6 5.4 31.53 6.3 Z"/>
    </g>
    <g data-part="sea">
    <path class="gap" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    <path d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s" d="M8.6 30 A15.4 14.4 0 0 1 39.4 30 Z"/>
    <path class="s" d="M25.07 11.7 Q24 12.6 22.93 11.7 L16.47 6.3 Q15.4 5.4 16.8 5.4 L20 5.4 Q20.4 5.4 20.4 5 L20.4 2 Q20.4 .6 21.8 .6 L26.2 .6 Q27.6 .6 27.6 2 L27.6 5 Q27.6 5.4 28 5.4 L31.2 5.4 Q32.6 5.4 31.53 6.3 Z"/>
    </g>
    <g data-part="sea">
    <path class="s ac" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V38.4 A4 4 0 0 1 41 42.4 H7 A4 4 0 0 1 3 38.4 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    </g>`,
  pen: { 0: [31.4, 5.9], 2: [25.4, 6.8] },
  parts: { sun: null, sea: null },
  motion: [
    { verb: "slide", part: "sun", by: [0, 3], hold: 300, sfx: "water" },
  ],
};
