// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bongo", label: "Bongo", group: "Music", story: "Tap-tap, tap", color: "#FF5263", accent: "#FFBE2E",
  body: "wood", size: 1.4,
  glass: { front: ["drums"], back: ["skins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="skins">
    <path class="sh" d="M6.4 7 H20.4 A3 3 0 0 1 23.4 10 V12 A3 3 0 0 1 20.4 15 H6.4 A3 3 0 0 1 3.4 12 V10 A3 3 0 0 1 6.4 7 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.4 7 H20.4 A3 3 0 0 1 23.4 10 V12 A3 3 0 0 1 20.4 15 H6.4 A3 3 0 0 1 3.4 12 V10 A3 3 0 0 1 6.4 7 Z" fill="#FFBE2E"/>
    <path class="sh" d="M29 7 H41.6 A3 3 0 0 1 44.6 10 V12 A3 3 0 0 1 41.6 15 H29 A3 3 0 0 1 26 12 V10 A3 3 0 0 1 29 7 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M29 7 H41.6 A3 3 0 0 1 44.6 10 V12 A3 3 0 0 1 41.6 15 H29 A3 3 0 0 1 26 12 V10 A3 3 0 0 1 29 7 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="drums">
    <path class="sh" d="M5 15 H22 L20 40 A2 2 0 0 1 18 42 H9 A2 2 0 0 1 7 40 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M5 15 H22 L20 40 A2 2 0 0 1 18 42 H9 A2 2 0 0 1 7 40 Z" fill="#FF5263"/>
    <path class="sh" d="M27.6 15 H43 L41 36 A2 2 0 0 1 39 38 H31.6 A2 2 0 0 1 29.6 36 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M27.6 15 H43 L41 36 A2 2 0 0 1 39 38 H31.6 A2 2 0 0 1 29.6 36 Z" fill="#FF5263"/>
    <path d="M21 24 L29 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="skins">
    <path class="gap" d="M6.4 7 H20.4 A3 3 0 0 1 23.4 10 V12 A3 3 0 0 1 20.4 15 H6.4 A3 3 0 0 1 3.4 12 V10 A3 3 0 0 1 6.4 7 Z"/>
    <path d="M6.4 7 H20.4 A3 3 0 0 1 23.4 10 V12 A3 3 0 0 1 20.4 15 H6.4 A3 3 0 0 1 3.4 12 V10 A3 3 0 0 1 6.4 7 Z"/>
    <path class="gap" d="M29 7 H41.6 A3 3 0 0 1 44.6 10 V12 A3 3 0 0 1 41.6 15 H29 A3 3 0 0 1 26 12 V10 A3 3 0 0 1 29 7 Z"/>
    <path d="M29 7 H41.6 A3 3 0 0 1 44.6 10 V12 A3 3 0 0 1 41.6 15 H29 A3 3 0 0 1 26 12 V10 A3 3 0 0 1 29 7 Z"/>
    </g>
    <g data-part="drums">
    <path class="gap" d="M5 15 H22 L20 40 A2 2 0 0 1 18 42 H9 A2 2 0 0 1 7 40 Z"/>
    <path d="M5 15 H22 L20 40 A2 2 0 0 1 18 42 H9 A2 2 0 0 1 7 40 Z"/>
    <path class="gap" d="M27.6 15 H43 L41 36 A2 2 0 0 1 39 38 H31.6 A2 2 0 0 1 29.6 36 Z"/>
    <path d="M27.6 15 H43 L41 36 A2 2 0 0 1 39 38 H31.6 A2 2 0 0 1 29.6 36 Z"/>
    <path class="ko" d="M21 24.1 Q21 25.4 22.3 25.4 L27.7 25.4 Q29 25.4 29 24.1 L29 23.9 Q29 22.6 27.7 22.6 L22.3 22.6 Q21 22.6 21 23.9 Z"/>
    </g>`,
  line: `
    <g data-part="skins">
    <path class="s ac" d="M6.4 7 H20.4 A3 3 0 0 1 23.4 10 V12 A3 3 0 0 1 20.4 15 H6.4 A3 3 0 0 1 3.4 12 V10 A3 3 0 0 1 6.4 7 Z"/>
    <path class="s ac" d="M29 7 H41.6 A3 3 0 0 1 44.6 10 V12 A3 3 0 0 1 41.6 15 H29 A3 3 0 0 1 26 12 V10 A3 3 0 0 1 29 7 Z"/>
    </g>
    <g data-part="drums">
    <path class="s" d="M5 15 H22 L20 40 A2 2 0 0 1 18 42 H9 A2 2 0 0 1 7 40 Z"/>
    <path class="s" d="M27.6 15 H43 L41 36 A2 2 0 0 1 39 38 H31.6 A2 2 0 0 1 29.6 36 Z"/>
    <path d="M21 24 L29 24"/>
    </g>`,
  pen: { 2: [33.8, 6.1], 3: [22.4, 5.6] },
  parts: { skins: null, drums: null },
  motion: [
    { verb: "press", part: "skins", depth: 2, sfx: "chop" },
    { verb: "press", part: "drums", depth: 1, sfx: "none", delay: 80 },
  ],
};
