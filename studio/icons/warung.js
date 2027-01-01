// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "warung", label: "Warung", group: "Indonesia", story: "Coffee, noodles and news", color: "#2FC274", accent: "#C98A3A",
  body: "wood", size: 4,
  glass: { front: ["awning"], back: ["house"], top: ["counter", "jars"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="awning">
    <path class="sh" d="M5 5 H43 L46 17 A4.4 4.4 0 0 1 37.6 18 A4.6 4.6 0 0 1 28.6 18 A4.6 4.6 0 0 1 19.4 18 A4.6 4.6 0 0 1 10.4 18 A4.4 4.4 0 0 1 2 17 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M5 5 H43 L46 17 A4.4 4.4 0 0 1 37.6 18 A4.6 4.6 0 0 1 28.6 18 A4.6 4.6 0 0 1 19.4 18 A4.6 4.6 0 0 1 10.4 18 A4.4 4.4 0 0 1 2 17 Z" fill="#2FC274"/>
    <path d="M16 7 L14.6 14 M24 7 L24 14 M32 7 L33.4 14" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="house">
    <path class="sh" d="M7 20 H41 V45 H7 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7 20 H41 V45 H7 Z" fill="#C98A3A"/>
    </g>
    <g data-part="counter">
    <path class="sh" d="M6.4 31 H41.6 A2.4 2.4 0 0 1 44 33.4 V35.6 A2.4 2.4 0 0 1 41.6 38 H6.4 A2.4 2.4 0 0 1 4 35.6 V33.4 A2.4 2.4 0 0 1 6.4 31 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M6.4 31 H41.6 A2.4 2.4 0 0 1 44 33.4 V35.6 A2.4 2.4 0 0 1 41.6 38 H6.4 A2.4 2.4 0 0 1 4 35.6 V33.4 A2.4 2.4 0 0 1 6.4 31 Z" fill="#A9683A"/>
    </g>
    <g data-part="jars">
    <path class="sh" d="M13.8 24 H16.2 A1.8 1.8 0 0 1 18 25.8 V30.2 A1.8 1.8 0 0 1 16.2 32 H13.8 A1.8 1.8 0 0 1 12 30.2 V25.8 A1.8 1.8 0 0 1 13.8 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13.8 24 H16.2 A1.8 1.8 0 0 1 18 25.8 V30.2 A1.8 1.8 0 0 1 16.2 32 H13.8 A1.8 1.8 0 0 1 12 30.2 V25.8 A1.8 1.8 0 0 1 13.8 24 Z" fill="#FF5263"/>
    <path class="sh" d="M22.8 24 H25.2 A1.8 1.8 0 0 1 27 25.8 V30.2 A1.8 1.8 0 0 1 25.2 32 H22.8 A1.8 1.8 0 0 1 21 30.2 V25.8 A1.8 1.8 0 0 1 22.8 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22.8 24 H25.2 A1.8 1.8 0 0 1 27 25.8 V30.2 A1.8 1.8 0 0 1 25.2 32 H22.8 A1.8 1.8 0 0 1 21 30.2 V25.8 A1.8 1.8 0 0 1 22.8 24 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="awning">
    <path class="gap" d="M5 5 H43 L46 17 A4.4 4.4 0 0 1 37.6 18 A4.6 4.6 0 0 1 28.6 18 A4.6 4.6 0 0 1 19.4 18 A4.6 4.6 0 0 1 10.4 18 A4.4 4.4 0 0 1 2 17 Z"/>
    <path d="M5 5 H43 L46 17 A4.4 4.4 0 0 1 37.6 18 A4.6 4.6 0 0 1 28.6 18 A4.6 4.6 0 0 1 19.4 18 A4.6 4.6 0 0 1 10.4 18 A4.4 4.4 0 0 1 2 17 Z"/>
    <path class="ko" d="M15.87 6.97 Q14.31 6.66 13.99 8.23 L13.22 12.09 Q12.91 13.66 14.47 13.97 L14.73 14.03 Q16.29 14.34 16.61 12.77 L17.38 8.91 Q17.69 7.34 16.13 7.03 Z"/>
    <path class="ko" d="M23.87 7 Q22.27 7 22.27 8.6 L22.27 12.4 Q22.27 14 23.87 14 L24.13 14 Q25.73 14 25.73 12.4 L25.73 8.6 Q25.73 7 24.13 7 Z"/>
    <path class="ko" d="M31.87 7.03 Q30.31 7.34 30.62 8.91 L31.39 12.77 Q31.71 14.34 33.27 14.03 L33.53 13.97 Q35.09 13.66 34.78 12.09 L34.01 8.23 Q33.69 6.66 32.13 6.97 Z"/>
    </g>
    <g data-part="house">
    <path class="gap" d="M7 20 H41 V45 H7 Z"/>
    <path d="M7 20 H41 V45 H7 Z"/>
    </g>
    <g data-part="counter">
    <path class="gap" d="M6.4 31 H41.6 A2.4 2.4 0 0 1 44 33.4 V35.6 A2.4 2.4 0 0 1 41.6 38 H6.4 A2.4 2.4 0 0 1 4 35.6 V33.4 A2.4 2.4 0 0 1 6.4 31 Z"/>
    <path d="M6.4 31 H41.6 A2.4 2.4 0 0 1 44 33.4 V35.6 A2.4 2.4 0 0 1 41.6 38 H6.4 A2.4 2.4 0 0 1 4 35.6 V33.4 A2.4 2.4 0 0 1 6.4 31 Z"/>
    </g>
    <g data-part="jars">
    <path class="gap" d="M13.8 24 H16.2 A1.8 1.8 0 0 1 18 25.8 V30.2 A1.8 1.8 0 0 1 16.2 32 H13.8 A1.8 1.8 0 0 1 12 30.2 V25.8 A1.8 1.8 0 0 1 13.8 24 Z"/>
    <path d="M13.8 24 H16.2 A1.8 1.8 0 0 1 18 25.8 V30.2 A1.8 1.8 0 0 1 16.2 32 H13.8 A1.8 1.8 0 0 1 12 30.2 V25.8 A1.8 1.8 0 0 1 13.8 24 Z"/>
    <path class="gap" d="M22.8 24 H25.2 A1.8 1.8 0 0 1 27 25.8 V30.2 A1.8 1.8 0 0 1 25.2 32 H22.8 A1.8 1.8 0 0 1 21 30.2 V25.8 A1.8 1.8 0 0 1 22.8 24 Z"/>
    <path d="M22.8 24 H25.2 A1.8 1.8 0 0 1 27 25.8 V30.2 A1.8 1.8 0 0 1 25.2 32 H22.8 A1.8 1.8 0 0 1 21 30.2 V25.8 A1.8 1.8 0 0 1 22.8 24 Z"/>
    </g>`,
  line: `
    <g data-part="awning">
    <path class="s" d="M5 5 H43 L46 17 A4.4 4.4 0 0 1 37.6 18 A4.6 4.6 0 0 1 28.6 18 A4.6 4.6 0 0 1 19.4 18 A4.6 4.6 0 0 1 10.4 18 A4.4 4.4 0 0 1 2 17 Z"/>
    <path d="M16 7 L14.6 14 M24 7 L24 14 M32 7 L33.4 14"/>
    </g>
    <g data-part="house">
    <path class="s ac" d="M7 20 H41 V45 H7 Z"/>
    </g>
    <g data-part="counter">
    <path class="s ac" d="M6.4 31 H41.6 A2.4 2.4 0 0 1 44 33.4 V35.6 A2.4 2.4 0 0 1 41.6 38 H6.4 A2.4 2.4 0 0 1 4 35.6 V33.4 A2.4 2.4 0 0 1 6.4 31 Z"/>
    </g>
    <g data-part="jars">
    <path class="s ac" d="M13.8 24 H16.2 A1.8 1.8 0 0 1 18 25.8 V30.2 A1.8 1.8 0 0 1 16.2 32 H13.8 A1.8 1.8 0 0 1 12 30.2 V25.8 A1.8 1.8 0 0 1 13.8 24 Z"/>
    <path class="s ac" d="M22.8 24 H25.2 A1.8 1.8 0 0 1 27 25.8 V30.2 A1.8 1.8 0 0 1 25.2 32 H22.8 A1.8 1.8 0 0 1 21 30.2 V25.8 A1.8 1.8 0 0 1 22.8 24 Z"/>
    </g>`,
  pen: { 0: [39.8, 7.4], 2: [60.8, 7.4], 3: "M5.3 34.5 L42.7 34.5" },
  parts: { awning: null, house: null, counter: null, jars: null },
  motion: [
    { verb: "slide", part: "jars", by: [0, -2], hold: 50, sfx: "clink" },
  ],
};
