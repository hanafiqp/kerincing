// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sale-banner", label: "Sale banner", group: "Stock & sales", story: "Everything must go", color: "#FF5263", accent: "#FFBE2E",
  body: "cloth", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="banner">
    <path class="sh" d="M5 4 H43 V41.4 A2 2 0 0 1 39.6 42.8 L33.6 37.4 L25.4 43.6 A2.4 2.4 0 0 1 22.6 43.6 L14.4 37.4 L8.4 42.8 A2 2 0 0 1 5 41.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M5 4 H43 V41.4 A2 2 0 0 1 39.6 42.8 L33.6 37.4 L25.4 43.6 A2.4 2.4 0 0 1 22.6 43.6 L14.4 37.4 L8.4 42.8 A2 2 0 0 1 5 41.4 Z" fill="#FF5263"/>
    <path d="M32 13 L16 29" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="17" cy="14.6" r="3.2" fill="#fff"/>
    <circle cx="31" cy="27.6" r="3.2" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="banner">
    <path class="gap" d="M5 4 H43 V41.4 A2 2 0 0 1 39.6 42.8 L33.6 37.4 L25.4 43.6 A2.4 2.4 0 0 1 22.6 43.6 L14.4 37.4 L8.4 42.8 A2 2 0 0 1 5 41.4 Z"/>
    <path d="M5 4 H43 V41.4 A2 2 0 0 1 39.6 42.8 L33.6 37.4 L25.4 43.6 A2.4 2.4 0 0 1 22.6 43.6 L14.4 37.4 L8.4 42.8 A2 2 0 0 1 5 41.4 Z"/>
    <path class="ko" d="M31.89 12.89 Q30.47 11.47 29.06 12.89 L15.89 26.06 Q14.47 27.47 15.89 28.89 L16.11 29.11 Q17.53 30.53 18.94 29.11 L32.11 15.94 Q33.53 14.53 32.11 13.11 Z"/>
    <circle class="ko" cx="17" cy="14.6" r="3.2"/>
    <circle class="ko" cx="31" cy="27.6" r="3.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="banner">
    <path class="s" d="M5 4 H43 V41.4 A2 2 0 0 1 39.6 42.8 L33.6 37.4 L25.4 43.6 A2.4 2.4 0 0 1 22.6 43.6 L14.4 37.4 L8.4 42.8 A2 2 0 0 1 5 41.4 Z"/>
    <path d="M32 13 L16 29"/>
    <circle class="dot" cx="17" cy="14.6" r="2.72"/>
    <circle class="dot" cx="31" cy="27.6" r="2.72"/>
    </g>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { all: null, banner: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 6, cycles: 2, tone: "none", sfx: "percent" },
  ],
};
